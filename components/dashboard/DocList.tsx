"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { createDocAction, moveProjectAction } from "@/app/dashboard/actions";
import { card, iconButton, input, Modal, Notice, primary, StatusBadge } from "@/components/dashboard/ui";
import { slugify } from "@/lib/cms/docs";
import type { Collection } from "@/lib/cms/types";

export type Row = { id: string; title: string; path: string; detail?: string; status: string; hasDraft: boolean; updated: string };

const PREFIX: Record<string, string> = { page: "/", post: "/blog/", project: "/projects/" };

export default function DocList({ rows, collection, create, sortable, empty }: {
  rows: Row[]; collection: Collection; create?: string; sortable?: boolean; empty: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const q = query.trim().toLowerCase();
  const shown = rows.filter((r) => (!q || `${r.title} ${r.path} ${r.detail ?? ""}`.toLowerCase().includes(q)) && (!status || r.status === status || (status === "draft" && r.hasDraft)));
  const url = slug ?? slugify(title);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await createDocAction(collection, title, url);
    setBusy(false);
    if (r.ok) router.push(`/dashboard/edit?c=${collection}&id=${encodeURIComponent(r.data)}`);
    else setError(r.error);
  }

  async function reorder(id: string, direction: "up" | "down") {
    setBusy(true);
    const r = await moveProjectAction(id, direction);
    setBusy(false);
    setError(r.ok ? "" : r.error);
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <input aria-label="Search" placeholder="Search" className={`${input} sm:!w-64`} value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Status" className={`${input} !w-auto`} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Any status</option>
          <option value="published">Published</option>
          <option value="draft">With a draft</option>
          {collection === "post" && <option value="scheduled">Scheduled</option>}
          <option value="unpublished">Unpublished</option>
        </select>
        {create && <button type="button" className={`${primary} sm:ml-auto`} onClick={() => { setError(""); setOpen(true); }}>{create}</button>}
      </div>
      {error && !open && <Notice kind="error">{error}</Notice>}
      {shown.length === 0 ? <p className={`${card} p-8 text-sm`}>{rows.length === 0 ? empty : "Nothing matches your search."}</p> : (
        <ul className={`${card} divide-y divide-linen`}>
          {shown.map((r) => (
            <li key={r.id} className="flex items-center gap-2 pr-3 hover:bg-cream/50">
              <Link href={`/dashboard/edit?c=${collection}&id=${encodeURIComponent(r.id)}`} className="flex-1 min-w-0 grid gap-x-6 gap-y-1.5 px-4 py-3.5 md:grid-cols-[minmax(0,1fr)_13rem_9rem] md:items-center">
                <span className="min-w-0">
                  <span className="block font-medium text-[0.95rem] truncate">{r.title}</span>
                  <span className="block text-sm text-bark/70 truncate">{r.detail ? `${r.detail}, ` : ""}{r.path}</span>
                </span>
                <StatusBadge status={r.status} hasDraft={r.hasDraft} />
                <span className="text-sm text-bark/70">{r.updated}</span>
              </Link>
              {sortable && r.status === "published" && !q && !status && (
                <span className="flex shrink-0">
                  <button type="button" className={iconButton} disabled={busy} aria-label={`Move ${r.title} up on the website`} onClick={() => reorder(r.id, "up")}><ArrowUp size={16} /></button>
                  <button type="button" className={iconButton} disabled={busy} aria-label={`Move ${r.title} down on the website`} onClick={() => reorder(r.id, "down")}><ArrowDown size={16} /></button>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      {open && create && (
        <Modal title={create} onClose={() => setOpen(false)}>
          <form onSubmit={add} className="space-y-5">
            {error && <Notice kind="error">{error}</Notice>}
            <label className="block text-sm font-medium">Title<input required autoFocus className={`${input} mt-1.5 font-normal`} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
            <label className="block text-sm font-medium">URL<input required className={`${input} mt-1.5 font-normal`} value={url} onChange={(e) => setSlug(e.target.value)} /></label>
            <p className="text-sm text-bark/75 break-all">adadesign.com.au{PREFIX[collection]}{slugify(url)}</p>
            <button className={primary} disabled={busy}>{busy ? "Creating…" : "Create draft"}</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
