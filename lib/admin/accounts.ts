import "server-only";
import { createHash, randomBytes } from "crypto";
import { redis } from "@/lib/admin/kv";
import type { Role } from "@/lib/cms/types";

// Dashboard accounts, one-time tokens and rate limits. Extends the original
// admin users (ada:users, username → bcrypt hash), which keep working and are
// treated as Admins. The env login (ADMIN_DEFAULT_USER / _PASSWORD) is the
// bootstrap Super Admin.

const ACCOUNTS = "ada:accounts";
const LEGACY_USERS = "ada:users";

export type Account = {
  email: string;
  name: string;
  role: Role;
  status: "active" | "disabled";
  hash: string;
  /** Raised to sign the account out everywhere */
  version: number;
  createdAt: string;
  lastLoginAt?: string;
};

export class UserError extends Error {}

function db() {
  const r = redis();
  if (!r) throw new UserError("The database is not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.");
  return r;
}

export const normalEmail = (v: string) => v.trim().toLowerCase();
export const validEmail = (v: string) => v.length <= 200 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v);

/** Returns a message when the password is not acceptable */
export function passwordProblem(p: string): string | null {
  if (p.length < 12) return "Use at least 12 characters.";
  if (Buffer.byteLength(p) > 72) return "Use no more than 72 characters.";
  if (/^(.)\1+$/.test(p) || /password|adadesign/i.test(p)) return "This password is too easy to guess.";
  return null;
}

async function bcrypt() {
  return (await import("bcryptjs")).default;
}

export async function getAccount(email: string): Promise<Account | null> {
  const r = redis();
  return r ? r.hget<Account>(ACCOUNTS, normalEmail(email)) : null;
}

export async function saveAccount(a: Account) {
  await db().hset(ACCOUNTS, { [a.email]: a });
}

export async function deleteAccount(email: string) {
  await db().hdel(ACCOUNTS, email);
}

export async function listAccounts(): Promise<Account[]> {
  const all = await db().hgetall<Record<string, Account>>(ACCOUNTS);
  return Object.values(all ?? {}).sort((a, b) => a.name.localeCompare(b.name));
}

export async function legacyUserExists(username: string): Promise<boolean> {
  const r = redis();
  return r ? (await r.hexists(LEGACY_USERS, username)) === 1 : false;
}

export async function listLegacyUsers(): Promise<string[]> {
  return Object.keys((await db().hgetall<Record<string, string>>(LEGACY_USERS)) ?? {});
}

export async function createAccount(input: {
  email: string; name: string; password: string; role: Role; status: Account["status"];
}) {
  const email = normalEmail(input.email);
  const problem = passwordProblem(input.password);
  if (!validEmail(email)) throw new UserError("Enter a valid email address.");
  if (!input.name.trim()) throw new UserError("Enter a name.");
  if (problem) throw new UserError(problem);
  const account: Account = {
    email,
    name: input.name.trim().slice(0, 80),
    role: input.role,
    status: input.status,
    hash: await (await bcrypt()).hash(input.password, 12),
    version: 1,
    createdAt: new Date().toISOString(),
  };
  if (!(await db().hsetnx(ACCOUNTS, email, account))) throw new UserError("An account with this email already exists.");
  return account;
}

export async function setPassword(email: string, password: string) {
  const problem = passwordProblem(password);
  if (problem) throw new UserError(problem);
  const account = await getAccount(email);
  if (!account) throw new UserError("Account not found.");
  account.hash = await (await bcrypt()).hash(password, 12);
  account.version += 1;
  await saveAccount(account);
  return account;
}

/** Blocks removing, demoting or disabling the last active Super Admin */
export async function assertNotLastSuper(email: string) {
  const others = (await listAccounts()).filter((a) => a.role === "super" && a.status === "active" && a.email !== email);
  if (others.length === 0) throw new UserError("This is the last active Super Admin. Add another one first.");
}

// Compared against when no account matches, so response time does not reveal
// whether an email is registered.
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO7ZQ1xW3bR5Gx8Zk1r9bq0nH1w7m1a2K";

function safeEqual(a: string, b: string) {
  const h = (s: string) => createHash("sha256").update(s).digest("hex");
  return h(a) === h(b);
}

export type LoginResult = { sub: string; version: number } | { error: string };

/** Checks an email (or an original admin username) and password. */
export async function verifyLogin(login: string, password: string): Promise<LoginResult> {
  const wrong = { error: "Incorrect email or password." };
  const { ADMIN_DEFAULT_USER: envUser, ADMIN_DEFAULT_PASSWORD: envPassword } = process.env;
  if (envUser && envPassword && safeEqual(login.trim(), envUser) && safeEqual(password, envPassword)) {
    return { sub: `env:${envUser}`, version: 0 };
  }

  const b = await bcrypt();
  const account = login.includes("@") ? await getAccount(login) : null;
  if (account) {
    if (!(await b.compare(password, account.hash))) return wrong;
    if (account.status === "disabled") return { error: "This account is disabled. Contact a Super Admin." };
    await saveAccount({ ...account, lastLoginAt: new Date().toISOString() });
    return { sub: `acct:${account.email}`, version: account.version };
  }

  const r = redis();
  const legacyHash = r ? await r.hget<string>(LEGACY_USERS, login.trim()) : null;
  const ok = await b.compare(password, legacyHash ?? DUMMY_HASH);
  return legacyHash && ok ? { sub: `legacy:${login.trim()}`, version: 0 } : wrong;
}

// ── Access requests ───────────────────────────────────────────────────────────
// Asking for access creates no account. A Super Admin approves by sending an
// invitation, which also proves the person owns the email address.

const REQUESTS = "ada:access-requests";
export type AccessRequest = { email: string; name: string; at: string };

export async function requestAccess(emailInput: string, name: string) {
  const email = normalEmail(emailInput);
  if (!validEmail(email)) throw new UserError("Enter a valid email address.");
  if (!name.trim()) throw new UserError("Enter your name.");
  await db().hset(REQUESTS, { [email]: { email, name: name.trim().slice(0, 80), at: new Date().toISOString() } satisfies AccessRequest });
}

export async function listRequests(): Promise<AccessRequest[]> {
  return Object.values((await db().hgetall<Record<string, AccessRequest>>(REQUESTS)) ?? {});
}

export async function dropRequest(email: string) {
  await db().hdel(REQUESTS, normalEmail(email));
}

// ── One-time tokens (invitations and password resets) ─────────────────────────

export type TokenData = { type: "invite"; email: string; role: Role; by: string } | { type: "reset"; email: string; version: number };

const tokenKey = (token: string) => `ada:token:${createHash("sha256").update(token).digest("hex")}`;

export async function createToken(data: TokenData, seconds: number) {
  const token = randomBytes(32).toString("base64url");
  await db().set(tokenKey(token), data, { ex: seconds });
  return token;
}

export async function readToken(token: string, type: TokenData["type"]): Promise<TokenData | null> {
  if (!token || token.length > 100) return null;
  const data = await db().get<TokenData>(tokenKey(token));
  return data?.type === type ? data : null;
}

/** Reads and deletes in one step, so a link works once */
export async function consumeToken(token: string, type: TokenData["type"]): Promise<TokenData | null> {
  if (!(await readToken(token, type))) return null;
  return db().getdel<TokenData>(tokenKey(token));
}

// ── Rate limiting ─────────────────────────────────────────────────────────────

/** True while under `max` attempts per window. Without Redis there is nothing to protect. */
export async function underLimit(name: string, max: number, seconds: number): Promise<boolean> {
  const r = redis();
  if (!r) return true;
  const key = `ada:limit:${createHash("sha256").update(name).digest("hex").slice(0, 32)}`;
  const count = await r.incr(key);
  if (count === 1) await r.expire(key, seconds);
  return count <= max;
}

export async function clearLimit(name: string) {
  await redis()?.del(`ada:limit:${createHash("sha256").update(name).digest("hex").slice(0, 32)}`);
}
