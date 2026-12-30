import type { AdminDoc } from "@/lib/cms/service";
import { when } from "@/lib/cms/when";

/** What the lists need from a document, without sending its whole content to the browser */
export const toRow = (d: AdminDoc, detail?: string) => ({
  id: d.id, title: d.data.title || "Untitled", path: d.path ?? "", detail, status: d.status, hasDraft: d.hasDraft,
  updated: d.updatedAt ? when(d.updatedAt) : "Original version",
});
