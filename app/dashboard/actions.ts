"use server";

import { redirect } from "next/navigation";
import * as accounts from "@/lib/admin/accounts";
import { UserError } from "@/lib/admin/accounts";
import { createSession, destroySession, requireRole } from "@/lib/admin/auth";
import { linkBase, sendLink } from "@/lib/admin/mail";
import { clientIp, signIn } from "@/lib/admin/sign-in";
import { deleteUser } from "@/lib/admin/kv";
import * as cms from "@/lib/cms/service";
import { logActivity, readMedia } from "@/lib/cms/store";
import type { Collection, Role, SessionUser } from "@/lib/cms/types";

// Every action checks the session and role itself. Messages for the user are
// returned, never thrown, because Next.js hides thrown messages in production.

export type Result<T = undefined> = { ok: true; data: T } | { ok: false; error: string };

async function attempt<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (e) {
    if (e instanceof UserError) return { ok: false, error: e.message };
    console.error("Dashboard action failed:", e);
    return { ok: false, error: "Something went wrong and nothing was saved. Try again." };
  }
}

const as = <T,>(role: Role, fn: (user: SessionUser) => Promise<T>) => attempt(async () => fn(await requireRole(role)));

const collection = (c: string): Collection => {
  if (c !== "page" && c !== "post" && c !== "project" && c !== "set") throw new UserError("Not found.");
  return c;
};

// ── Signing in ────────────────────────────────────────────────────────────────

export type FormState = { error?: string; done?: string };

const field = (f: FormData, k: string) => String(f.get(k) ?? "");

export async function loginAction(_: FormState, f: FormData): Promise<FormState> {
  const r = await attempt(() => signIn(field(f, "email"), field(f, "password")));
  if (!r.ok) return { error: r.error };
  if (r.data) return { error: r.data };
  redirect("/dashboard");
}

export async function logoutAction() {
  await destroySession();
  redirect("/dashboard/login");
}

const HOUR = 3600;

/** With an invitation: creates the account. Without one: asks a Super Admin for access. */
export async function signupAction(_: FormState, f: FormData): Promise<FormState> {
  const token = field(f, "token");
  const r = await attempt(async () => {
    if (!(await accounts.underLimit(`signup:${await clientIp()}`, 10, HOUR))) throw new UserError("Too many attempts. Try again in an hour.");
    if (!token) {
      if (!(await accounts.underLimit("access-requests", 30, 24 * HOUR))) throw new UserError("Requests are closed for today. Contact your Super Admin.");
      await accounts.requestAccess(field(f, "email"), field(f, "name"));
      return "Your request was sent. A Super Admin has to approve it before you get an invitation link.";
    }
    const invite = await accounts.readToken(token, "invite");
    if (invite?.type !== "invite") throw new UserError("This invitation has expired or was already used. Ask for a new one.");
    const password = field(f, "password");
    if (password !== field(f, "confirm")) throw new UserError("The passwords do not match.");
    // Check the details before the one-time link is used up
    const problem = accounts.passwordProblem(password) ?? (field(f, "name").trim() ? null : "Enter your name.");
    if (problem) throw new UserError(problem);
    if (!(await accounts.consumeToken(token, "invite"))) throw new UserError("This invitation was already used.");
    const a = await accounts.createAccount({ email: invite.email, name: field(f, "name"), password, role: invite.role, status: "active" });
    await createSession(`acct:${a.email}`, a.version);
    await logActivity(a.name, "Joined the dashboard", a.email);
    return null;
  });
  if (!r.ok) return { error: r.error };
  if (r.data) return { done: r.data };
  redirect("/dashboard");
}

export async function forgotAction(_: FormState, f: FormData): Promise<FormState> {
  const done = "If this email has an account, a reset link is on its way. If it does not arrive, ask a Super Admin for a link.";
  const r = await attempt(async () => {
    const email = accounts.normalEmail(field(f, "email"));
    if (!accounts.validEmail(email)) throw new UserError("Enter a valid email address.");
    const ok = await Promise.all([accounts.underLimit(`forgot:${await clientIp()}`, 10, HOUR), accounts.underLimit(`forgot:${email}`, 3, HOUR)]);
    if (ok.includes(false)) return;
    const a = await accounts.getAccount(email);
    if (a?.status !== "active") return;
    const token = await accounts.createToken({ type: "reset", email, version: a.version }, HOUR);
    await sendLink(email, "Reset your ADA Design dashboard password", "Use this link within one hour to choose a new password. If you did not ask for it, ignore this email.", "Choose a new password", `${await linkBase()}/dashboard/reset-password?token=${token}`);
  });
  return r.ok ? { done } : { error: r.error };
}

export async function resetAction(_: FormState, f: FormData): Promise<FormState> {
  const r = await attempt(async () => {
    if (!(await accounts.underLimit(`reset:${await clientIp()}`, 20, HOUR))) throw new UserError("Too many attempts. Try again in an hour.");
    const token = field(f, "token");
    const password = field(f, "password");
    if (password !== field(f, "confirm")) throw new UserError("The passwords do not match.");
    const problem = accounts.passwordProblem(password);
    if (problem) throw new UserError(problem);
    const data = await accounts.consumeToken(token, "reset");
    const a = data?.type === "reset" ? await accounts.getAccount(data.email) : null;
    if (data?.type !== "reset" || !a || a.status !== "active" || a.version !== data.version) throw new UserError("This link has expired or was already used. Ask for a new one.");
    await accounts.setPassword(a.email, password);
    await logActivity(a.name, "Reset password", a.email);
  });
  return r.ok ? { done: "Your password was changed. You can sign in now." } : { error: r.error };
}

export async function changePasswordAction(_: FormState, f: FormData): Promise<FormState> {
  const r = await as("editor", async (user) => {
    if (!user.email) throw new UserError("This login is managed outside the dashboard. Create an email account instead.");
    if (!(await accounts.underLimit(`change:${user.email}`, 10, HOUR))) throw new UserError("Too many attempts. Try again in an hour.");
    if (field(f, "password") !== field(f, "confirm")) throw new UserError("The new passwords do not match.");
    if ("error" in (await accounts.verifyLogin(user.email, field(f, "current")))) throw new UserError("Your current password is not correct.");
    const a = await accounts.setPassword(user.email, field(f, "password"));
    await createSession(`acct:${a.email}`, a.version);
    await logActivity(user.name, "Changed password", a.email);
  });
  return r.ok ? { done: "Password changed. Other devices were signed out." } : { error: r.error };
}

// ── Users (Super Admin) ───────────────────────────────────────────────────────

const roleOf = (r: string): Role => {
  if (r !== "super" && r !== "admin" && r !== "editor") throw new UserError("Choose a role.");
  return r;
};

type LinkResult = { link: string; emailed: boolean };

export async function inviteUser(emailInput: string, roleInput: string): Promise<Result<LinkResult>> {
  return as("super", async (user) => {
    const email = accounts.normalEmail(emailInput);
    const role = roleOf(roleInput);
    if (!accounts.validEmail(email)) throw new UserError("Enter a valid email address.");
    if (await accounts.getAccount(email)) throw new UserError("An account with this email already exists.");
    const token = await accounts.createToken({ type: "invite", email, role, by: user.name }, 7 * 24 * HOUR);
    const link = `${await linkBase()}/dashboard/signup?token=${token}`;
    const emailed = await sendLink(email, "Your ADA Design dashboard invitation", "You have been invited to the ADA Design website dashboard. The link works once and expires in 7 days.", "Create your account", link);
    await accounts.dropRequest(email);
    await logActivity(user.name, `Invited as ${role}`, email);
    return { link, emailed };
  });
}

export async function resetLinkFor(email: string): Promise<Result<LinkResult>> {
  return as("super", async (user) => {
    const a = await accounts.getAccount(email);
    if (a?.status !== "active") throw new UserError("Only active accounts can reset a password.");
    const token = await accounts.createToken({ type: "reset", email: a.email, version: a.version }, 24 * HOUR);
    const link = `${await linkBase()}/dashboard/reset-password?token=${token}`;
    const emailed = await sendLink(a.email, "Reset your ADA Design dashboard password", "A Super Admin created this link for you. It works once and expires in 24 hours.", "Choose a new password", link);
    await logActivity(user.name, "Created password reset link", a.email);
    return { link, emailed };
  });
}

export async function updateUser(email: string, change: { role?: string; status?: string }): Promise<Result> {
  return as("super", async (user) => {
    const a = await accounts.getAccount(email);
    if (!a) throw new UserError("Account not found.");
    if (a.email === user.email) throw new UserError("Ask another Super Admin to change your own account.");
    const role = change.role ? roleOf(change.role) : a.role;
    const status = change.status === "disabled" || change.status === "active" ? change.status : a.status;
    if (a.role === "super" && (role !== "super" || status !== "active")) await accounts.assertNotLastSuper(a.email);
    // A new version signs the account out everywhere
    await accounts.saveAccount({ ...a, role, status, version: a.version + 1 });
    await logActivity(user.name, change.role ? `Changed role to ${role}` : status === "disabled" ? "Disabled account" : "Enabled account", a.email);
    return undefined;
  });
}

export async function removeUser(id: string, legacy: boolean): Promise<Result> {
  return as("super", async (user) => {
    if (legacy) await deleteUser(id);
    else {
      const a = await accounts.getAccount(id);
      if (!a) throw new UserError("Account not found.");
      if (a.email === user.email) throw new UserError("You can't delete your own account.");
      if (a.role === "super") await accounts.assertNotLastSuper(a.email);
      await accounts.deleteAccount(a.email);
    }
    await logActivity(user.name, "Deleted account", id);
    return undefined;
  });
}

export async function declineRequest(email: string): Promise<Result> {
  return as("super", async (user) => {
    await accounts.dropRequest(email);
    await logActivity(user.name, "Declined access request", email);
    return undefined;
  });
}

// ── Content ───────────────────────────────────────────────────────────────────

export const createDocAction = async (c: string, title: string, slug: string) =>
  as("editor", (u) => cms.createDoc(u, collection(c), String(title), String(slug)));

export const saveDraftAction = async (c: string, id: string, rev: number, data: unknown) =>
  as("editor", (u) => cms.saveDraft(u, collection(c), String(id), Number(rev), data));

export const publishAction = async (c: string, id: string, rev: number, data: unknown, confirmed: boolean, scheduleAt?: string) =>
  as("admin", (u) => cms.publish(u, collection(c), String(id), Number(rev), data, confirmed === true, scheduleAt));

export const unpublishAction = async (c: string, id: string, rev: number) =>
  as("admin", (u) => cms.unpublish(u, collection(c), String(id), Number(rev)));

export const discardDraftAction = async (c: string, id: string, rev: number) =>
  as("editor", (u) => cms.discardDraft(u, collection(c), String(id), Number(rev)));

export const deleteDocAction = async (c: string, id: string) => as("admin", (u) => cms.removeDoc(u, collection(c), String(id)));

export const restoreVersionAction = async (c: string, id: string, rev: number, at: string, action: string) =>
  as("editor", (u) => cms.restoreVersion(u, collection(c), String(id), Number(rev), String(at), String(action)));

export const changeSlugAction = async (c: string, id: string, rev: number, slug: string) =>
  as("admin", (u) => cms.changeSlug(u, collection(c), String(id), Number(rev), String(slug)));

export const moveProjectAction = async (id: string, direction: "up" | "down") =>
  as("admin", (u) => cms.moveProject(u, String(id), direction === "up" ? "up" : "down"));

// ── Media ─────────────────────────────────────────────────────────────────────

export const listMediaAction = async () =>
  as("editor", async () => {
    const [items, usage] = await Promise.all([readMedia(), cms.mediaUsage()]);
    const uploaded = new Set(items.map((m) => m.url));
    return { items, usage, builtIn: Object.keys(usage).filter((u) => u.startsWith("/") && !uploaded.has(u)).sort() };
  });

export const updateMediaAction = async (id: string, v: { title: string; alt: string; folder: string }) =>
  as("editor", (u) => cms.updateMedia(u, String(id), v));

export const deleteMediaAction = async (id: string, force: boolean) => as("admin", (u) => cms.removeMedia(u, String(id), force === true));

