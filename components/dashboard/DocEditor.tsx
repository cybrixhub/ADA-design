"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Eye, EyeOff } from "lucide-react";
import { changeSlugAction, deleteDocAction, discardDraftAction, publishAction, restoreVersionAction, saveDraftAction, unpublishAction, type Result } from "@/app/dashboard/actions";
import FieldEditor, { ImageField, Moves, PickList, type Options } from "@/components/dashboard/FieldEditor";
import { SchemaTab, SeoTab } from "@/components/dashboard/SeoTabs";
import { card, Confirm, danger, input, Notice, primary, secondary, StatusBadge } from "@/components/dashboard/ui";
import { checkDoc } from "@/lib/cms/docs";
import { emptyFrom, PAGE_BLOCKS, POST_BLOCKS, POST_FIELDS, PROJECT_FIELDS, SECTIONS } from "@/lib/cms/fields";
import type { AdminDoc } from "@/lib/cms/service";
import type { DocData, HistoryEntry, Issue, Role, SchemaEntry, Section } from "@/lib/cms/types";
import { when } from "@/lib/cms/when";

type Tab = "content" | "seo" | "schema" | "history";
type Ask = null | "publish" | "schedule" | "unpublish" | "discard" | "delete" | "url" | HistoryEntry;

const BACK = { page: ["/dashboard/pages", "Pages"], post: ["/dashboard/posts", "Blog"], project: ["/dashboard/projects", "Projects"], set: ["/dashboard", "Overview"] } as const;

export default function DocEditor({ doc: loaded, role, options, globals, autoSchema, history, startTab }: {
  doc: AdminDoc; role: Role; options: Options; globals: SchemaEntry[]; autoSchema: string | null; history: HistoryEntry[]; startTab: Tab;
}) {
  const router = useRouter();
  // What the last action changed; a refresh can arrive late with older values
  const [changed, setChanged] = useState<Partial<AdminDoc>>({});
  const doc = { ...loaded, ...changed };
  const [data, setData] = useState<DocData>(doc.data);
  const [saved, setSaved] = useState(() => JSON.stringify(doc.data));
  const [rev, setRev] = useState(doc.rev);
  const [tab, setTab] = useState<Tab>(startTab);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [ask, setAsk] = useState<Ask>(null);
  const [guarded, setGuarded] = useState<string[] | null>(null);
  const [extra, setExtra] = useState("");
  const [openSection, setOpenSection] = useState<string | null>(null);

  const c = doc.collection;
  const admin = role !== "editor";
  const canPublish = c === "set" && doc.id === "schemas" ? role === "super" : admin;
  const isService = c === "page" && doc.id.startsWith("/services/");
  const dirty = JSON.stringify(data) !== saved;
  const issues = useMemo(() => checkDoc(c, doc.id, data, globals), [c, doc.id, data, globals]);
  const errors = issues.filter((i) => i.level === "error");
  const onlySchemas = c === "set" && doc.id === "schemas";
  const tabs: [Tab, string][] = onlySchemas
    ? [["schema", "Schemas"], ["history", "History"]]
    : c === "set" ? [["content", "Content"], ["history", "History"]] : [["content", "Content"], ["seo", "SEO"], ["schema", "Schema"], ["history", "History"]];
  const [back, backLabel] = isService ? ["/dashboard/services", "Services"] : BACK[c];

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    const links = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (a && a.target !== "_blank" && !window.confirm("You have unsaved changes. Leave without saving?")) { e.preventDefault(); e.stopPropagation(); }
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", links, true);
    return () => { window.removeEventListener("beforeunload", warn); document.removeEventListener("click", links, true); };
  }, [dirty]);

  const set = (patch: Partial<DocData>) => setData((d) => ({ ...d, ...patch }));

  async function call<T>(fn: () => Promise<Result<T>>): Promise<T | undefined> {
    setBusy(true);
    setMessage(null);
    let r: Result<T>;
    try {
      r = await fn();
    } catch {
      r = { ok: false, error: "The server could not be reached. Your changes are still here; try again." };
    }
    setBusy(false);
    if (r.ok) return r.data;
    setAsk(null);
    setMessage({ kind: "error", text: r.error });
    return undefined;
  }

  async function save(): Promise<boolean> {
    const next = await call(() => saveDraftAction(c, doc.id, rev, data));
    if (next === undefined) return false;
    setRev(next);
    setSaved(JSON.stringify(data));
    setChanged({ ...changed, hasDraft: true, updatedAt: new Date().toISOString(), updatedBy: "you" });
    setMessage({ kind: "success", text: canPublish ? "Draft saved. The website has not changed yet." : "Draft saved. An Admin can now review and publish it." });
    router.refresh();
    return true;
  }

  async function preview() {
    const path = c === "set" ? "/" : doc.path!;
    // Opened first so the browser does not block it
    const tabWindow = window.open("about:blank", "_blank");
    if (dirty && !(await save())) return tabWindow?.close();
    const url = `/api/dashboard/preview?path=${encodeURIComponent(path)}`;
    if (tabWindow) tabWindow.location.href = url;
    else setMessage({ kind: "error", text: "Your browser blocked the preview window. Allow pop-ups for this site." });
  }

  async function publish(at?: string) {
    const r = await call(() => publishAction(c, doc.id, rev, data, guarded !== null, at));
    if (!r) return;
    if ("confirm" in r) return setGuarded(r.confirm);
    setAsk(null);
    setGuarded(null);
    if ("issues" in r) {
      return setMessage({ kind: "error", text: `Not published. ${r.issues.filter((i) => i.level === "error").map((i) => i.message).join(" ")}` });
    }
    setRev(r.rev);
    setSaved(JSON.stringify(data));
    setChanged({ hasDraft: false, updatedAt: new Date().toISOString(), updatedBy: "you", ...(at ? { status: "scheduled", scheduledAt: at } : { status: "published", scheduledAt: null, live: data }) });
    setMessage({ kind: "success", text: at ? `Scheduled for ${when(at)}. It appears within about 10 minutes of that time.` : "Published. The website is updated." });
    router.refresh();
  }

  /** Actions after which the editor is reloaded or left */
  async function finish(fn: () => Promise<Result<unknown>>, to?: (data: unknown) => string) {
    setBusy(true);
    const r = await fn();
    setBusy(false);
    setAsk(null);
    if (!r.ok) return setMessage({ kind: "error", text: r.error });
    setSaved(JSON.stringify(data));
    if (to) router.push(to(r.data));
    else window.location.reload();
  }

  const section = (s: Section, i: number, all: Section[], fixed: boolean) => {
    const def = SECTIONS[s.type];
    const isOpen = fixed || openSection === s.id;
    const update = (patch: Partial<Section>) => set({ sections: all.map((x) => (x.id === s.id ? ({ ...x, ...patch } as Section) : x)) });
    const summary = String(s.heading ?? s.text ?? s.title ?? s.quote ?? s.items?.[0] ?? s.image?.alt ?? "").replace(/[*\n]/g, " ").slice(0, 90);
    const fields = (
      <div className="space-y-6">
        {s.type === "testimonials"
          ? <p className="text-sm">Shows the shared reviews. <Link href="/dashboard/edit?c=set&id=testimonials" className="underline underline-offset-4">Edit testimonials</Link></p>
          : def.fields.map((f) => <FieldEditor key={f.key} field={f} value={s[f.key]} options={options} onChange={(v) => update({ [f.key]: v })} />)}
      </div>
    );
    if (fixed) return <div key={s.id} className={`${card} p-5 md:p-6`}>{fields}</div>;
    return (
      <section key={s.id} className={card} aria-label={def.label}>
        <div className="flex items-center gap-1 pr-2">
          <button type="button" aria-expanded={isOpen} onClick={() => setOpenSection(isOpen ? null : s.id)} className="flex-1 min-w-0 flex items-center gap-3 text-left p-4">
            <ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
            <span className={`min-w-0 ${s.hidden ? "opacity-60" : ""}`}>
              <span className="block text-[0.95rem] font-medium">{def.label}{s.hidden && " (hidden)"}</span>
              {!isOpen && summary && <span className="block text-sm text-bark/70 truncate">{summary}</span>}
            </span>
          </button>
          <button type="button" className="p-2 rounded text-bark/70 hover:bg-linen" aria-label={s.hidden ? `Show ${def.label}` : `Hide ${def.label}`} onClick={() => update({ hidden: s.hidden ? undefined : true })}>
            {s.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
          <Moves list={all} i={i} name={def.label} onChange={(v) => (v.length < all.length && !window.confirm(`Remove the "${def.label}" section?`) ? undefined : set({ sections: v }))} />
        </div>
        {isOpen && <div className="border-t border-linen p-5">{fields}</div>}
      </section>
    );
  };

  const sections = data.sections ?? [];
  const blocks = c === "post" ? POST_BLOCKS : PAGE_BLOCKS;

  return (
    <div className="max-w-5xl">
      <Link href={back} className="text-sm underline underline-offset-4 hover:text-clay">{backLabel}</Link>
      <div className="flex flex-wrap items-start justify-between gap-4 mt-3 mb-5">
        <div className="min-w-0">
          <h1 className="font-serif text-2xl break-words">{data.title || "Untitled"}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-sm">
            <StatusBadge status={doc.status} hasDraft={doc.hasDraft} />
            {doc.path && (doc.live
              ? <a href={doc.path} target="_blank" className="inline-flex items-center gap-1.5 underline underline-offset-4 break-all">{doc.path} <ExternalLink size={13} /></a>
              : <span className="break-all">{doc.path}</span>)}
            {doc.path && !doc.builtIn && admin && <button type="button" className="underline underline-offset-4" onClick={() => { setExtra(doc.id.replace(/^\//, "")); setAsk("url"); }}>Change URL</button>}
          </div>
        </div>
      </div>

      <div className="sticky top-16 lg:top-0 z-30 -mx-4 px-4 md:-mx-8 md:px-8 py-3 bg-cream border-b border-linen flex flex-wrap items-center gap-2 mb-6">
        <button type="button" className={secondary} disabled={busy || !dirty} onClick={save}>{busy ? "Working…" : "Save draft"}</button>
        <button type="button" className={secondary} disabled={busy} onClick={preview}>Preview</button>
        {canPublish && <button type="button" className={primary} disabled={busy || (!dirty && !doc.hasDraft && doc.status === "published")} onClick={() => { setGuarded(null); setAsk("publish"); }}>Publish</button>}
        {canPublish && c === "post" && <button type="button" className={secondary} disabled={busy} onClick={() => { setGuarded(null); setExtra(""); setAsk("schedule"); }}>Schedule</button>}
        <span className="text-sm text-bark/75 ml-1">{dirty ? "Unsaved changes" : doc.updatedAt ? `Saved ${when(doc.updatedAt)} by ${doc.updatedBy}` : "Original website version"}</span>
      </div>

      <div className="space-y-5 mb-6 empty:hidden">
        {message && <Notice kind={message.kind}>{message.text}</Notice>}
        {doc.scheduledAt && <Notice kind="warning">Scheduled for {when(doc.scheduledAt)} (Sydney time). Publish or unpublish to cancel the schedule.</Notice>}
        {issues.length > 0 && <Issues issues={issues} />}
      </div>

      <div role="tablist" className="flex gap-1 border-b border-sand/50 mb-6">
        {tabs.map(([key, name]) => (
          <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className={`px-3 sm:px-4 py-2.5 text-[0.95rem] border-b-2 -mb-px whitespace-nowrap ${tab === key ? "border-clay font-medium" : "border-transparent text-bark/75 hover:text-bark"}`}>{name}</button>
        ))}
      </div>

      {tab === "content" && c === "set" && sections.map((s, i) => section(s, i, sections, true))}

      {tab === "content" && c !== "set" && (
        <div className="space-y-8">
          <div className={`${card} p-5 md:p-6 space-y-6`}>
            <div>
              <label htmlFor="doc-title" className="block text-sm font-medium mb-1.5">{c === "page" ? "Page name" : "Title"}</label>
              <input id="doc-title" className={input} value={data.title} onChange={(e) => set({ title: e.target.value })} />
              {c === "page" && <p className="text-sm text-bark/70 mt-1.5">Used in the dashboard. Headings on the page are in the sections below.</p>}
            </div>
            {c === "post" && POST_FIELDS.map((f) => <FieldEditor key={f.key} field={f} value={data[f.key]} options={options} onChange={(v) => set({ [f.key]: v })} />)}
            {c === "project" && PROJECT_FIELDS.map((f) => <FieldEditor key={f.key} field={f} value={data[f.key]} options={options} onChange={(v) => set({ [f.key]: v })} />)}
            {c === "post" && (
              <>
                <div className="grid sm:grid-cols-2 gap-6">
                  <label className="block text-sm font-medium">Publish date<input type="date" className={`${input} mt-1.5 font-normal`} value={data.date ?? ""} onChange={(e) => set({ date: e.target.value })} /></label>
                  <label className="block text-sm font-medium">Updated date (optional)<input type="date" className={`${input} mt-1.5 font-normal`} value={data.revised ?? ""} onChange={(e) => set({ revised: e.target.value })} /></label>
                </div>
                <label className="flex items-center gap-3 text-sm"><input type="checkbox" className="w-4 h-4 accent-clay" checked={data.featured === true} onChange={(e) => set({ featured: e.target.checked })} /> Show as the featured article</label>
                <div>
                  <p className="text-sm font-medium mb-1.5">Related articles</p>
                  <PickList name="article" value={data.related ?? []} options={options.posts.filter((o) => o.value !== doc.id)} onChange={(v) => set({ related: v })} />
                  <p className="text-sm text-bark/70 mt-1.5">Up to three are shown. Empty places are filled automatically.</p>
                </div>
              </>
            )}
            {c === "project" && (
              <div>
                <label htmlFor="position" className="block text-sm font-medium mb-1.5">Map position (optional)</label>
                <input id="position" className={input} placeholder="-33.7697, 150.8672" value={data.position ?? ""} onChange={(e) => set({ position: e.target.value })} />
                <p className="text-sm text-bark/70 mt-1.5">Latitude and longitude for the homepage map pin.</p>
              </div>
            )}
          </div>

          {c === "project" ? (
            <div>
              <h2 className="font-serif text-lg mb-4">Images</h2>
              <div className="space-y-3">
                {((data.gallery ?? []) as { src: string; alt: string }[]).map((g, i, all) => (
                  <div key={i} className={`${card} p-4 flex items-start gap-3`}>
                    <ImageField label={`Project image ${i + 1}`} value={g} onChange={(v) => set({ gallery: all.map((x, j) => (j === i ? v : x)) })} />
                    <Moves list={all} i={i} name={`image ${i + 1}`} onChange={(v) => set({ gallery: v })} />
                  </div>
                ))}
                <button type="button" className={secondary} onClick={() => set({ gallery: [...(data.gallery ?? []), { src: "", alt: "" }] })}>Add image</button>
                <p className="text-sm text-bark/70">The first image is the cover. Without alt text, the project title is used.</p>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="font-serif text-lg mb-4">{c === "post" ? "Article" : "Sections"}</h2>
              <div className="space-y-3">{sections.map((s, i) => section(s, i, sections, false))}</div>
              <select
                aria-label="Add section" value="" className={`${input} mt-4 sm:!w-72`}
                onChange={(e) => {
                  const type = e.target.value;
                  if (!type) return;
                  const id = `${type}-${Date.now().toString(36)}`;
                  set({ sections: [...sections, { ...emptyFrom(SECTIONS[type].fields), id, type }] });
                  setOpenSection(id);
                }}
              >
                <option value="">{c === "post" ? "Add to the article…" : "Add section…"}</option>
                {blocks.map((b) => <option key={b} value={b}>{SECTIONS[b].label}</option>)}
              </select>
            </div>
          )}
        </div>
      )}

      {tab === "seo" && doc.path && <SeoTab data={data} path={doc.path} collection={c} admin={admin} onChange={set} />}
      {tab === "schema" && <SchemaTab data={data} path={doc.path} collection={c} admin={canPublish} globals={globals} auto={autoSchema} onChange={set} />}

      {tab === "history" && (
        history.length === 0 ? <p className="text-sm">No published versions yet. Each time this is published, a copy is kept here.</p> : (
          <ul className={`${card} divide-y divide-linen`}>
            {history.map((h) => (
              <li key={h.at + h.action} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <span className="text-sm"><span className="font-medium">{h.action}</span> by {h.by}<span className="block text-bark/70">{when(h.at)}</span></span>
                <button type="button" className={secondary} onClick={() => setAsk(h)}>Restore as draft</button>
              </li>
            ))}
          </ul>
        )
      )}

      {tab !== "history" && (canPublish || doc.hasDraft) && (
        <div className="flex flex-wrap gap-3 mt-10 pt-6 border-t border-sand/40 empty:hidden">
          {doc.hasDraft && doc.live && <button type="button" className={secondary} disabled={busy} onClick={() => setAsk("discard")}>Discard draft</button>}
          {canPublish && c !== "set" && (doc.live || doc.status === "scheduled") && !["/", "/projects", "/contact"].includes(doc.id) && <button type="button" className={danger} disabled={busy} onClick={() => setAsk("unpublish")}>Unpublish</button>}
          {canPublish && !doc.builtIn && !doc.live && <button type="button" className={danger} disabled={busy} onClick={() => setAsk("delete")}>Delete</button>}
        </div>
      )}

      {(ask === "publish" || ask === "schedule") && (
        <Confirm
          title={ask === "publish" ? "Publish to the website?" : "Schedule this article"} busy={busy}
          action={guarded ? "Yes, publish these SEO changes" : ask === "publish" ? "Publish" : "Schedule"}
          onClose={() => setAsk(null)}
          onConfirm={() => {
            if (ask === "schedule" && (!extra || Number.isNaN(Date.parse(extra)))) return;
            void publish(ask === "schedule" ? new Date(extra).toISOString() : undefined);
          }}
        >
          {errors.length > 0 && <Notice kind="error">Fix these first: {errors.map((e) => e.message).join(" ")}</Notice>}
          {guarded && <Notice kind="warning">This changes how search engines see the page:<ul className="list-disc pl-5 mt-2">{guarded.map((g) => <li key={g}>{g}</li>)}</ul></Notice>}
          {ask === "publish" ? <p>{doc.live ? "Visitors will see the new version straight away. The current version stays in History." : `This will be visible at ${doc.path}.`}</p> : (
            <label className="block text-sm font-medium">Date and time on your device<input type="datetime-local" className={`${input} mt-1.5 font-normal`} value={extra} onChange={(e) => setExtra(e.target.value)} /></label>
          )}
        </Confirm>
      )}
      {ask === "unpublish" && (
        <Confirm title="Unpublish?" action="Unpublish" dangerous busy={busy} onClose={() => setAsk(null)} onConfirm={() => finish(() => unpublishAction(c, doc.id, rev))}>
          <p>{doc.path} will show “page not found” and leave the sitemap. The content stays here as a draft.</p>
          <p>Links to it in menus and on other pages are not removed.</p>
        </Confirm>
      )}
      {ask === "discard" && (
        <Confirm title="Discard the draft?" action="Discard draft" dangerous busy={busy} onClose={() => setAsk(null)} onConfirm={() => finish(() => discardDraftAction(c, doc.id, rev))}>
          <p>The editor goes back to the published version. A copy of the draft is kept in History.</p>
        </Confirm>
      )}
      {ask === "delete" && (
        <Confirm title="Delete permanently?" action="Delete" dangerous busy={busy} onClose={() => setAsk(null)} onConfirm={() => finish(() => deleteDocAction(c, doc.id), () => back)}>
          <p>“{data.title}” and its history will be deleted. This can&apos;t be undone.</p>
        </Confirm>
      )}
      {ask === "url" && (
        <Confirm title="Change URL" action="Change URL" busy={busy} onClose={() => setAsk(null)} onConfirm={() => finish(() => changeSlugAction(c, doc.id, rev, extra), (id) => `/dashboard/edit?c=${c}&id=${encodeURIComponent(String(id))}`)}>
          {dirty && <Notice kind="warning">Save your draft first. Unsaved changes are lost when the URL changes.</Notice>}
          <label className="block text-sm font-medium">New URL ending<input className={`${input} mt-1.5 font-normal`} value={extra} onChange={(e) => setExtra(e.target.value)} /></label>
          <p>{doc.live ? "The old URL will redirect to the new one permanently." : "Nothing is published yet, so no redirect is needed."}</p>
        </Confirm>
      )}
      {ask && typeof ask === "object" && (
        <Confirm title="Restore this version?" action="Restore as draft" busy={busy} onClose={() => setAsk(null)} onConfirm={() => finish(() => restoreVersionAction(c, doc.id, rev, ask.at, ask.action))}>
          <p>The version from {when(ask.at)} becomes your draft{doc.hasDraft || dirty ? " and replaces the current draft" : ""}. The website does not change until you publish.</p>
        </Confirm>
      )}
    </div>
  );
}

function Issues({ issues }: { issues: Issue[] }) {
  const errors = issues.filter((i) => i.level === "error");
  const warnings = issues.filter((i) => i.level === "warning");
  return (
    <details className={`${card} text-sm`} open={errors.length > 0}>
      <summary className="cursor-pointer px-4 py-3 font-medium">
        {[errors.length && `${errors.length} to fix before publishing`, warnings.length && `${warnings.length} ${warnings.length === 1 ? "suggestion" : "suggestions"}`].filter(Boolean).join(", ")}
      </summary>
      <ul className="px-4 pb-4 space-y-1.5 list-disc ml-5">
        {errors.map((i) => <li key={i.message} className="text-red-800">{i.message}</li>)}
        {warnings.map((i) => <li key={i.message}>{i.message}</li>)}
      </ul>
    </details>
  );
}
