import "server-only";
import { headers } from "next/headers";
import { clearLimit, underLimit, verifyLogin } from "@/lib/admin/accounts";
import { createSession } from "@/lib/admin/auth";
import { logActivity } from "@/lib/cms/store";

export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

/** Checks the login, limits repeated attempts and starts a session. Returns an error message or null. */
export async function signIn(login: string, password: string): Promise<string | null> {
  if (!login || !password || login.length > 200 || password.length > 200) return "Enter your email and password.";
  const name = login.trim().toLowerCase();
  const ip = await clientIp();
  const allowed = await Promise.all([underLimit(`login:${ip}:${name}`, 8, 900), underLimit(`login:${ip}`, 40, 900), underLimit(`login:${name}`, 60, 900)]);
  if (allowed.includes(false)) return "Too many attempts. Wait 15 minutes and try again.";

  const result = await verifyLogin(login, password);
  if ("error" in result) return result.error;
  await createSession(result.sub, result.version);
  await clearLimit(`login:${ip}:${name}`);
  await logActivity(result.sub.slice(result.sub.indexOf(":") + 1), "Signed in", "Dashboard");
  return null;
}
