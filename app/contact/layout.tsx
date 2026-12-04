import type { Metadata } from "next";
import { absoluteUrl, pageOpenGraph, pageTwitter } from "@/lib/site";

const title = "Contact ADA Design | Sydney Architectural Design Studio";
const description =
  "Tell us about your site and brief. Call ADA Design in Sydney on 0431 231 255 or send an enquiry. Open Monday to Friday, consultations by appointment.";

// The contact page is a client component and can't export metadata itself,
// so its canonical URL is declared here.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: pageOpenGraph("/contact", title, description),
  twitter: pageTwitter(title, description),
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
