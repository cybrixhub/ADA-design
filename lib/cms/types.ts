// Shared CMS types. Safe to import from client components.

export type Role = "super" | "admin" | "editor";
export const ROLE_LABEL: Record<Role, string> = { super: "Super Admin", admin: "Admin", editor: "Editor" };

export type SessionUser = { id: string; username: string; name: string; email: string; role: Role };

export type Data = Record<string, any>;
export type Section = Data & { id: string; type: string; hidden?: boolean };

/** Empty fields fall back to the page's normal metadata. */
export type Seo = {
  title?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
  excludeFromSitemap?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
};

/** One JSON-LD block. `json` is the exact source text. */
export type SchemaEntry = { id: string; json: string; scope?: "home" | "all" };

export type Collection = "page" | "post" | "project" | "set";

export type DocData = {
  title: string;
  slug?: string;
  sections?: Section[];
  seo?: Seo;
  schemas?: SchemaEntry[];
} & Data;

export type DocRecord = {
  rev: number;
  draft?: DocData | null;
  published?: DocData | null;
  /** Taken offline on purpose */
  unpublished?: boolean;
  scheduled?: { at: string; data: DocData; by: string } | null;
  createdAt?: string;
  updatedAt: string;
  updatedBy: string;
  publishedAt?: string;
  publishedBy?: string;
};

export type HistoryEntry = { at: string; by: string; action: string; data: DocData };
export type Activity = { at: string; by: string; action: string; target: string };

export type MediaItem = {
  id: string;
  url: string;
  name: string;
  title: string;
  alt: string;
  folder: string;
  width: number;
  height: number;
  size: number;
  type: string;
  uploadedAt: string;
  uploadedBy: string;
};

export type Issue = { level: "error" | "warning"; message: string };
