import type { SchemaEntry, Seo } from "@/lib/cms/types";

// Article types and helpers. Articles are written in the dashboard and read
// through lib/cms/content.ts.

export type BlogText = (string | { text: string; href: string } | { text: string; bold: true })[];

export type BlogBlock =
  | { type: "paragraph"; text: BlogText }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: BlogText[]; ordered?: boolean }
  | { type: "quote"; text: string; cite?: string }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "faqs"; heading: string; items: { question: string; answer: string }[] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Shown on cards and under the article title; also the default meta description */
  excerpt: string;
  category: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** YYYY-MM-DD, only if the article was revised after publishing */
  updatedAt?: string;
  /** Real author name. Left out of the page and schema when not set. */
  author?: string;
  tags?: string[];
  /** Slugs chosen by the editor; filled up automatically */
  related?: string[];
  /** False when the BlogPosting schema is written by hand */
  autoSchema?: boolean;
  /** Title defaults to "<title> | ADA Design", description to the excerpt */
  seo?: Seo;
  schemas?: SchemaEntry[];
  image: { src: string; alt: string };
  /** Pins the article to the featured area; otherwise the newest one is used */
  featured?: boolean;
  content: BlogBlock[];
};

/** Up to `limit` other articles: chosen ones, then same category, then the newest */
export function getRelatedPosts(post: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
  const others = all.filter((p) => p.slug !== post.slug);
  const chosen = (post.related ?? []).flatMap((slug) => others.filter((p) => p.slug === slug));
  return [...new Set([...chosen, ...others.filter((p) => p.category === post.category), ...others])].slice(0, limit);
}

/** "2027-01-05" → "5 January 2027" */
export function formatBlogDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
