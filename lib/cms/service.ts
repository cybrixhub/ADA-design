import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { del, put } from "@vercel/blob";
import { UserError } from "@/lib/admin/accounts";
import { hasRole } from "@/lib/admin/auth";
import { getProjects, getProjectsForWrite, redis, saveProjects } from "@/lib/admin/kv";
import { CMS_TAG, liveData, toPost } from "@/lib/cms/content";
import { defaultPosts } from "@/lib/cms/default-posts";
import { defaultPages, defaultSets } from "@/lib/cms/defaults";
import { checkDoc, cleanDoc, docToProject, pathOf, projectToDoc, protectedChanges, slugify } from "@/lib/cms/docs";
import { blogPostingSchema } from "@/lib/cms/post-schema";
import { typesOf, parseSchema, topNodes, definedIds } from "@/lib/cms/schema";
import * as store from "@/lib/cms/store";
import type { Collection, DocData, DocRecord, Issue, MediaItem, SessionUser } from "@/lib/cms/types";

// Everything the dashboard reads and writes. Callers pass the signed-in user;
// permissions are checked here as well as in the actions.

export type Status = "published" | "draft" | "scheduled" | "unpublished";

export type AdminDoc = {
  collection: Collection;
  id: string;
  path: string | null;
  /** The version to edit: the draft if there is one, otherwise the live one */
  data: DocData;
  live: DocData | null;
  status: Status;
  hasDraft: boolean;
  /** Part of the original website: can be unpublished but not deleted */
  builtIn: boolean;
  rev: number;
  scheduledAt: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
  publishedAt: string | null;
};

function refreshSite() {
  revalidateTag(CMS_TAG);
  revalidatePath("/", "layout");
}

const DEFAULTS: Partial<Record<Collection, Record<string, DocData>>> = { page: defaultPages, post: defaultPosts, set: defaultSets };
const FIXED_SETS = ["navigation", "footer", "testimonials", "schemas"];

function describe(c: Collection, id: string, r: DocRecord | null, fallback: DocData | null): AdminDoc | null {
  // A due schedule counts as published
  const due = !!r?.scheduled && Date.parse(r.scheduled.at) <= Date.now();
  // Published projects live in ada:projects, so `fallback` is their live copy
  const live = c === "project" ? fallback : (liveData(r) === undefined ? fallback : liveData(r)) ?? null;
  const pending = r?.scheduled && !due ? r.scheduled : null;
  const data = r?.draft ?? pending?.data ?? live ?? r?.published;
  if (!data) return null;
  return {
    collection: c, id, path: pathOf(c, id), data, live,
    status: pending ? "scheduled" : live ? "published" : r?.unpublished ? "unpublished" : "draft",
    hasDraft: !!r?.draft,
    builtIn: c === "set" || !!DEFAULTS[c]?.[id],
    rev: r?.rev ?? 0,
    scheduledAt: pending?.at ?? null,
    updatedAt: r?.updatedAt ?? null,
    updatedBy: r?.updatedBy ?? null,
    publishedAt: due ? r!.scheduled!.at : r?.publishedAt ?? null,
  };
}

export async function getDoc(c: Collection, id: string): Promise<AdminDoc | null> {
  const r = await store.readRecord(c, id);
  if (c === "project") {
    const p = (await getProjects()).find((x) => x.slug === id);
    return describe(c, id, r, p ? projectToDoc(p) : null);
  }
  if (c === "set" && !FIXED_SETS.includes(id)) return null;
  return describe(c, id, r, DEFAULTS[c]?.[id] ?? null);
}

export async function listDocs(c: Collection): Promise<AdminDoc[]> {
  const all = await store.readAll(c);
  const out: AdminDoc[] = [];
  const add = (id: string, fallback: DocData | null) => {
    const d = describe(c, id, all[id] ?? null, fallback);
    if (d) out.push(d);
  };
  if (c === "project") {
    const list = await getProjects();
    list.forEach((p) => add(p.slug, projectToDoc(p)));
    Object.keys(all).filter((id) => !list.some((p) => p.slug === id)).forEach((id) => add(id, null));
  } else {
    const defaults = DEFAULTS[c] ?? {};
    const ids = c === "set" ? FIXED_SETS : [...new Set([...Object.keys(defaults), ...Object.keys(all)])];
    ids.forEach((id) => add(id, defaults[id] ?? null));
    if (c === "post") out.sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));
  }
  return out;
}

const globalSchemas = async () => (await getDoc("set", "schemas"))?.live?.schemas ?? [];

/** The automatic BlogPosting is checked together with the article's own schemas */
function withAutoSchema(c: Collection, id: string, d: DocData): DocData {
  if (c !== "post" || d.autoSchema === false) return d;
  return { ...d, schemas: [{ id: "auto", json: JSON.stringify(blogPostingSchema(toPost(id, d))) }, ...(d.schemas ?? [])] };
}

export async function check(c: Collection, id: string, d: DocData): Promise<Issue[]> {
  const globals = await globalSchemas();
  return checkDoc(c, id, withAutoSchema(c, id, d), globals);
}

/** Problems across the whole website, for the overview and SEO manager */
export async function auditSite() {
  const [pages, posts, projects, globals] = await Promise.all([listDocs("page"), listDocs("post"), listDocs("project"), globalSchemas()]);
  const docs = [...pages, ...posts, ...projects];
  const titles = new Map<string, number>();
  const ids = new Map<string, Set<string>>();
  for (const d of docs) {
    if (!d.live) continue;
    const t = d.live.seo?.title ?? d.live.title;
    titles.set(t, (titles.get(t) ?? 0) + 1);
    for (const s of d.live.schemas ?? []) for (const x of definedIds(parseSchema(s.json).value)) ids.set(x, (ids.get(x) ?? new Set()).add(d.id));
  }
  return docs.map((d) => {
    const target = d.live ?? d.data;
    const issues = checkDoc(d.collection, d.id, withAutoSchema(d.collection, d.id, target), globals);
    if (d.live && (titles.get(target.seo?.title ?? target.title) ?? 0) > 1) issues.push({ level: "warning", message: "Another page has the same meta title." });
    for (const [x, where] of ids) if (where.size > 1 && where.has(d.id)) issues.push({ level: "warning", message: `The schema @id "${x}" is also defined on another page.` });
    const schemaTypes = (target.schemas ?? []).flatMap((s) => topNodes(parseSchema(s.json).value).flatMap(typesOf));
    if (d.collection === "post" && target.autoSchema !== false) schemaTypes.unshift("BlogPosting");
    return { doc: d, issues, schemaTypes };
  });
}

// ── Permissions ───────────────────────────────────────────────────────────────

/** Editors prepare drafts; Admins publish and manage SEO; only Super Admins change global schemas */
function assertCanEdit(user: SessionUser, c: Collection, id: string) {
  if (c === "set" && !FIXED_SETS.includes(id)) throw new UserError("Not found.");
  const need = c !== "set" || id === "testimonials" ? "editor" : id === "schemas" ? "super" : "admin";
  if (!hasRole(user, need)) throw new UserError("You don't have permission to edit this.");
}

function assertCanPublish(user: SessionUser, c: Collection, id: string) {
  assertCanEdit(user, c, id);
  if (!hasRole(user, "admin")) throw new UserError("Only Admins can publish. Save a draft and ask an Admin to publish it.");
}

const SIZE_LIMIT = 600_000;

async function prepare(user: SessionUser, c: Collection, id: string, input: unknown): Promise<{ data: DocData; before: AdminDoc | null }> {
  const data = cleanDoc(c, input);
  if (JSON.stringify(data).length > SIZE_LIMIT) throw new UserError("This is too large to save.");
  const before = await getDoc(c, id);
  if (!hasRole(user, "admin") && before) {
    const changed = protectedChanges(before.data, data);
    if (changed.length) throw new UserError(`Only Admins can change: ${changed.join(", ")}.`);
  }
  if (!hasRole(user, "admin") && !before && (data.schemas?.length || data.seo?.canonical || data.seo?.noindex)) throw new UserError("Only Admins can change SEO settings.");
  return { data, before };
}

const stamp = (user: SessionUser) => ({ updatedAt: new Date().toISOString(), updatedBy: user.name });

/** Moves a due schedule into `published` before the record is changed */
function settle(r: DocRecord | null): Partial<DocRecord> {
  if (!r) return {};
  if (r.scheduled && Date.parse(r.scheduled.at) <= Date.now()) {
    return { ...r, published: r.scheduled.data, scheduled: null, unpublished: false, publishedAt: r.scheduled.at, publishedBy: r.scheduled.by };
  }
  return r;
}

const label = (c: Collection, id: string, d?: DocData | null) => `${d?.title || id} (${pathOf(c, id) ?? id})`;

// ── Writes ────────────────────────────────────────────────────────────────────

const RESERVED = ["admin", "api", "dashboard", "projects", "services", "about", "contact", "blog", "maintenance", "icon", "opengraph-image", "sitemap", "robots", "hero", "team", "reviews", "index"];

function newId(c: Collection, slug: string): string {
  const s = slugify(slug);
  if (!s) throw new UserError("Enter a URL made of letters, numbers and hyphens.");
  if (c === "page" && RESERVED.includes(s)) throw new UserError("That URL is used by the website. Choose another one.");
  return c === "page" ? `/${s}` : s;
}

export async function createDoc(user: SessionUser, c: Collection, title: string, slug: string) {
  if (c === "set") throw new UserError("Not found.");
  if (!title.trim()) throw new UserError("Enter a title.");
  const id = newId(c, slug || title);
  if (await getDoc(c, id)) throw new UserError("That URL is already in use.");
  const sections =
    c === "page"
      ? [{ id: "page-hero", type: "page-hero", heading: title }, { id: "split-text", type: "split-text", heading: "" }]
      : c === "post" ? [{ id: "p1", type: "post-paragraph", text: "" }] : [];
  const draft = cleanDoc(c, { title, sections, date: c === "post" ? new Date().toISOString().slice(0, 10) : "" });
  await store.updateRecord(c, id, 0, () => ({ draft, createdAt: new Date().toISOString(), ...stamp(user) }));
  await store.logActivity(user.name, "Created", label(c, id, draft));
  return id;
}

export async function saveDraft(user: SessionUser, c: Collection, id: string, rev: number, input: unknown) {
  assertCanEdit(user, c, id);
  const { data, before } = await prepare(user, c, id, input);
  if (!before) throw new UserError("This no longer exists.");
  const r = await store.updateRecord(c, id, rev, (cur) => ({ ...settle(cur), draft: data, ...stamp(user) }));
  await store.logActivity(user.name, "Saved draft", label(c, id, data));
  return r.rev;
}

export async function discardDraft(user: SessionUser, c: Collection, id: string, rev: number) {
  assertCanEdit(user, c, id);
  const before = await getDoc(c, id);
  if (!before?.hasDraft) throw new UserError("There is no draft to discard.");
  if (!before.live && before.status !== "scheduled") throw new UserError("This has no published version to go back to.");
  await store.addHistory(c, id, { at: new Date().toISOString(), by: user.name, action: "Discarded draft", data: before.data });
  await store.updateRecord(c, id, rev, (cur) => ({ ...settle(cur), draft: null, ...stamp(user) }));
  await store.logActivity(user.name, "Discarded draft", label(c, id, before.data));
}

export type PublishResult = { rev: number } | { issues: Issue[] } | { confirm: string[] };

async function putProject(id: string, data: DocData) {
  await store.withLock("projects", async () => {
    const all = await getProjectsForWrite();
    const i = all.findIndex((p) => p.slug === id);
    if (i >= 0) all[i] = docToProject(id, data);
    else all.push(docToProject(id, data));
    await saveProjects(all);
  });
}

/** Publishes now, or at `scheduleAt` for articles. Refuses invalid content. */
export async function publish(
  user: SessionUser, c: Collection, id: string, rev: number, input: unknown, confirmed: boolean, scheduleAt?: string,
): Promise<PublishResult> {
  assertCanPublish(user, c, id);
  const { data, before } = await prepare(user, c, id, input);
  if (!before) throw new UserError("This no longer exists.");
  const issues = await check(c, id, data);
  if (issues.some((i) => i.level === "error")) return { issues };
  const guarded = protectedChanges(before.live, data);
  if (guarded.length && !confirmed) return { confirm: guarded };

  const now = new Date().toISOString();
  if (scheduleAt) {
    if (c !== "post") throw new UserError("Only articles can be scheduled.");
    const at = new Date(scheduleAt);
    if (Number.isNaN(at.getTime()) || at.getTime() < Date.now() + 60_000) throw new UserError("Choose a time in the future.");
    const r = await store.updateRecord(c, id, rev, (cur) => ({ ...settle(cur), draft: null, scheduled: { at: at.toISOString(), data, by: user.name }, ...stamp(user) }));
    await store.logActivity(user.name, `Scheduled for ${at.toISOString()}`, label(c, id, data));
    refreshSite();
    return { rev: r.rev };
  }

  const r = await store.updateRecord(c, id, rev, async (cur) => {
    // Written inside the lock, after the revision check
    if (c === "project") await putProject(id, data);
    return {
      ...settle(cur), draft: null, scheduled: null, unpublished: false,
      published: c === "project" ? null : data, publishedAt: now, publishedBy: user.name, ...stamp(user),
    };
  });
  // The first time, keep the version that was live before
  if (before.live && (await store.readHistory(c, id)).length === 0) {
    await store.addHistory(c, id, { at: now, by: "Website", action: "Version before this change", data: before.live });
  }
  await store.addHistory(c, id, { at: now, by: user.name, action: "Published", data });
  await store.logActivity(user.name, "Published", label(c, id, data));
  refreshSite();
  return { rev: r.rev };
}

export async function unpublish(user: SessionUser, c: Collection, id: string, rev: number) {
  assertCanPublish(user, c, id);
  if (c === "set" || ["/", "/projects", "/contact"].includes(id)) throw new UserError("The website needs this, so it can't be unpublished.");
  const before = await getDoc(c, id);
  if (!before || (!before.live && before.status !== "scheduled")) throw new UserError("This is not published.");
  await store.updateRecord(c, id, rev, async (cur) => {
    if (c === "project") {
      await store.withLock("projects", async () => {
        const rest = (await getProjectsForWrite()).filter((p) => p.slug !== id);
        // An empty list would bring back the original projects
        if (rest.length === 0) throw new UserError("At least one project must stay published.");
        await saveProjects(rest);
      });
    }
    return { ...settle(cur), draft: cur?.draft ?? before.data, scheduled: null, unpublished: true, ...stamp(user) };
  });
  await store.addHistory(c, id, { at: new Date().toISOString(), by: user.name, action: "Unpublished", data: before.live ?? before.data });
  await store.logActivity(user.name, "Unpublished", label(c, id, before.data));
  refreshSite();
}

export async function removeDoc(user: SessionUser, c: Collection, id: string) {
  assertCanPublish(user, c, id);
  const before = await getDoc(c, id);
  if (!before) throw new UserError("This no longer exists.");
  if (before.builtIn) throw new UserError("Original website content can't be deleted. Unpublish this instead.");
  if (before.live) throw new UserError("Unpublish this before deleting it.");
  await store.deleteRecord(c, id);
  await store.db().del(`ada:cms:history:${c}:${id}`);
  await store.logActivity(user.name, "Deleted", label(c, id, before.data));
  refreshSite();
}

export async function restoreVersion(user: SessionUser, c: Collection, id: string, rev: number, at: string, action: string) {
  assertCanEdit(user, c, id);
  const version = (await store.readHistory(c, id)).find((h) => h.at === at && h.action === action);
  if (!version) throw new UserError("That version is no longer available.");
  const { data } = await prepare(user, c, id, version.data);
  await store.updateRecord(c, id, rev, (cur) => ({ ...settle(cur), draft: data, ...stamp(user) }));
  await store.logActivity(user.name, "Restored a version as draft", label(c, id, data));
}

/** Moves a page, article or project to a new URL and redirects the old one */
export async function changeSlug(user: SessionUser, c: Collection, id: string, rev: number, slug: string) {
  assertCanPublish(user, c, id);
  const before = await getDoc(c, id);
  if (!before || before.builtIn) throw new UserError("This URL is fixed.");
  const to = newId(c, slug);
  if (to === id) throw new UserError("That is already the URL.");
  if (await getDoc(c, to)) throw new UserError("That URL is already in use.");
  const current = await store.readRecord(c, id);
  if ((current?.rev ?? 0) !== rev) throw new UserError("Someone changed this after you opened it. Reload the page first.");
  if (c === "project" && before.live) {
    await store.withLock("projects", async () => {
      const all = await getProjectsForWrite();
      const i = all.findIndex((p) => p.slug === id);
      // Keep the map position, which is looked up by the original URL
      if (i >= 0) all[i] = docToProject(to, projectToDoc(all[i]));
      await saveProjects(all);
    });
  }
  const { rev: _old, ...rest } = current ?? { rev: 0, updatedAt: "", updatedBy: "" };
  void _old;
  await store.updateRecord(c, to, 0, () => ({ ...rest, ...stamp(user) }));
  await store.deleteRecord(c, id);
  await store.moveHistory(c, id, to);
  const [a, b] = [pathOf(c, id)!, pathOf(c, to)!];
  if (before.live) {
    await store.updateRecord("set", "redirects", null, (cur) => {
      const items = ((cur?.published?.items ?? []) as { from: string; to: string }[])
        .filter((x) => x.from !== a && x.from !== b)
        .map((x) => (x.to === a ? { ...x, to: b } : x));
      return { published: { title: "Redirects", items: [...items, { from: a, to: b }] }, ...stamp(user) };
    });
  }
  await store.logActivity(user.name, `Changed URL to ${b}`, label(c, id, before.data));
  refreshSite();
  return to;
}

export async function listRedirects(): Promise<{ from: string; to: string }[]> {
  return ((await store.readRecord("set", "redirects"))?.published?.items ?? []) as { from: string; to: string }[];
}

export async function moveProject(user: SessionUser, id: string, direction: "up" | "down") {
  assertCanPublish(user, "project", id);
  await store.withLock("projects", async () => {
    const all = await getProjectsForWrite();
    const i = all.findIndex((p) => p.slug === id);
    const j = direction === "up" ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= all.length) return;
    [all[i], all[j]] = [all[j], all[i]];
    await saveProjects(all);
  });
  await store.logActivity(user.name, `Moved ${direction}`, `/projects/${id}`);
  refreshSite();
}

// ── Media ─────────────────────────────────────────────────────────────────────

const MAX_UPLOAD = 15 * 1024 * 1024;
const TYPES = ["jpeg", "png", "webp", "avif", "gif", "heif"];

async function optimise(file: File) {
  if (file.size > MAX_UPLOAD) throw new UserError("The image is larger than 15 MB.");
  const { default: sharp } = await import("sharp");
  const input = Buffer.from(await file.arrayBuffer());
  try {
    // The format is read from the file itself, not from its name
    const meta = await sharp(input, { limitInputPixels: 80_000_000 }).metadata();
    if (!meta.format || !TYPES.includes(meta.format)) throw new Error("format");
    const image = sharp(input, { limitInputPixels: 80_000_000 }).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true });
    const { data, info } = await (meta.hasAlpha ? image.webp({ quality: 85 }) : image.jpeg({ quality: 84, mozjpeg: true })).toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height, type: meta.hasAlpha ? "image/webp" : "image/jpeg", ext: meta.hasAlpha ? "webp" : "jpg" };
  } catch {
    throw new UserError("This file is not a supported image. Use JPG, PNG, WebP, AVIF or GIF.");
  }
}

async function storeImage(file: File) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new UserError("Image storage is not configured. Set BLOB_READ_WRITE_TOKEN.");
  const img = await optimise(file);
  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const { url } = await put(`media/${base}.${img.ext}`, img.data, { access: "public", contentType: img.type, addRandomSuffix: true });
  return { url, name: `${base}.${img.ext}`, width: img.width, height: img.height, size: img.data.length, type: img.type };
}

const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function uploadMedia(user: SessionUser, file: File, folder: string): Promise<MediaItem> {
  // Fail before uploading when the record could not be saved
  store.db();
  const saved = await storeImage(file);
  const item: MediaItem = {
    id: crypto.randomUUID(), ...saved, title: saved.name.replace(/\.[^.]+$/, "").replace(/-/g, " "), alt: "",
    folder: text(folder, 60) || "General", uploadedAt: new Date().toISOString(), uploadedBy: user.name,
  };
  try {
    await store.writeMedia(item);
  } catch (e) {
    await del(saved.url).catch(() => {});
    throw e;
  }
  await store.logActivity(user.name, "Uploaded image", item.name);
  return item;
}

export async function updateMedia(user: SessionUser, id: string, v: { title: string; alt: string; folder: string }) {
  const item = (await store.readMedia()).find((m) => m.id === id);
  if (!item) throw new UserError("Image not found.");
  await store.writeMedia({ ...item, title: text(v.title, 200), alt: text(v.alt, 500), folder: text(v.folder, 60) || "General" });
  await store.logActivity(user.name, "Edited image details", item.name);
}

const COLLECTIONS: Collection[] = ["page", "post", "project", "set"];

/** Image URL → where it is used. Built-in images are found this way too. */
export async function mediaUsage(): Promise<Record<string, { label: string; live: boolean }[]>> {
  const usage: Record<string, { label: string; live: boolean }[]> = {};
  const docs = (await Promise.all(COLLECTIONS.map(listDocs))).flat();
  const find = (d: DocData | null) => new Set([...JSON.stringify(d ?? {}).matchAll(/"((?:https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com)?\/[^"\s]+\.(?:jpe?g|png|webp|avif|gif))"/gi)].map((m) => m[1]));
  for (const d of docs) {
    const live = find(d.live);
    for (const url of new Set([...live, ...find(d.data)])) (usage[url] ??= []).push({ label: label(d.collection, d.id, d.data), live: live.has(url) });
  }
  return usage;
}

export async function removeMedia(user: SessionUser, id: string, force: boolean): Promise<{ usedBy: string[] } | null> {
  if (!hasRole(user, "admin")) throw new UserError("Only Admins can delete images.");
  const item = (await store.readMedia()).find((m) => m.id === id);
  if (!item) throw new UserError("Image not found.");
  const uses = (await mediaUsage())[item.url] ?? [];
  if (uses.length && !force) return { usedBy: uses.map((u) => `${u.label}${u.live ? ", live on the website" : ", in a draft"}`) };
  await store.deleteMediaRecord(id);
  await del(item.url).catch((e) => console.error("Blob not deleted:", e));
  await store.logActivity(user.name, uses.length ? "Deleted image in use" : "Deleted image", item.name);
  return null;
}

/** Uploads a new file and switches every page, draft and project to it */
export async function replaceMedia(user: SessionUser, id: string, file: File) {
  if (!hasRole(user, "admin")) throw new UserError("Only Admins can replace images.");
  const item = (await store.readMedia()).find((m) => m.id === id);
  if (!item) throw new UserError("Image not found.");
  const saved = await storeImage(file);
  const swap = <T,>(v: T): T => JSON.parse(JSON.stringify(v).split(JSON.stringify(item.url)).join(JSON.stringify(saved.url)));
  for (const c of COLLECTIONS) {
    for (const [key, r] of Object.entries(await store.readAll(c))) {
      if (JSON.stringify(r).includes(item.url)) {
        await store.updateRecord(c, key, null, (cur) => {
          const { rev: _rev, ...rest } = swap(cur ?? r);
          void _rev;
          return { ...rest, ...stamp(user) };
        });
      }
    }
  }
  await store.withLock("projects", async () => {
    const all = await getProjectsForWrite();
    if (JSON.stringify(all).includes(item.url)) await saveProjects(swap(all));
  });
  // The old file stays in storage so earlier versions in the history still work
  await store.writeMedia({ ...item, ...saved });
  await store.logActivity(user.name, "Replaced image", item.name);
  refreshSite();
}

// ── Backup ────────────────────────────────────────────────────────────────────

/** All content, without accounts, passwords or tokens */
export async function exportContent() {
  const collections = await Promise.all(COLLECTIONS.map(async (c) => [c, await store.readAll(c)] as const));
  const media = await store.readMedia();
  return {
    format: "ada-cms-backup", version: 1, exportedAt: new Date().toISOString(),
    projects: await getProjects(),
    ...Object.fromEntries(collections),
    media,
    // What the website shows now, including content never edited here
    live: Object.fromEntries(await Promise.all(COLLECTIONS.map(async (c) => [c, Object.fromEntries((await listDocs(c)).map((d) => [d.id, d.live]))]))),
  };
}

export const databaseReady = () => redis() !== null;
export const storageReady = () => !!process.env.BLOB_READ_WRITE_TOKEN;
