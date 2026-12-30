"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/dashboard/actions";
import { input, Notice, primary } from "@/components/dashboard/ui";

export type AuthField = { name: string; label: string; type?: string; autoComplete?: string; hint?: string; value?: string; readOnly?: boolean };

export default function AuthForm({ action, fields, submit, token, link }: {
  action: (s: FormState, f: FormData) => Promise<FormState>;
  fields: AuthField[];
  submit: string;
  token?: string;
  link?: { href: string; label: string };
}) {
  const [state, run, busy] = useActionState(action, {});
  return (
    <div className="space-y-5">
      {state.error && <Notice kind="error">{state.error}</Notice>}
      {state.done ? (
        <Notice kind="success">{state.done}</Notice>
      ) : fields.length > 0 && (
        <form action={run} className="space-y-5">
          {token && <input type="hidden" name="token" value={token} />}
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="block text-sm font-medium mb-1.5">{f.label}</label>
              <input id={f.name} name={f.name} type={f.type ?? "text"} autoComplete={f.autoComplete} defaultValue={f.value} readOnly={f.readOnly} required className={input} aria-describedby={f.hint ? `${f.name}-hint` : undefined} />
              {f.hint && <p id={`${f.name}-hint`} className="text-sm text-bark/70 mt-1.5">{f.hint}</p>}
            </div>
          ))}
          <button disabled={busy} className={`${primary} w-full`}>{busy ? "Please wait…" : submit}</button>
        </form>
      )}
      {link && <p className="text-sm"><Link href={link.href} className="underline underline-offset-4 hover:text-clay">{link.label}</Link></p>}
    </div>
  );
}
