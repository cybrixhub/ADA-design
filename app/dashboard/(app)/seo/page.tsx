import Link from "next/link";
import robots from "@/app/robots";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { auditSite, listRedirects } from "@/lib/cms/service";

const LABEL = { page: "Page", post: "Article", project: "Project", set: "" };
const FILTERS = [["", "All"], ["issues", "With issues"], ["page", "Pages"], ["post", "Articles"], ["project", "Projects"]] as const;

export default async function SeoPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requirePage();
  const show = (await searchParams).show ?? "";
  const [audit, redirects] = await Promise.all([auditSite(), listRedirects()]);
  const rows = audit.filter((r) => (show === "issues" ? r.issues.length > 0 : !show || r.doc.collection === show));
  const rules = robots();
  const rule = Array.isArray(rules.rules) ? rules.rules[0] : rules.rules;

  return (
    <div className="max-w-6xl">
      <PageTitle title="SEO manager">Open a page to edit its meta tags, sharing details, canonical URL, indexing and structured data.</PageTitle>
      <nav aria-label="Filter" className="flex flex-wrap gap-2 mb-5">
        {FILTERS.map(([key, name]) => (
          <Link key={key} href={key ? `/dashboard/seo?show=${key}` : "/dashboard/seo"} aria-current={show === key ? "page" : undefined} className={`text-sm rounded border px-3 py-2 ${show === key ? "bg-bark text-white border-bark" : "bg-white border-sand hover:bg-linen/50"}`}>
            {name} ({key === "" ? audit.length : key === "issues" ? audit.filter((r) => r.issues.length).length : audit.filter((r) => r.doc.collection === key).length})
          </Link>
        ))}
      </nav>
      <ul className="bg-white border border-linen rounded-lg divide-y divide-linen">
        {rows.length === 0 && <li className="p-8 text-sm">Nothing to show here.</li>}
        {rows.map(({ doc, issues, schemaTypes }) => {
          const d = doc.live ?? doc.data;
          const seo = d.seo ?? {};
          const edit = `/dashboard/edit?c=${doc.collection}&id=${encodeURIComponent(doc.id)}`;
          return (
            <li key={doc.collection + doc.id} className="p-4 grid gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
              <div className="min-w-0">
                <Link href={`${edit}&tab=seo`} className="font-medium text-[0.95rem] hover:text-clay underline underline-offset-4 decoration-sand break-words">{seo.title ?? d.title}</Link>
                <p className="text-sm text-bark/70 break-all">{LABEL[doc.collection]}, {doc.path}</p>
                <p className="text-sm mt-1.5 line-clamp-2">{seo.description ?? (doc.collection === "post" ? d.excerpt : doc.collection === "project" ? "Taken from the project description" : "No meta description")}</p>
              </div>
              <div className="text-sm space-y-1 min-w-0">
                <p>{!doc.live ? "Not published" : seo.noindex ? "Hidden from search engines" : "Indexed"}{doc.live && (seo.noindex || seo.excludeFromSitemap ? ", not in sitemap" : ", in sitemap")}</p>
                <p><Link href={`${edit}&tab=schema`} className="underline underline-offset-4 decoration-sand hover:text-clay">{schemaTypes.length ? schemaTypes.join(", ") : doc.path === "/" ? "Global schemas only" : "No page schema"}</Link></p>
                {issues.map((i) => <p key={i.message} className={i.level === "error" ? "text-red-800" : "text-clay"}>{i.message}</p>)}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <section className="bg-white border border-linen rounded-lg p-5">
          <h2 className="font-serif text-lg mb-3">robots.txt</h2>
          <pre className="text-sm leading-relaxed whitespace-pre-wrap break-all">{`User-Agent: ${rule.userAgent}\nAllow: ${rule.allow}\nDisallow: ${[rule.disallow].flat().join(", ")}\nHost: ${rules.host}\nSitemap: ${rules.sitemap}`}</pre>
          <p className="text-sm mt-3">This can only be changed in the website code. <a className="underline underline-offset-4" href="/sitemap.xml" target="_blank">Open sitemap.xml</a></p>
        </section>
        <section className="bg-white border border-linen rounded-lg p-5">
          <h2 className="font-serif text-lg mb-3">Redirects</h2>
          <ul className="text-sm space-y-1.5 break-all">
            <li>www.adadesign.com.au to adadesign.com.au (301, fixed)</li>
            {redirects.map((r) => <li key={r.from}>{r.from} to {r.to} (308)</li>)}
          </ul>
          <p className="text-sm mt-3">A redirect is added automatically when you change a published URL.</p>
        </section>
      </div>
    </div>
  );
}
