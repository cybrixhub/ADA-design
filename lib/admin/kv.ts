import { Redis } from "@upstash/redis";
import { projects as staticProjects } from "@/lib/projects";
import type { Project } from "@/lib/projects";

export function redis(): Redis | null {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
}

const KEY = "ada:projects";
const USERS_KEY = "ada:users";

export async function getProjects(): Promise<Project[]> {
  const r = redis();
  if (!r) return staticProjects;
  try {
    const data = await r.get<Project[]>(KEY);
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  return staticProjects;
}

/**
 * Live list for read-modify-write. Unlike getProjects() it throws when Redis
 * fails, so a failed read can never overwrite live projects with static data.
 */
export async function getProjectsForWrite(): Promise<Project[]> {
  const r = redis();
  if (!r) throw new Error("Redis not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.");
  const data = await r.get<Project[]>(KEY);
  return Array.isArray(data) && data.length > 0 ? data : [...staticProjects];
}

export async function saveProjects(list: Project[]) {
  const r = redis();
  if (!r) throw new Error("Redis not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.");
  await r.set(KEY, list);
}

export async function getProjectBySlug(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug) ?? null;
}

export async function upsertProject(project: Project) {
  const all = await getProjectsForWrite();
  const idx = all.findIndex((p) => p.slug === project.slug);
  // Keep fields this caller does not know about (SEO, coordinates, image alt text).
  if (idx >= 0) all[idx] = { ...all[idx], ...project };
  else all.push(project);
  await saveProjects(all);
}

export async function removeProject(slug: string) {
  const all = await getProjectsForWrite();
  await saveProjects(all.filter((p) => p.slug !== slug));
}

export async function swapProjects(slug: string, direction: "up" | "down") {
  const all = await getProjectsForWrite();
  const idx = all.findIndex((p) => p.slug === slug);
  const target = direction === "up" ? idx - 1 : idx + 1;
  if (idx < 0 || target < 0 || target >= all.length) return;
  [all[idx], all[target]] = [all[target], all[idx]];
  await saveProjects(all);
}

export async function seedFromStatic() {
  await saveProjects(staticProjects);
  return staticProjects.length;
}

// ── Users ─────────────────────────────────────────────────────────────────────

export async function getUsers(): Promise<string[]> {
  const r = redis();
  if (!r) return [];
  try {
    const h = await r.hgetall<Record<string, string>>(USERS_KEY);
    return h ? Object.keys(h) : [];
  } catch {
    return [];
  }
}

export async function createUser(username: string, password: string) {
  const r = redis();
  if (!r) throw new Error("Redis not configured");
  const { default: bcrypt } = await import("bcryptjs");
  const hash = await bcrypt.hash(password, 12);
  await r.hset(USERS_KEY, { [username]: hash });
}

export async function deleteUser(username: string) {
  const r = redis();
  if (!r) throw new Error("Redis not configured");
  await r.hdel(USERS_KEY, username);
}

// ── Site settings ─────────────────────────────────────────────────────────────

const SETTINGS_KEY = "ada:settings";

export interface SiteSettings {
  heroSlugs: string[];
  contactEmail: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  heroSlugs: [],
  contactEmail: "",
};

export async function getSettings(): Promise<SiteSettings> {
  const r = redis();
  if (!r) return DEFAULT_SETTINGS;
  try {
    const data = await r.get<SiteSettings>(SETTINGS_KEY);
    return data ?? DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(s: SiteSettings) {
  const r = redis();
  if (!r) throw new Error("Redis not configured");
  await r.set(SETTINGS_KEY, s);
}
