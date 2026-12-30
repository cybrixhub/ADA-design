"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { deleteMediaAction, listMediaAction, updateMediaAction } from "@/app/dashboard/actions";
import { sendImage } from "@/components/dashboard/media-client";
import { card, Confirm, danger, input, Modal, Notice, primary, secondary } from "@/components/dashboard/ui";
import type { MediaItem } from "@/lib/cms/types";
import { when } from "@/lib/cms/when";

type Use = { label: string; live: boolean };
type Library = { items: MediaItem[]; builtIn: string[]; usage: Record<string, Use[]> };
export type Picked = { src: string; alt: string; width?: number; height?: number };

const kb = (n: number) => (n > 1_048_576 ? `${(n / 1_048_576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);
const describeUse = (u: Use) => `${u.label}${u.live ? ", live on the website" : ", in a draft"}`;

/** The library page, and with `onPick` the image chooser used in the editors */
export default function MediaLibrary({ canDelete = false, onPick }: { canDelete?: boolean; onPick?: (p: Picked) => void }) {
  const [lib, setLib] = useState<Library | null>(null);
  const [folder, setFolder] = useState("all");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [busy, setBusy] = useState("");
  const [open, setOpen] = useState<MediaItem | null>(null);
  const [limit, setLimit] = useState(48);
  const file = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const r = await listMediaAction();
    if (r.ok) setLib(r.data);
    else {
      setLib({ items: [], builtIn: [], usage: {} });
      setMessage({ kind: "error", text: r.error });
    }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const folders = useMemo(() => [...new Set((lib?.items ?? []).map((m) => m.folder))].sort(), [lib]);
  const q = query.trim().toLowerCase();
  const items = folder === "built-in" ? [] : (lib?.items ?? []).filter((m) => (folder === "all" || m.folder === folder) && (!q || `${m.name} ${m.title} ${m.alt}`.toLowerCase().includes(q)));
  const builtIn = folder === "all" || folder === "built-in" ? (lib?.builtIn ?? []).filter((u) => !q || u.toLowerCase().includes(q)) : [];
  const shown: { url: string; item: MediaItem | null }[] = [...items.map((item) => ({ url: item.url, item })), ...builtIn.map((url) => ({ url, item: null }))];

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    const errors: string[] = [];
    let last: MediaItem | undefined;
    for (const [i, f] of [...files].entries()) {
      setBusy(`Uploading ${i + 1} of ${files.length}…`);
      const r = await sendImage(f, { folder: folder === "all" || folder === "built-in" ? "General" : folder });
      if (r.error) errors.push(`${f.name}: ${r.error}`);
      else last = r.item;
    }
    const count = files.length;
    setBusy("");
    if (file.current) file.current.value = "";
    setMessage(errors.length ? { kind: "error", text: errors.join(" ") } : { kind: "success", text: count === 1 ? "Image uploaded." : `${count} images uploaded.` });
    if (last && count === 1 && onPick) return onPick({ src: last.url, alt: last.alt, width: last.width, height: last.height });
    await load();
    if (last && count === 1) setOpen(last);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <input ref={file} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" multiple className="sr-only" tabIndex={-1} aria-label="Upload images" onChange={(e) => upload(e.target.files)} />
        <button type="button" className={primary} disabled={!!busy} onClick={() => file.current?.click()}><Upload size={16} /> {busy || "Upload images"}</button>
        <select aria-label="Folder" value={folder} onChange={(e) => { setFolder(e.target.value); setLimit(48); }} className={`${input} !w-auto`}>
          <option value="all">All images</option>
          {folders.map((f) => <option key={f}>{f}</option>)}
          <option value="built-in">Original website images</option>
        </select>
        <input aria-label="Search images" placeholder="Search images" value={query} onChange={(e) => setQuery(e.target.value)} className={`${input} sm:!w-56`} />
      </div>
      {message && <Notice kind={message.kind}>{message.text}</Notice>}
      {!lib ? <p className="text-sm py-10">Loading images…</p> : shown.length === 0 ? (
        <p className="text-sm py-10">{q ? "No images match your search." : "No images here yet. Upload one to get started."}</p>
      ) : (
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {shown.slice(0, limit).map(({ url, item }) => {
            const uses = lib.usage[url] ?? [];
            const name = item?.title || item?.name || url.split("/").pop()!;
            return (
              <li key={url} className={`${card} overflow-hidden`}>
                <button
                  type="button"
                  className="block w-full text-left group"
                  disabled={!onPick && !item}
                  onClick={() => (onPick ? onPick({ src: url, alt: item?.alt ?? "", width: item?.width, height: item?.height }) : setOpen(item))}
                >
                  <span className="block relative aspect-[4/3] bg-linen"><Image src={url} alt={item?.alt || name} fill sizes="240px" className="object-contain" /></span>
                  <span className="block p-3">
                    <span className="block text-sm truncate group-enabled:group-hover:text-clay">{name}</span>
                    <span className="block text-xs text-bark/70 mt-0.5">{item ? `${item.width} × ${item.height}, ${kb(item.size)}` : "Original website image"}</span>
                    <span className="block text-xs text-bark/70">{uses.length ? `Used in ${uses.length} ${uses.length === 1 ? "place" : "places"}` : "Not used"}</span>
                    {item && !item.alt && <span className="block text-xs text-clay mt-0.5">No alt text</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {shown.length > limit && <button type="button" className={secondary} onClick={() => setLimit(limit + 48)}>Show more</button>}
      {open && (
        <Details
          key={open.id} item={open} uses={lib?.usage[open.url] ?? []} folders={folders} canDelete={canDelete}
          onClose={() => setOpen(null)}
          onDone={async (text) => { setOpen(null); setMessage({ kind: "success", text }); await load(); }}
        />
      )}
    </div>
  );
}

function Details({ item, uses, folders, canDelete, onClose, onDone }: {
  item: MediaItem; uses: Use[]; folders: string[]; canDelete: boolean; onClose: () => void; onDone: (text: string) => void;
}) {
  const [v, setV] = useState({ title: item.title, alt: item.alt, folder: item.folder });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ask, setAsk] = useState<null | "delete" | File>(null);
  const [usedBy, setUsedBy] = useState(uses.map(describeUse));
  const file = useRef<HTMLInputElement>(null);

  async function run(fn: () => Promise<string | null>, done: string) {
    setBusy(true);
    const problem = await fn();
    setBusy(false);
    if (problem === null) onDone(done);
    else { setAsk(null); setError(problem); }
  }

  async function remove() {
    setBusy(true);
    // The server checks usage again; force only what is listed here
    const r = await deleteMediaAction(item.id, usedBy.length > 0);
    setBusy(false);
    if (!r.ok) { setAsk(null); setError(r.error); }
    else if (r.data) setUsedBy(r.data.usedBy);
    else onDone("Image deleted.");
  }

  if (ask === "delete") {
    return (
      <Confirm title="Delete this image?" action={usedBy.length ? "Delete anyway" : "Delete image"} dangerous busy={busy} onClose={() => setAsk(null)} onConfirm={remove}>
        {usedBy.length > 0 && (
          <Notice kind="warning">
            This image is in use. Deleting it leaves a gap in:
            <ul className="list-disc pl-5 mt-2">{usedBy.map((u) => <li key={u}>{u}</li>)}</ul>
          </Notice>
        )}
        <p>{item.name} will be deleted permanently. This can&apos;t be undone.</p>
      </Confirm>
    );
  }
  if (ask) {
    return (
      <Confirm
        title="Replace this image?" action="Replace image" busy={busy} onClose={() => setAsk(null)}
        onConfirm={() => run(async () => (await sendImage(ask, { replace: item.id })).error ?? null, "Image replaced everywhere it is used.")}
      >
        <p>{ask.name} will take the place of {item.name}{uses.length ? ` in ${uses.length} ${uses.length === 1 ? "place" : "places"}` : ""}. Published pages change straight away.</p>
      </Confirm>
    );
  }
  return (
    <Modal title="Image details" onClose={onClose} wide>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="relative aspect-[4/3] bg-linen rounded overflow-hidden"><Image src={item.url} alt={item.alt || item.name} fill sizes="480px" className="object-contain" /></div>
          <p className="text-sm mt-3">{item.width} × {item.height}, {kb(item.size)}</p>
          <p className="text-sm text-bark/75">Uploaded by {item.uploadedBy}, {when(item.uploadedAt)}</p>
          <p className="text-sm mt-3">{uses.length ? "Used in:" : "Not used anywhere."}</p>
          <ul className="text-sm list-disc pl-5">{uses.map((u) => <li key={u.label}>{describeUse(u)}</li>)}</ul>
        </div>
        <div className="space-y-4">
          {error && <Notice kind="error">{error}</Notice>}
          <label className="block text-sm font-medium">Title<input className={`${input} mt-1.5 font-normal`} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} /></label>
          <div>
            <label className="block text-sm font-medium">Alt text<textarea rows={3} className={`${input} mt-1.5 font-normal`} value={v.alt} onChange={(e) => setV({ ...v, alt: e.target.value })} /></label>
            <p className="text-sm text-bark/75 mt-1.5">Describe what the photo shows. It is filled in when you choose this image for a page.</p>
          </div>
          <label className="block text-sm font-medium">Folder<input list="folders" className={`${input} mt-1.5 font-normal`} value={v.folder} onChange={(e) => setV({ ...v, folder: e.target.value })} /></label>
          <datalist id="folders">{folders.map((f) => <option key={f} value={f} />)}</datalist>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" className={primary} disabled={busy} onClick={() => run(async () => { const r = await updateMediaAction(item.id, v); return r.ok ? null : r.error; }, "Image details saved.")}>Save details</button>
            {canDelete && (
              <>
                <input ref={file} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label="Replacement image" onChange={(e) => e.target.files?.[0] && setAsk(e.target.files[0])} />
                <button type="button" className={secondary} disabled={busy} onClick={() => file.current?.click()}>Replace</button>
                <button type="button" className={danger} disabled={busy} onClick={() => setAsk("delete")}>Delete</button>
              </>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
