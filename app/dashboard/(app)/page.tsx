import Link from "next/link";
import PageTitle from "@/components/dashboard/PageTitle";
import { primary, secondary } from "@/components/dashboard/styles";
import { Notice, StatusBadge } from "@/components/dashboard/ui";
import { hasRole, requirePage } from "@/lib/admin/auth";
import { auditSite, databaseReady, storageReady } from "@/lib/cms/service";
import { readActivity } from "@/lib/cms/store";
import { when } from "@/lib/cms/when";

export default async function OverviewPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requirePage();
  const [audit, activity, { denied }] = await Promise.all([auditSite(), readActivity(8), searchParams]);
  const docs = audit.map((r) => r.doc);
  const live = (c: string) => docs.filter((d) => d.collection === c && d.live).length;
  const stats = [
    { label: "Published pages", value: live("page"), href: "/dashboard/pages" },
    { label: "Drafts", value: docs.filter((d) => d.hasDraft).length, href: "/dashboard/pages" },
    { label: "Published articles", value: live("post"), href: "/dashboard/posts" },
    { label: "Projects", value: docs.filter((d) => d.collection === "project").length, href: "/dashboard/projects" },
    { label: "Pages with SEO issues", value: audit.filter((r) => r.issues.length).length, href: "/dashboard/seo?show=issues" },
  ];
  const recent = docs.filter((d) => d.updatedAt).sort((a, b) => b.updatedAt!.localeCompare(a.updatedAt!)).slice(0, 6);
  const panel = "bg-white border border-linen rounded-lg";

  return (
    <div className="max-w-6xl">
      <PageTitle title={`Welcome, ${user.name}`} />
      <div className="space-y-3 mb-6 empty:hidden">
        {denied && <Notice kind="error">You don&apos;t have permission to open that page.</Notice>}
        {!databaseReady() && <Notice kind="warning">The database is not configured, so nothing can be saved. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.</Notice>}
        {!storageReady() && <Notice kind="warning">Image uploads are off. Set BLOB_READ_WRITE_TOKEN.</Notice>}
        {user.id.startsWith("env:") && databaseReady() && <Notice kind="warning">You are using the setup login. <Link href="/dashboard/users" className="underline underline-offset-4">Invite your own email as Super Admin</Link>, then remove ADMIN_DEFAULT_USER and ADMIN_DEFAULT_PASSWORD from the hosting settings.</Notice>}
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link href="/dashboard/posts" className={primary}>Write an article</Link>
        <Link href="/dashboard/pages" className={secondary}>Create or edit a page</Link>
        <Link href="/dashboard/seo" className={secondary}>Edit SEO</Link>
        <a href="/" target="_blank" className={secondary}>View website</a>
        {hasRole(user, "super") && <a href="/api/dashboard/backup" download className={secondary}>Download backup</a>}
      </div>

      <dl className={`${panel} grid grid-cols-2 md:grid-cols-5 mb-8 overflow-hidden`}>
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="flex flex-col-reverse justify-end gap-1 p-5 hover:bg-cream/60">
            <dt className="text-sm">{s.label}</dt>
            <dd className="font-serif text-3xl">{s.value}</dd>
          </Link>
        ))}
      </dl>

      <div className="grid lg:grid-cols-2 gap-6">
        <section>
          <h2 className="font-serif text-lg mb-3">Recent updates</h2>
          <ul className={`${panel} divide-y divide-linen`}>
            {recent.length === 0 && <li className="p-5 text-sm">Nothing has been edited in the dashboard yet.</li>}
            {recent.map((d) => (
              <li key={d.collection + d.id}>
                <Link href={`/dashboard/edit?c=${d.collection}&id=${encodeURIComponent(d.id)}`} className="block p-4 hover:bg-cream/60">
                  <span className="flex flex-wrap items-center justify-between gap-2"><span className="font-medium text-[0.95rem] min-w-0 truncate">{d.data.title}</span><StatusBadge status={d.status} hasDraft={d.hasDraft} /></span>
                  <span className="block text-sm text-bark/70 mt-1">{when(d.updatedAt)} by {d.updatedBy}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-lg mb-3">Recent activity</h2>
          <ul className={`${panel} divide-y divide-linen`}>
            {activity.length === 0 && <li className="p-5 text-sm">No activity yet.</li>}
            {activity.map((a, i) => (
              <li key={i} className="p-4 text-sm"><span className="font-medium">{a.by}</span>: {a.action}, {a.target}<span className="block text-bark/70 mt-1">{when(a.at)}</span></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
