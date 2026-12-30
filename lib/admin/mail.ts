import "server-only";
import { headers } from "next/headers";
import { Resend } from "resend";
import { SITE_URL } from "@/lib/site";

/** Base URL for emailed links. Never taken from the request in production. */
export async function linkBase(): Promise<string> {
  if (process.env.DASHBOARD_URL) return process.env.DASHBOARD_URL.replace(/\/$/, "");
  if (process.env.NODE_ENV === "production") return SITE_URL;
  return `http://${(await headers()).get("host")}`;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/**
 * Sends a short message with one link. Returns false when email is not set up
 * or the provider refuses it. MAIL_FROM must use a domain verified in Resend;
 * the default sender only reaches the Resend account owner.
 */
export async function sendLink(to: string, subject: string, text: string, label: string, url: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.MAIL_FROM ?? "ADA Design <onboarding@resend.dev>",
      to,
      subject,
      text: `${text}\n\n${label}: ${url}`,
      html: `<p>${esc(text)}</p><p><a href="${esc(url)}">${esc(label)}</a></p>`,
    });
    if (error) console.error("Email not sent:", error.message);
    return !error;
  } catch (e) {
    console.error("Email not sent:", e);
    return false;
  }
}
