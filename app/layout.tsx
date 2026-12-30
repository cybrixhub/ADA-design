import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import AppShell from "@/components/AppShell";
import Footer from "@/components/Footer";
import PreviewBar from "@/components/cms/PreviewBar";
import type { NavLink } from "@/components/Navigation";
import { getServiceLinks, getSet, isPreview } from "@/lib/cms/content";
import { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, OG_SITE } from "@/lib/site";

// Self-hosted copies of the Google Fonts files (latin subset), so the build
// never depends on fetching fonts.googleapis.com.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

// Montserrat is a variable font: one file covers weights 300–700.
const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-variable.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/montserrat-variable-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    ...OG_SITE,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    type: "website",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

// Structured data is rendered by each page (components/cms/JsonLd.tsx).

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [navigation, footer, services, preview] = await Promise.all([
    getSet("navigation"), getSet("footer"), getServiceLinks(), isPreview(),
  ]);
  const links = (navigation.sections?.[0]?.items ?? []) as NavLink[];

  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${montserrat.variable} bg-off-white text-bark antialiased`}
      >
        <AppShell
          pageLoader={<PageLoader />}
          links={links}
          footer={<Footer s={footer.sections?.[0] ?? {}} services={services} />}
        >
          {children}
        </AppShell>
        {preview && <PreviewBar />}
      </body>
    </html>
  );
}
