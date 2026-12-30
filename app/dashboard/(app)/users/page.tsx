import PageTitle from "@/components/dashboard/PageTitle";
import { Notice } from "@/components/dashboard/ui";
import UsersPanel from "@/components/dashboard/UsersPanel";
import { listAccounts, listLegacyUsers, listRequests } from "@/lib/admin/accounts";
import { requirePage } from "@/lib/admin/auth";
import { databaseReady } from "@/lib/cms/service";
import { when } from "@/lib/cms/when";

export default async function UsersPage() {
  const user = await requirePage("super");
  if (!databaseReady()) {
    return <><PageTitle title="Users" /><Notice kind="warning">Accounts need the database. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.</Notice></>;
  }
  const [accounts, legacy, requests] = await Promise.all([listAccounts(), listLegacyUsers(), listRequests()]);
  return (
    <div className="max-w-4xl">
      <PageTitle title="Users">Nobody can join without an invitation from a Super Admin.</PageTitle>
      <UsersPanel
        me={user.email}
        requests={requests.map((r) => ({ ...r, at: when(r.at) }))}
        users={[
          // Password hashes never leave the server
          ...accounts.map((a) => ({ id: a.email, name: a.name, email: a.email, role: a.role, status: a.status, lastLogin: when(a.lastLoginAt), legacy: false })),
          ...legacy.map((name) => ({ id: name, name, email: "", role: "admin" as const, status: "active" as const, lastLogin: "Unknown", legacy: true })),
        ]}
      />
    </div>
  );
}
