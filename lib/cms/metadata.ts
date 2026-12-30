import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, OG_SITE, absoluteUrl, pageOpenGraph, pageTwitter } from "@/lib/site";
import type { DocData, Seo } from "@/lib/cms/types";

/** Applies the dashboard's optional overrides to a page's normal metadata */
export function withSeo(base: Metadata, seo: Seo = {}): Metadata {
  const og = { ...(base.openGraph as Record<string, unknown>) };
  const tw = { ...(base.twitter as Record<string, unknown>) };
  if (seo.ogTitle) og.title = seo.ogTitle;
  if (seo.ogDescription) og.description = seo.ogDescription;
  if (seo.ogImage) {
    og.images = [{ url: absoluteImage(seo.ogImage) }];
    // Twitter uses the Open Graph image unless it has its own
    delete tw.images;
  }
  if (seo.twitterTitle) tw.title = seo.twitterTitle;
  if (seo.twitterDescription) tw.description = seo.twitterDescription;
  if (seo.twitterImage) tw.images = [absoluteImage(seo.twitterImage)];
  return {
    ...base,
    ...(seo.canonical && { alternates: { canonical: seo.canonical } }),
    openGraph: og,
    twitter: tw,
    ...((seo.noindex || seo.nofollow) && { robots: { index: !seo.noindex, follow: !seo.nofollow } }),
  };
}

export const absoluteImage = (src: string) => (src.startsWith("/") ? absoluteUrl(src) : src);

export function pageMetadata(path: string, page: DocData): Metadata {
  const title = page.seo?.title ?? `${page.title} | ADA Design`;
  const description = page.seo?.description;
  const base: Metadata = {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    // The homepage sets no image, so the generated app/opengraph-image is used.
    openGraph:
      path === "/"
        ? { ...OG_SITE, title, description, url: absoluteUrl("/"), type: "website" }
        : pageOpenGraph(path, title, description),
    twitter: {
      ...pageTwitter(title, description),
      ...(path.startsWith("/services/") && { images: [DEFAULT_OG_IMAGE.url] }),
    },
  };
  return withSeo(base, page.seo);
}
