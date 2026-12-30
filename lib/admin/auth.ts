import { cache } from "react";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAccount, legacyUserExists, UserError } from "@/lib/admin/accounts";
import { SESSION_COOKIE, sessionSecret } from "@/lib/admin/secret";
import type { Role, SessionUser } from "@/lib/cms/types";

const MAX_AGE = 60 * 60 * 24 * 7;

export async function createSession(sub: string, version: number) {
  const token = await new SignJWT({ v: version })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(sub)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(sessionSecret());

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
}

/**
 * The signed-in user, checked against the database on every request, so a
 * disabled account, changed role or new password takes effect immediately.
 */
export const getSession = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, sessionSecret(), { algorithms: ["HS256"] });
    const sub = payload.sub ?? "";
    const id = sub.slice(sub.indexOf(":") + 1);
    if (sub.startsWith("env:")) {
      if (!process.env.ADMIN_DEFAULT_USER || id !== process.env.ADMIN_DEFAULT_USER) return null;
      return { id: sub, username: id, name: id, email: "", role: "super" };
    }
    if (sub.startsWith("legacy:")) {
      if (!(await legacyUserExists(id))) return null;
      return { id: sub, username: id, name: id, email: "", role: "admin" };
    }
    if (sub.startsWith("acct:")) {
      const a = await getAccount(id);
      if (!a || a.status !== "active" || a.version !== payload.v) return null;
      return { id: sub, username: a.name, name: a.name, email: a.email, role: a.role };
    }
    return null;
  } catch {
    return null;
  }
});

const RANK: Record<Role, number> = { editor: 1, admin: 2, super: 3 };
export const hasRole = (user: SessionUser, role: Role) => RANK[user.role] >= RANK[role];

/** For server actions and APIs: throws unless signed in with at least `role` */
export async function requireRole(role: Role = "editor"): Promise<SessionUser> {
  const user = await getSession();
  if (!user) throw new UserError("Your session has ended. Sign in again.");
  if (!hasRole(user, role)) throw new UserError("You don't have permission to do this.");
  return user;
}

/** For dashboard pages: redirects instead of throwing */
export async function requirePage(role: Role = "editor"): Promise<SessionUser> {
  const user = await getSession();
  if (!user) redirect("/dashboard/login");
  if (!hasRole(user, role)) redirect("/dashboard?denied=1");
  return user;
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}
