import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";
import AppShell from "@/components/AppShell";
import { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, OG_SITE } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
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

// Approved SEO schema (ProfessionalService + WebSite). Rendered once, globally.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://adadesign.com.au/#organization",
      name: "ADA Design",
      alternateName: "Ada Design",
      legalName: "ADA Design Pty Ltd",
      description:
        "Architectural design studio delivering residential dwellings, medical facilities and industrial developments across New South Wales.",
      url: "https://adadesign.com.au/",
      logo: "https://adadesign.com.au/ada-logo.png",
      image: "https://adadesign.com.au/ada-logo.png",
      email: "info@adadesign.com.au",
      telephone: "+61431231255",
      vatID: "87 694 958 837",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sydney",
        addressRegion: "NSW",
        addressCountry: "AU",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "New South Wales",
      },
      knowsAbout: [
        "Architectural design",
        "Dual occupancy design",
        "Granny flat design",
        "Industrial and shed design",
        "Medical centre design",
        "DA and CDC approvals",
        "3D rendering",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://adadesign.com.au/#website",
      url: "https://adadesign.com.au/",
      name: "ADA Design",
      publisher: { "@id": "https://adadesign.com.au/#organization" },
      inLanguage: "en-AU",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${montserrat.variable} bg-off-white text-bark antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <AppShell pageLoader={<PageLoader />}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
