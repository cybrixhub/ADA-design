import { forgotAction } from "@/app/dashboard/actions";
import AuthForm from "@/components/dashboard/AuthForm";

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="font-serif text-2xl mb-2">Reset your password</h1>
      <p className="text-[0.95rem] mb-6">Enter your email address and we will send you a link.</p>
      <AuthForm
        action={forgotAction} submit="Send reset link"
        fields={[{ name: "email", label: "Email address", type: "email", autoComplete: "username" }]}
        link={{ href: "/dashboard/login", label: "Back to sign in" }}
      />
    </>
  );
}
