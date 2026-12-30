import { redirect } from "next/navigation";
import { loginAction } from "@/app/dashboard/actions";
import AuthForm from "@/components/dashboard/AuthForm";
import { getSession } from "@/lib/admin/auth";

export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");
  return (
    <>
      <h1 className="font-serif text-2xl mb-6">Sign in to the dashboard</h1>
      <AuthForm
        action={loginAction} submit="Sign in"
        fields={[
          { name: "email", label: "Email address", autoComplete: "username" },
          { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
        ]}
        link={{ href: "/dashboard/forgot-password", label: "Forgot your password?" }}
      />
    </>
  );
}
