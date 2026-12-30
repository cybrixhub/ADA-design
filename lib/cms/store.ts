import "server-only";
import { randomUUID } from "crypto";
import { redis } from "@/lib/admin/kv";
import { UserError } from "@/lib/admin/accounts";
import type { Activity, Collection, DocData, DocRecord, HistoryEntry, MediaItem } from "@/lib/cms/types";

// CMS records in the existing Upstash Redis:
//   ada:cms:<collection>          hash  slug → DocRecord (draft + published copy)
//   ada:cms:history:<coll>:<slug> list  last 20 saved/published versions
//   ada:cms:activity              list  last 1000 admin actions
//   ada:cms:media                 hash  id → MediaItem
// Published projects stay in ada:projects, which the website already reads.

const HISTORY = 20;
const ACTIVITY = 1000;

export function db() {
  const r = redis();
  if (!r) throw new UserError("The database is not configured, so changes can't be saved. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.");
  return r;
}

const key = (c: Collection) => `ada:cms:${c}`;

export async function readRecord(c: Collection, id: string): Promise<DocRecord | null> {
  return redis()?.hget<DocRecord>(key(c), id) ?? null;
}

export async function readAll(c: Collection): Promise<Record<string, DocRecord>> {
  return (await redis()?.hgetall<Record<string, DocRecord>>(key(c))) ?? {};
}

/** Runs one writer at a time per lock name */
export async function withLock<T>(name: string, fn: () => Promise<T>): Promise<T> {
  const lock = `ada:lock:${name}`;
  const token = randomUUID();
  for (let i = 0; ; i++) {
    if (await db().set(lock, token, { nx: true, px: 15000 })) break;
    if (i >= 20) throw new UserError("Someone else is saving right now. Try again in a moment.");
    await new Promise((r) => setTimeout(r, 150));
  }
  try {
    return await fn();
  } finally {
    if ((await db().get(lock)) === token) await db().del(lock);
  }
}

/**
 * Changes a record under a lock. `expectedRev` is the revision the editor was
 * opened with; if someone saved since then the write is refused.
 */
export async function updateRecord(
  c: Collection,
  id: string,
  expectedRev: number | null,
  change: (current: DocRecord | null) => Omit<DocRecord, "rev"> | Promise<Omit<DocRecord, "rev">>,
): Promise<DocRecord> {
  return withLock(`${c}:${id}`, async () => {
    const current = await readRecord(c, id);
    if (expectedRev !== null && (current?.rev ?? 0) !== expectedRev) {
      throw new UserError(
        `${current?.updatedBy ?? "Someone"} changed this after you opened it. Reload the page to get the latest version, then make your change again.`,
      );
    }
    const next: DocRecord = { ...(await change(current)), rev: (current?.rev ?? 0) + 1 };
    await db().hset(key(c), { [id]: next });
    return next;
  });
}

export async function deleteRecord(c: Collection, id: string) {
  await db().hdel(key(c), id);
}

export async function addHistory(c: Collection, id: string, entry: HistoryEntry) {
  const k = `ada:cms:history:${c}:${id}`;
  await db().lpush(k, entry);
  await db().ltrim(k, 0, HISTORY - 1);
}

export async function readHistory(c: Collection, id: string): Promise<HistoryEntry[]> {
  return (await redis()?.lrange<HistoryEntry>(`ada:cms:history:${c}:${id}`, 0, HISTORY - 1)) ?? [];
}

export async function moveHistory(c: Collection, from: string, to: string) {
  const items = await readHistory(c, from);
  if (items.length) await db().rpush(`ada:cms:history:${c}:${to}`, ...items);
  await db().del(`ada:cms:history:${c}:${from}`);
}

export async function logActivity(by: string, action: string, target: string) {
  const entry: Activity = { at: new Date().toISOString(), by, action, target };
  try {
    await db().lpush("ada:cms:activity", entry);
    await db().ltrim("ada:cms:activity", 0, ACTIVITY - 1);
  } catch (e) {
    console.error("Activity log failed:", e);
  }
}

export async function readActivity(limit = 100, offset = 0): Promise<Activity[]> {
  return (await redis()?.lrange<Activity>("ada:cms:activity", offset, offset + limit - 1)) ?? [];
}

export async function readMedia(): Promise<MediaItem[]> {
  const all = await redis()?.hgetall<Record<string, MediaItem>>("ada:cms:media");
  return Object.values(all ?? {}).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
}

export async function writeMedia(item: MediaItem) {
  await db().hset("ada:cms:media", { [item.id]: item });
}

export async function deleteMediaRecord(id: string) {
  await db().hdel("ada:cms:media", id);
}

export type { DocData };
