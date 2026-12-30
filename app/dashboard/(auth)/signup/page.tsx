import { signupAction } from "@/app/dashboard/actions";
import AuthForm from "@/components/dashboard/AuthForm";
import { readToken } from "@/lib/admin/accounts";
import { ROLE_LABEL } from "@/lib/cms/types";

const signIn = { href: "/dashboard/login", label: "Already have an account? Sign in" };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const token = String((await searchParams).token ?? "");
  const invite = token ? await readToken(token, "invite").catch(() => null) : null;

  if (invite?.type === "invite") {
    return (
      <>
        <h1 className="font-serif text-2xl mb-2">Create your account</h1>
        <p className="text-[0.95rem] mb-6">You were invited as {ROLE_LABEL[invite.role]}.</p>
        <AuthForm
          action={signupAction} submit="Create account" token={token}
          fields={[
            { name: "email", label: "Email address", value: invite.email, readOnly: true, autoComplete: "username" },
            { name: "name", label: "Your name", autoComplete: "name" },
            { name: "password", label: "Password", type: "password", autoComplete: "new-password", hint: "At least 12 characters." },
            { name: "confirm", label: "Repeat password", type: "password", autoComplete: "new-password" },
          ]}
          link={signIn}
        />
      </>
    );
  }
  return (
    <>
      <h1 className="font-serif text-2xl mb-2">{token ? "This invitation is no longer valid" : "Request access"}</h1>
      <p className="text-[0.95rem] leading-relaxed mb-6">
        {token ? "It has expired or was already used. Ask for a new one below." : "Accounts are by invitation. A Super Admin has to approve your request."}
      </p>
      <AuthForm
        action={signupAction} submit="Request access"
        fields={[{ name: "name", label: "Your name", autoComplete: "name" }, { name: "email", label: "Email address", type: "email", autoComplete: "email" }]}
        link={signIn}
      />
    </>
  );
}
