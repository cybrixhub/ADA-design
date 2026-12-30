import { resetAction } from "@/app/dashboard/actions";
import AuthForm from "@/components/dashboard/AuthForm";
import { readToken } from "@/lib/admin/accounts";

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = String((await searchParams).token ?? "");
  const valid = await readToken(token, "reset").catch(() => null);
  return (
    <>
      <h1 className="font-serif text-2xl mb-6">Choose a new password</h1>
      {!valid && <p className="text-[0.95rem] leading-relaxed mb-6">This link has expired or was already used. If you have not just changed your password, ask for a new link.</p>}
      <AuthForm
        action={resetAction} submit="Change password" token={token}
        fields={valid ? [
          { name: "password", label: "New password", type: "password", autoComplete: "new-password", hint: "At least 12 characters." },
          { name: "confirm", label: "Repeat new password", type: "password", autoComplete: "new-password" },
        ] : []}
        link={valid ? { href: "/dashboard/login", label: "Back to sign in" } : { href: "/dashboard/forgot-password", label: "Get a new link" }}
      />
    </>
  );
}
