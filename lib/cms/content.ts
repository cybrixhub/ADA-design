import "server-only";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import { getSession } from "@/lib/admin/auth";
import { getProjects, redis } from "@/lib/admin/kv";
import type { BlogBlock, BlogPost, BlogText } from "@/lib/blog";
import { defaultPosts } from "@/lib/cms/default-posts";
import { defaultPages, defaultSets, SERVICE_PATHS } from "@/lib/cms/defaults";
import { docToProject } from "@/lib/cms/docs";
import { readAll, readRecord } from "@/lib/cms/store";
import type { Collection, DocData, DocRecord, SchemaEntry } from "@/lib/cms/types";
import { projects as staticProjects, type Project } from "@/lib/projects";

// Reads for the public website. Published records come from Redis through the
// Next.js data cache, which publishing clears; anything never published from
// the dashboard falls back to the approved content in defaults.ts.

export const CMS_TAG = "cms";

type PublicRecord = Pick<DocRecord, "published" | "unpublished" | "scheduled">;

const cachedRecords = unstable_cache(
  async (c: Collection): Promise<Record<string, PublicRecord>> => {
    const all = await readAll(c);
    return Object.fromEntries(
      Object.entries(all)
        .filter(([, r]) => r.published || r.unpublished || r.scheduled)
        .map(([id, r]) => [id, { published: r.published, unpublished: r.unpublished, scheduled: r.scheduled }]),
    );
  },
  ["ada-cms-records"],
  { tags: [CMS_TAG], revalidate: 3600 },
);

// Last good copy, so a database outage never takes the website down.
const lastGood = new Map<Collection, Record<string, PublicRecord>>();

async function records(c: Collection): Promise<Record<string, PublicRecord>> {
  if (!redis()) return {};
  try {
    const all = await cachedRecords(c);
    lastGood.set(c, all);
    return all;
  } catch (e) {
    console.error(`CMS ${c} records could not be read:`, e);
    const copy = lastGood.get(c);
    if (copy) return copy;
    // Built-in pages have approved defaults; articles do not, so fail
    // instead of caching a wrong 404.
    if (c === "post") throw e;
    return {};
  }
}

const cachedProjects = unstable_cache(
  async () => (await redis()?.get<Project[]>("ada:projects")) ?? null,
  ["ada-cms-projects"],
  { tags: [CMS_TAG], revalidate: 3600 },
);

let lastProjects: Project[] = staticProjects;

/** Published projects through the data cache. Safe on cached pages, where getProjects() is not. */
export async function getCachedProjects(): Promise<Project[]> {
  try {
    const list = await cachedProjects();
    lastProjects = Array.isArray(list) && list.length > 0 ? list : staticProjects;
  } catch (e) {
    console.error("Projects could not be read:", e);
  }
  return lastProjects;
}

/** What visitors see now: null when unpublished, undefined when never published */
export function liveData(r: PublicRecord | null | undefined, now = Date.now()): DocData | null | undefined {
  if (!r) return undefined;
  if (r.scheduled && Date.parse(r.scheduled.at) <= now) return r.scheduled.data;
  if (r.unpublished) return null;
  return r.published ?? undefined;
}

/** True when a signed-in dashboard user is viewing drafts */
export async function isPreview(): Promise<boolean> {
  return (await draftMode()).isEnabled && (await getSession()) !== null;
}

export async function getPage(path: string): Promise<DocData | null> {
  if (await isPreview()) {
    const r = await readRecord("page", path);
    if (r?.draft) return r.draft;
  }
  const live = liveData((await records("page"))[path]);
  return live === undefined ? defaultPages[path] ?? null : live;
}

export async function getSet(id: string): Promise<DocData> {
  if (await isPreview()) {
    const r = await readRecord("set", id);
    if (r?.draft) return r.draft;
  }
  return liveData((await records("set"))[id]) ?? defaultSets[id];
}

/** Pages added in the dashboard */
export async function getCustomPages(): Promise<[string, DocData][]> {
  return Object.entries(await records("page")).flatMap(([path, r]) => {
    const d = liveData(r);
    return d && !defaultPages[path] ? [[path, d] as [string, DocData]] : [];
  });
}

export type ServiceLink = { slug: string; code: string; title: string };

export async function getServiceLinks(): Promise<ServiceLink[]> {
  const pages = await Promise.all(SERVICE_PATHS.map(async (path) => [path, await getPage(path)] as const));
  return pages.flatMap(([path, d]) => {
    if (!d) return [];
    const hero = d.sections?.find((s) => s.type === "service-hero");
    return [{ slug: path.replace("/services/", ""), code: hero?.code ?? "", title: hero?.title ?? d.title }];
  });
}

/** Global schemas for a page; "home" ones are shown on the homepage only */
export async function getGlobalSchemas(path: string): Promise<SchemaEntry[]> {
  return ((await getSet("schemas")).schemas ?? []).filter((s) => s.scope === "all" || path === "/");
}

// ── Blog ──────────────────────────────────────────────────────────────────────

const fromMarkup = (text: string): BlogText =>
  text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return { text: part.slice(2, -2), bold: true };
    const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    return m ? { text: m[1], href: m[2] } : part;
  });

export function toPost(slug: string, d: DocData): BlogPost {
  const today = new Date().toISOString().slice(0, 10);
  const content = (d.sections ?? []).filter((s) => !s.hidden).flatMap((s): BlogBlock[] => {
    switch (s.type) {
      case "post-paragraph": return s.text.split(/\n{2,}/).filter((t: string) => t.trim()).map((t: string) => ({ type: "paragraph", text: fromMarkup(t) }));
      case "post-heading": return [{ type: "heading", text: s.text }];
      case "post-subheading": return [{ type: "subheading", text: s.text }];
      case "post-list": return [{ type: "list", items: s.items.map(fromMarkup) }];
      case "post-numbers": return [{ type: "list", items: s.items.map(fromMarkup), ordered: true }];
      case "post-quote": return [{ type: "quote", text: s.text, cite: s.cite || undefined }];
      case "post-table": return [{ type: "table", columns: s.columns, rows: s.rows.map((r: { cells: string[] }) => r.cells) }];
      case "faqs": return [{ type: "faqs", heading: s.heading, items: s.items }];
      case "post-image":
        return s.image?.src
          ? [{ type: "image", src: s.image.src, alt: s.image.alt, width: s.image.width ?? 1600, height: s.image.height ?? 1067, caption: s.caption || undefined }]
          : [];
      default: return [];
    }
  });
  return {
    slug,
    title: d.title,
    excerpt: d.excerpt ?? "",
    category: d.category ?? "",
    tags: d.tags ?? [],
    publishedAt: d.date || today,
    updatedAt: d.revised || undefined,
    author: d.author || undefined,
    image: d.image?.src ? d.image : { src: "/hero/02.jpg", alt: "" },
    featured: d.featured === true,
    related: d.related ?? [],
    autoSchema: d.autoSchema !== false,
    seo: d.seo,
    schemas: d.schemas ?? [],
    content,
  };
}

function livePost(slug: string, all: Record<string, PublicRecord>): DocData | null {
  const d = liveData(all[slug]);
  return d === undefined ? defaultPosts[slug] ?? null : d;
}

/** Published articles, newest first */
export async function getPosts(): Promise<BlogPost[]> {
  const all = await records("post");
  return [...new Set([...Object.keys(defaultPosts), ...Object.keys(all)])]
    .flatMap((slug) => {
      const d = livePost(slug, all);
      return d ? [toPost(slug, d)] : [];
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  if (await isPreview()) {
    const r = await readRecord("post", slug);
    if (r?.draft) return toPost(slug, r.draft);
  }
  const d = livePost(slug, await records("post"));
  return d ? toPost(slug, d) : null;
}

// ── Projects ──────────────────────────────────────────────────────────────────

/** Published projects, with the draft of `slug` on top while previewing */
export async function getProjectList(slug?: string): Promise<Project[]> {
  const list = await getProjects();
  if (!slug || !(await isPreview())) return list;
  const r = await readRecord("project", slug);
  if (!r?.draft) return list;
  const draft = docToProject(slug, r.draft);
  return list.some((p) => p.slug === slug) ? list.map((p) => (p.slug === slug ? draft : p)) : [...list, draft];
}

// ── Redirects ─────────────────────────────────────────────────────────────────

/** For a missing page: follows a redirect left by a changed URL, or shows 404 */
export async function redirectOrNotFound(path: string): Promise<never> {
  const r = (await records("set")).redirects?.published;
  const to = (r?.items as { from: string; to: string }[] | undefined)?.find((x) => x.from === path)?.to;
  if (to) permanentRedirect(to);
  notFound();
}
