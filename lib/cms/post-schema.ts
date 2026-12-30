import type { BlogPost } from "@/lib/blog";
import { SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * BlogPosting built only from the article's own data. The publisher is a
 * reference to the Organization already defined on the homepage, so that
 * schema is not repeated here.
 */
export function blogPostingSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.seo?.description ?? post.excerpt,
    image: post.image.src.startsWith("/") ? absoluteUrl(post.image.src) : post.image.src,
    datePublished: post.publishedAt,
    ...(post.updatedAt && { dateModified: post.updatedAt }),
    ...(post.author && { author: { "@type": "Person", name: post.author } }),
    articleSection: post.category,
    ...(post.tags?.length && { keywords: post.tags.join(", ") }),
    inLanguage: "en-AU",
    mainEntityOfPage: url,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
