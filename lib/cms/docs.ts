import { projectCoords } from "@/lib/project-coords";
import type { Project } from "@/lib/projects";
import { POST_FIELDS, PROJECT_FIELDS, REQUIRED_SECTIONS, SECTIONS, type Field } from "@/lib/cms/fields";
import { checkSchemas, schemaFaqs } from "@/lib/cms/schema";
import { SITE_URL } from "@/lib/site";
import type { Collection, Data, DocData, Issue, SchemaEntry, Section, Seo } from "@/lib/cms/types";

// Cleaning, checking and converting CMS documents. Client-safe.

/** Website path of a document (sets have none) */
export function pathOf(c: Collection, id: string): string | null {
  return c === "page" ? id : c === "post" ? `/blog/${id}` : c === "project" ? `/projects/${id}` : null;
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-").slice(0, 90).replace(/-$/, "");

// ── Cleaning ──────────────────────────────────────────────────────────────────

const str = (v: unknown, max = 20000) =>
  typeof v === "string" ? v.replace(/\r\n/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").slice(0, max) : "";
const strs = (v: unknown) => (Array.isArray(v) ? v.slice(0, 200).map((x) => str(x)) : []);

function cleanField(field: Field, v: unknown): unknown {
  switch (field.kind) {
    case "image": {
      const o = (v ?? {}) as Data;
      const size = Number(o.width) > 0 && Number(o.height) > 0 ? { width: Number(o.width), height: Number(o.height) } : {};
      return { src: str(o.src, 1000).trim(), alt: str(o.alt, 500), ...size };
    }
    case "strings": case "paragraphs": case "projects": case "services":
      return strs(v);
    case "items":
      return Array.isArray(v) ? v.slice(0, 100).map((x) => cleanFields(field.fields ?? [], (x ?? {}) as Data)) : [];
    case "link":
      return str(v, 1000).trim();
    default:
      return str(v);
  }
}

const cleanFields = (fields: Field[], v: Data): Data => Object.fromEntries(fields.map((x) => [x.key, cleanField(x, v[x.key])]));

function cleanSeo(v: Data = {}): Seo {
  const out: Data = {};
  for (const k of ["title", "description", "canonical", "ogTitle", "ogDescription", "ogImage", "twitterTitle", "twitterDescription", "twitterImage"]) {
    const s = str(v[k], 1000).trim();
    if (s) out[k] = s;
  }
  for (const k of ["noindex", "nofollow", "excludeFromSitemap"]) if (v[k] === true) out[k] = true;
  return out;
}

const cleanSchemas = (v: unknown): SchemaEntry[] =>
  (Array.isArray(v) ? v.slice(0, 20) : []).map((e: Data, i) => ({
    id: str(e?.id, 60) || `schema-${i}`,
    json: str(e?.json, 100000),
    ...(e?.scope === "home" || e?.scope === "all" ? { scope: e.scope } : {}),
  }));

/** Keeps only known fields with the right types */
export function cleanDoc(c: Collection, input: unknown): DocData {
  const v = (input ?? {}) as Data;
  const sections: Section[] = (Array.isArray(v.sections) ? v.sections.slice(0, 200) : [])
    .filter((s: Data) => s && Object.hasOwn(SECTIONS, s.type))
    .map((s: Data, i: number) => ({ id: str(s.id, 60) || `s${i}`, type: s.type, ...(s.hidden === true && { hidden: true }), ...cleanFields(SECTIONS[s.type].fields, s) }));
  const doc: DocData = { title: str(v.title, 300).trim(), sections, seo: cleanSeo(v.seo), schemas: cleanSchemas(v.schemas) };
  if (c === "post") {
    Object.assign(doc, cleanFields(POST_FIELDS, v), {
      date: /^\d{4}-\d{2}-\d{2}$/.test(v.date) ? v.date : "",
      revised: /^\d{4}-\d{2}-\d{2}$/.test(v.revised) ? v.revised : "",
      featured: v.featured === true,
      autoSchema: v.autoSchema !== false,
      related: strs(v.related),
    });
  }
  if (c === "project") {
    Object.assign(doc, cleanFields(PROJECT_FIELDS, v), {
      gallery: (Array.isArray(v.gallery) ? v.gallery.slice(0, 60) : []).map((g) => cleanField({ key: "", label: "", kind: "image" }, g)),
      position: str(v.position, 60).trim(),
    });
  }
  return doc;
}

// ── Projects ──────────────────────────────────────────────────────────────────

export function projectToDoc(p: Project): DocData {
  const coords = p.coords ? [p.coords.lat, p.coords.lng] : projectCoords[p.slug];
  return cleanDoc("project", {
    ...p,
    gallery: p.images.map((src) => ({ src, alt: p.imageAlts?.[src] ?? "" })),
    position: coords ? coords.join(", ") : "",
  });
}

const parsePosition = (s: string) => {
  const m = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/.exec(s);
  return m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180 ? { lat: +m[1], lng: +m[2] } : null;
};

export function docToProject(slug: string, d: DocData): Project {
  const gallery = (d.gallery ?? []) as { src: string; alt: string }[];
  const alts = Object.fromEntries(gallery.filter((g) => g.src && g.alt).map((g) => [g.src, g.alt]));
  const coords = parsePosition(d.position ?? "");
  const known = projectCoords[slug];
  return {
    slug,
    title: d.title,
    address: d.address ?? "",
    category: d.category ?? "",
    description: d.description ?? "",
    images: gallery.map((g) => g.src).filter(Boolean),
    ...(Object.keys(alts).length > 0 && { imageAlts: alts }),
    ...(coords && !(known && known[0] === coords.lat && known[1] === coords.lng) && { coords }),
    ...(d.seo && Object.keys(d.seo).length > 0 && { seo: d.seo }),
    ...(d.schemas && d.schemas.length > 0 && { schemas: d.schemas }),
  };
}

// ── Checks ────────────────────────────────────────────────────────────────────

const goodLink = (s: string) => /^(\/(?!\/)|#|https?:\/\/[^\s]+\.|mailto:[^\s@]+@|tel:[+\d])/.test(s) && !/\s/.test(s);
const goodImage = (s: string) => /^\/(?!\/)[^\s]*$/.test(s) || /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/\S+$/.test(s);
const empty = (v: unknown) => (Array.isArray(v) ? v.length === 0 : typeof v === "object" && v ? !(v as Data).src : !String(v ?? "").trim());

function checkFields(fields: Field[], data: Data, where: string, out: Issue[]) {
  for (const field of fields) {
    const v = data[field.key];
    const name = `${where}: ${field.label}`;
    if (field.required && empty(v)) out.push({ level: "error", message: `${name} is empty.` });
    if (field.kind === "link" && v && !goodLink(v)) out.push({ level: "error", message: `${name} is not a valid link. Start it with / or https://.` });
    if (field.kind === "image" && v?.src) {
      if (!goodImage(v.src)) out.push({ level: "error", message: `${name} must come from the media library.` });
      if (!v.alt?.trim()) out.push({ level: "warning", message: `${name} has no alt text.` });
    }
    if (field.kind === "rich" || field.kind === "paragraphs") {
      for (const t of Array.isArray(v) ? v : [v ?? ""]) {
        for (const m of String(t).matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)) {
          if (!goodLink(m[1])) out.push({ level: "error", message: `${name} contains an invalid link: ${m[1]}` });
        }
      }
    }
    if (field.kind === "items") (v ?? []).forEach((item: Data, i: number) => checkFields(field.fields ?? [], item, `${where}: ${field.label} ${i + 1}`, out));
  }
}

export function checkSeo(path: string, seo: Seo = {}, fallback?: { title?: string; description?: string }): Issue[] {
  const out: Issue[] = [];
  const title = seo.title || fallback?.title;
  const description = seo.description || fallback?.description;
  if (!title) out.push({ level: "warning", message: "Missing meta title." });
  else if (title.length > 65) out.push({ level: "warning", message: `Meta title is long (${title.length} characters; aim for up to 60).` });
  if (!description) out.push({ level: "warning", message: "Missing meta description." });
  else if (description.length > 165) out.push({ level: "warning", message: `Meta description is long (${description.length} characters; aim for up to 160).` });
  if (seo.canonical) {
    const own = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    if (!seo.canonical.startsWith(`${SITE_URL}/`) && seo.canonical !== SITE_URL) out.push({ level: "error", message: `The canonical URL must start with ${SITE_URL}.` });
    else if (seo.canonical.replace(/\/$/, "") !== own) out.push({ level: "warning", message: "The canonical URL points to a different page, so this page may drop out of search results." });
  }
  if (seo.noindex) out.push({ level: "warning", message: "This page is hidden from search engines (noindex)." });
  for (const k of ["ogImage", "twitterImage"] as const) {
    if (seo[k] && !goodImage(seo[k]!)) out.push({ level: "error", message: "Share images must come from the media library." });
  }
  return out;
}

/** All problems with a document. Errors block publishing. */
export function checkDoc(c: Collection, id: string, d: DocData, globalSchemas: SchemaEntry[] = []): Issue[] {
  const out: Issue[] = [];
  const path = pathOf(c, id);
  if (!d.title) out.push({ level: "error", message: "The title is empty." });
  const visible = (d.sections ?? []).filter((s) => !s.hidden);
  for (const s of visible) checkFields(SECTIONS[s.type].fields, s, SECTIONS[s.type].label, out);
  for (const type of REQUIRED_SECTIONS[id] ?? []) {
    if (!visible.some((s) => s.type === type)) out.push({ level: "error", message: `This page needs its "${SECTIONS[type].label}" section.` });
  }
  if (c === "page" && visible.length === 0) out.push({ level: "error", message: "Add at least one section." });
  if (c === "post") {
    checkFields(POST_FIELDS, d, "Article", out);
    if (visible.length === 0) out.push({ level: "error", message: "The article has no content." });
  }
  if (c === "project") {
    checkFields(PROJECT_FIELDS, d, "Project", out);
    const gallery = (d.gallery ?? []) as { src: string }[];
    if (gallery.length === 0) out.push({ level: "warning", message: "The project has no images." });
    if (gallery.some((g) => g.src && !goodImage(g.src))) out.push({ level: "error", message: "Project images must come from the media library." });
    if (d.position && !parsePosition(d.position)) out.push({ level: "error", message: "Map position must look like: -33.7697, 150.8672" });
  }
  if (path) {
    const fallback = c === "post" ? { title: d.title, description: d.excerpt } : c === "project" ? { title: d.title, description: d.description?.slice(0, 160) } : undefined;
    out.push(...checkSeo(path, d.seo, fallback));
  }

  const own = d.schemas ?? [];
  if (c === "set") {
    // Global schemas: check the homepage set together, and the "all pages" set
    out.push(...checkSchemas(own));
  } else {
    const shared = globalSchemas.filter((g) => g.scope === "all" || path === "/");
    out.push(...checkSchemas([...shared, ...own]));
    const faqs = visible.filter((s) => s.type === "faqs").flatMap((s) => s.items as { question: string; answer: string }[]);
    const inSchema = schemaFaqs(own);
    if (inSchema && JSON.stringify(inSchema) !== JSON.stringify(faqs.map((x) => ({ question: x.question, answer: x.answer })))) {
      out.push({ level: "warning", message: "The FAQPage schema does not match the FAQs shown on the page. Use “Update from page FAQs” in the Schema tab." });
    }
  }
  return out;
}

/** Changes that need an extra confirmation because they affect search engines */
export function protectedChanges(before: DocData | null, after: DocData): string[] {
  if (!before) return [];
  const out: string[] = [];
  const a = before.seo ?? {};
  const b = after.seo ?? {};
  if ((a.canonical ?? "") !== (b.canonical ?? "")) out.push("Canonical URL");
  if (!!a.noindex !== !!b.noindex) out.push(b.noindex ? "Hide from search engines (noindex)" : "Show in search engines (index)");
  if (!!a.nofollow !== !!b.nofollow) out.push("Follow links setting");
  if (!!a.excludeFromSitemap !== !!b.excludeFromSitemap) out.push("Sitemap inclusion");
  const s = (d: DocData) => JSON.stringify((d.schemas ?? []).map((x) => [x.json, x.scope ?? ""]));
  if (s(before) !== s(after)) out.push("Structured data (JSON-LD)");
  if ((before.autoSchema !== false) !== (after.autoSchema !== false)) out.push("Automatic BlogPosting schema");
  return out;
}
