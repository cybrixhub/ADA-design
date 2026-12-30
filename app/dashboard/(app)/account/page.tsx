import { changePasswordAction } from "@/app/dashboard/actions";
import AuthForm from "@/components/dashboard/AuthForm";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { ROLE_LABEL } from "@/lib/cms/types";

export default async function AccountPage() {
  const user = await requirePage();
  return (
    <div className="max-w-md">
      <PageTitle title="My account">{user.name}, {ROLE_LABEL[user.role]}{user.email && `, ${user.email}`}</PageTitle>
      {user.email ? (
        <section className="bg-white border border-linen rounded-lg p-5 md:p-6">
          <h2 className="font-serif text-lg mb-4">Change password</h2>
          <AuthForm
            action={changePasswordAction} submit="Change password"
            fields={[
              { name: "current", label: "Current password", type: "password", autoComplete: "current-password" },
              { name: "password", label: "New password", type: "password", autoComplete: "new-password", hint: "At least 12 characters." },
              { name: "confirm", label: "Repeat new password", type: "password", autoComplete: "new-password" },
            ]}
          />
        </section>
      ) : (
        <p className="bg-white border border-linen rounded-lg p-5 text-sm leading-relaxed">
          You are using {user.id.startsWith("env:") ? "the setup login from the hosting settings" : "a login from the old admin panel"}. {user.role === "super" ? "Invite your own email address as Super Admin under Users, then use that account." : "Ask a Super Admin to invite your email address."}
        </p>
      )}
    </div>
  );
}
