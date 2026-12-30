"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { declineRequest, inviteUser, removeUser, resetLinkFor, updateUser, type Result } from "@/app/dashboard/actions";
import { card, Confirm, danger, input, Notice, primary, secondary } from "@/components/dashboard/ui";
import { ROLE_LABEL, type Role } from "@/lib/cms/types";

export type UserRow = { id: string; name: string; email: string; role: Role; status: "active" | "disabled"; lastLogin: string; legacy: boolean };
type Ask = { title: string; text: string; action: string; run: () => Promise<Result<unknown>>; done: string };

export default function UsersPanel({ users, requests, me }: { users: UserRow[]; requests: { email: string; name: string; at: string }[]; me: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("editor");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [link, setLink] = useState<{ link: string; emailed: boolean; email: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [ask, setAsk] = useState<Ask | null>(null);

  async function getLink(to: string, fn: () => Promise<Result<{ link: string; emailed: boolean }>>) {
    setBusy(true);
    setMessage(null);
    setLink(null);
    setCopied(false);
    const r = await fn();
    setBusy(false);
    if (!r.ok) return setMessage({ kind: "error", text: r.error });
    setLink({ ...r.data, email: to });
    setEmail("");
    router.refresh();
  }

  async function confirmed() {
    if (!ask) return;
    setBusy(true);
    const r = await ask.run();
    setBusy(false);
    setMessage(r.ok ? { kind: "success", text: ask.done } : { kind: "error", text: r.error });
    setAsk(null);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      {message && <Notice kind={message.kind}>{message.text}</Notice>}
      {link && (
        <Notice kind={link.emailed ? "success" : "warning"}>
          <p>{link.emailed ? `The link was emailed to ${link.email}. You can also send it yourself:` : `The email could not be sent. Copy this link and send it to ${link.email} yourself:`}</p>
          <div className="flex flex-col sm:flex-row gap-2 mt-3">
            <input readOnly aria-label="Link" className={input} value={link.link} onFocus={(e) => e.target.select()} />
            <button type="button" className={secondary} onClick={async () => { await navigator.clipboard.writeText(link.link); setCopied(true); }}>{copied ? "Copied" : "Copy link"}</button>
          </div>
          <p className="mt-2">It works once. Anyone with the link can use it, so send it privately.</p>
        </Notice>
      )}

      <form className={`${card} p-5 md:p-6`} onSubmit={(e) => { e.preventDefault(); void getLink(email, () => inviteUser(email, role)); }}>
        <h2 className="font-serif text-lg mb-4">Invite someone</h2>
        <div className="grid gap-4 md:grid-cols-[1fr_12rem_auto] md:items-end">
          <label className="block text-sm font-medium">Email address<input type="email" required className={`${input} mt-1.5 font-normal`} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="block text-sm font-medium">Role<select className={`${input} mt-1.5 font-normal`} value={role} onChange={(e) => setRole(e.target.value as Role)}>{(["editor", "admin", "super"] as const).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</select></label>
          <button className={primary} disabled={busy}>Create invitation</button>
        </div>
        <ul className="text-sm mt-5 space-y-1">
          <li><strong className="font-medium">Editor</strong> writes drafts and uploads images.</li>
          <li><strong className="font-medium">Admin</strong> also publishes, deletes and manages SEO, navigation and footer.</li>
          <li><strong className="font-medium">Super Admin</strong> also manages users, global schemas and backups.</li>
        </ul>
      </form>

      {requests.length > 0 && (
        <section>
          <h2 className="font-serif text-lg mb-3">Access requests</h2>
          <ul className={`${card} divide-y divide-linen`}>
            {requests.map((r) => (
              <li key={r.email} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <span className="text-sm min-w-0"><span className="font-medium">{r.name}</span><span className="block break-all">{r.email}</span><span className="block text-bark/70">{r.at}</span></span>
                <span className="flex gap-2">
                  <button type="button" className={secondary} disabled={busy} onClick={() => getLink(r.email, () => inviteUser(r.email, "editor"))}>Invite as Editor</button>
                  <button type="button" className={danger} disabled={busy} onClick={() => setAsk({ title: "Decline this request?", text: `${r.email} will not get access.`, action: "Decline", run: () => declineRequest(r.email), done: "Request declined." })}>Decline</button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="font-serif text-lg mb-3">Accounts</h2>
        {users.length === 0 ? <p className={`${card} p-6 text-sm`}>No accounts yet. Invite yourself first, as Super Admin, so you no longer need the setup login.</p> : (
          <ul className={`${card} divide-y divide-linen`}>
            {users.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                <span className="text-sm min-w-0">
                  <span className="font-medium">{u.name}</span>{u.id === me && " (you)"}{u.status === "disabled" && " (disabled)"}
                  <span className="block break-all">{u.legacy ? "Login from the old admin panel" : u.email}</span>
                  <span className="block text-bark/70">Last sign-in: {u.lastLogin}</span>
                </span>
                {u.legacy ? (
                  <button type="button" className={danger} disabled={busy} onClick={() => setAsk({ title: "Delete this login?", text: `${u.name} can no longer sign in. Invite them by email first if they still need access.`, action: "Delete login", run: () => removeUser(u.id, true), done: "Login deleted." })}>Delete</button>
                ) : u.id === me ? <span className="text-sm">{ROLE_LABEL[u.role]}</span> : (
                  <span className="flex flex-wrap items-center gap-2">
                    <select aria-label={`Role for ${u.name}`} className={`${input} !w-auto`} value={u.role} disabled={busy} onChange={(e) => { const to = e.target.value as Role; setAsk({ title: "Change role?", text: `${u.name} becomes ${ROLE_LABEL[to]} and has to sign in again.`, action: "Change role", run: () => updateUser(u.email, { role: to }), done: "Role changed." }); }}>
                      {(["editor", "admin", "super"] as const).map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
                    </select>
                    {u.status === "active" && <button type="button" className={secondary} disabled={busy} onClick={() => getLink(u.email, () => resetLinkFor(u.email))}>Reset link</button>}
                    <button type="button" className={secondary} disabled={busy} onClick={() => setAsk(u.status === "active"
                      ? { title: "Disable this account?", text: `${u.name} is signed out everywhere and can't sign in until you enable the account again.`, action: "Disable", run: () => updateUser(u.email, { status: "disabled" }), done: "Account disabled." }
                      : { title: "Enable this account?", text: `${u.name} can sign in again.`, action: "Enable", run: () => updateUser(u.email, { status: "active" }), done: "Account enabled." })}>{u.status === "active" ? "Disable" : "Enable"}</button>
                    <button type="button" className={danger} disabled={busy} onClick={() => setAsk({ title: "Delete this account?", text: `${u.name}'s account is deleted permanently. Their published work stays.`, action: "Delete account", run: () => removeUser(u.email, false), done: "Account deleted." })}>Delete</button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
      {ask && <Confirm title={ask.title} action={ask.action} dangerous busy={busy} onClose={() => setAsk(null)} onConfirm={confirmed}><p>{ask.text}</p></Confirm>}
    </div>
  );
}
