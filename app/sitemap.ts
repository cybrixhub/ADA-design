import type { MetadataRoute } from "next";
import { getCachedProjects, getCustomPages, getPage, getPosts } from "@/lib/cms/content";
import { services } from "@/lib/services";
import type { Seo } from "@/lib/cms/types";
import { absoluteUrl } from "@/lib/site";

// Publishing refreshes this at once; the interval is for scheduled articles.
export const revalidate = 600;

const listed = (seo?: Seo) => !seo?.noindex && !seo?.excludeFromSitemap;

// Indexable pages only. Dashboard routes, /api and /maintenance (noindex) are excluded.
// No <lastmod>: project records have no dates and page edits aren't tracked at
// runtime, so a generated "now" would claim every page changed on each crawl.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1.0 },
    { url: absoluteUrl("/projects"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/about/denis-nobel"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.7 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));

  // Same data source as /projects/[slug], so every listed URL resolves.
  const projects = await getCachedProjects();
  const projectPages: MetadataRoute.Sitemap = projects.filter((p) => listed(p.seo)).map((p) => ({
    url: absoluteUrl(`/projects/${p.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  // Blog listing and articles. Articles have real dates, so they carry <lastmod>.
  const blogPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.7 },
    ...(await getPosts()).filter((p) => listed(p.seo)).map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updatedAt ?? p.publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];

  // Pages created in the dashboard
  const customPages: MetadataRoute.Sitemap = (await getCustomPages())
    .filter(([, page]) => listed(page.seo))
    .map(([path]) => ({ url: absoluteUrl(path), changeFrequency: "yearly" as const, priority: 0.6 }));

  // Built-in pages that are unpublished or set to stay out of the sitemap
  const hidden = new Set<string>();
  for (const path of ["/", "/projects", "/services", "/about", "/about/denis-nobel", "/contact", "/blog", ...services.map((s) => `/services/${s.slug}`)]) {
    const page = await getPage(path);
    if (!page || !listed(page.seo)) hidden.add(absoluteUrl(path));
  }

  // De-duplicate defensively (e.g. a repeated project slug in the admin data).
  const seen = new Set<string>();
  return [...staticPages, ...servicePages, ...projectPages, ...blogPages, ...customPages].filter((entry) => {
    if (hidden.has(entry.url) || seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
