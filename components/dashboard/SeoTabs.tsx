"use client";

import { useState } from "react";
import { ImageField } from "@/components/dashboard/FieldEditor";
import { card, danger, input, Notice, secondary } from "@/components/dashboard/ui";
import { checkSchemas, parseSchema, SCHEMA_TYPES, schemaLabel, schemaTemplate, syncFaqs } from "@/lib/cms/schema";
import type { Collection, DocData, SchemaEntry, Seo } from "@/lib/cms/types";
import { SITE_URL } from "@/lib/site";

type Change = (patch: Partial<DocData>) => void;

export function SeoTab({ data, path, collection, admin, onChange }: { data: DocData; path: string; collection: Collection; admin: boolean; onChange: Change }) {
  const seo = data.seo ?? {};
  const set = (patch: Partial<Seo>) => onChange({ seo: { ...seo, ...patch } });
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const autoTitle = collection === "project" ? `${data.title} — ADA Design` : `${data.title} | ADA Design`;
  const autoText = String((collection === "post" ? data.excerpt : collection === "project" ? data.description : "") ?? "").split("BRIEFING")[0].replace(/\s+/g, " ").trim();
  const title = seo.title || autoTitle;
  const description = seo.description || autoText;

  const field = (key: keyof Seo, label: string, placeholder: string, max?: number, long?: boolean) => {
    const value = String(seo[key] ?? "");
    const props = { id: `seo-${key}`, className: input, value, placeholder, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set({ [key]: e.target.value }) };
    return (
      <div>
        <label htmlFor={props.id} className="flex justify-between gap-4 text-sm font-medium mb-1.5">
          {label}
          {max && <span className={`font-normal ${value.length > max ? "text-red-800" : "text-bark/70"}`}>{value.length} of {max}</span>}
        </label>
        {long ? <textarea rows={3} {...props} /> : <input {...props} />}
      </div>
    );
  };
  const toggle = (key: "noindex" | "nofollow" | "excludeFromSitemap", label: string, hint: string) => (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" className="w-4 h-4 mt-0.5 accent-clay" disabled={!admin} checked={!seo[key]} onChange={(e) => set({ [key]: e.target.checked ? undefined : true })} />
      <span><span className="font-medium">{label}</span><span className="block text-bark/70">{hint}</span></span>
    </label>
  );

  return (
    <div className="space-y-6">
      <div className={`${card} p-5 md:p-6 space-y-6`}>
        <div>
          <p className="text-sm font-medium mb-2">Search result preview</p>
          <div className="border border-linen rounded p-4 max-w-xl">
            <p className="text-sm text-bark/75 truncate">{(seo.canonical || url).replace("https://", "")}</p>
            <p className="text-lg leading-snug text-[#1a0dab] my-0.5">{title.length > 62 ? `${title.slice(0, 60)}…` : title}</p>
            <p className="text-sm leading-relaxed">{description ? (description.length > 160 ? `${description.slice(0, 158)}…` : description) : "No description. Search engines will pick text from the page."}</p>
          </div>
        </div>
        {field("title", "Meta title", autoTitle, 60)}
        {field("description", "Meta description", autoText.slice(0, 160) || "One or two sentences about this page", 160, true)}
      </div>

      <div className={`${card} p-5 md:p-6 space-y-6`}>
        <h2 className="font-serif text-lg">Search engine settings</h2>
        {!admin && <Notice kind="warning">Only Admins can change these settings.</Notice>}
        <fieldset disabled={!admin} className="space-y-6">
          {field("canonical", "Canonical URL", url)}
          <p className="text-sm text-bark/70 !mt-1.5">Leave empty to use this page&apos;s own address, which is right in nearly every case.</p>
          {toggle("noindex", "Show in search engines", "Turn off to add noindex. The page also leaves the sitemap.")}
          {toggle("nofollow", "Follow links on this page", "Turn off to add nofollow.")}
          {toggle("excludeFromSitemap", "Include in sitemap.xml", "Helps search engines find this page.")}
        </fieldset>
      </div>

      <div className={`${card} p-5 md:p-6 space-y-6`}>
        <h2 className="font-serif text-lg">Social sharing</h2>
        <p className="text-sm">Empty fields use the meta title, the meta description and the default share image.</p>
        {field("ogTitle", "Open Graph title", title)}
        {field("ogDescription", "Open Graph description", description.slice(0, 160), undefined, true)}
        <ShareImage label="Open Graph image" value={seo.ogImage} onChange={(v) => set({ ogImage: v })} />
        {field("twitterTitle", "Twitter title", title)}
        {field("twitterDescription", "Twitter description", description.slice(0, 160), undefined, true)}
        <ShareImage label="Twitter image" value={seo.twitterImage} onChange={(v) => set({ twitterImage: v })} />
      </div>
    </div>
  );
}

function ShareImage({ label, value, onChange }: { label: string; value?: string; onChange: (v?: string) => void }) {
  return (
    <div>
      <p className="text-sm font-medium mb-1.5">{label}</p>
      <ImageField label={label} plain value={value ? { src: value, alt: "" } : undefined} onChange={(v) => onChange(v.src || undefined)} />
    </div>
  );
}

export function SchemaTab({ data, path, collection, admin, globals, auto, onChange }: {
  data: DocData; path: string | null; collection: Collection; admin: boolean; globals: SchemaEntry[]; auto: string | null; onChange: Change;
}) {
  const [type, setType] = useState("");
  const entries = data.schemas ?? [];
  const isGlobal = collection === "set";
  const url = !path || path === "/" ? SITE_URL + "/" : `${SITE_URL}${path}`;
  const update = (next: SchemaEntry[]) => onChange({ schemas: next });
  const faqs = (data.sections ?? []).filter((s) => s.type === "faqs" && !s.hidden).flatMap((s) => s.items as { question: string; answer: string }[]);
  const useAuto = collection === "post" && data.autoSchema !== false;
  const shared = isGlobal ? [] : globals.filter((g) => g.scope === "all" || path === "/");
  const output = [...shared, ...(useAuto && auto ? [{ id: "auto", json: auto }] : []), ...entries];
  const problems = checkSchemas(output);

  return (
    <div className="space-y-6">
      {!admin && <Notice kind="warning">Only {isGlobal ? "Super Admins" : "Admins"} can change structured data.</Notice>}
      <p className="text-[0.95rem] leading-relaxed max-w-2xl">
        {isGlobal
          ? "These describe the business and are separate from each page's own schemas. Changing the Organization @id breaks the references from articles."
          : "Schemas for this page only. Business-wide schemas are kept under Global schemas."}
      </p>

      {collection === "post" && (
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="w-4 h-4 mt-0.5 accent-clay" disabled={!admin} checked={useAuto} onChange={(e) => onChange({ autoSchema: e.target.checked })} />
          <span><span className="font-medium">Create the BlogPosting schema automatically</span><span className="block text-bark/70">Built from the title, summary, image, dates and author each time the article is published.</span></span>
        </label>
      )}

      {entries.map((e, i) => {
        const { error } = parseSchema(e.json);
        const own = error ? [] : checkSchemas([e]);
        const patch = (p: Partial<SchemaEntry>) => update(entries.map((x, j) => (j === i ? { ...x, ...p } : x)));
        return (
          <div key={e.id} className={`${card} p-5 space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-medium">{schemaLabel(e.json)}</h2>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={secondary} disabled={!admin || !!error} onClick={() => patch({ json: JSON.stringify(parseSchema(e.json).value, null, 2) })}>Format</button>
                <button type="button" className={danger} disabled={!admin} onClick={() => window.confirm("Remove this schema?") && update(entries.filter((_, j) => j !== i))}>Remove</button>
              </div>
            </div>
            {isGlobal && (
              <label className="block text-sm font-medium">Shown on
                <select className={`${input} mt-1.5 font-normal`} disabled={!admin} value={e.scope ?? "home"} onChange={(x) => patch({ scope: x.target.value as "home" | "all" })}>
                  <option value="home">Homepage only</option>
                  <option value="all">All website pages</option>
                </select>
              </label>
            )}
            <textarea aria-label={`${schemaLabel(e.json)} JSON-LD`} spellCheck={false} readOnly={!admin} rows={Math.min(26, e.json.split("\n").length + 1)} className={`${input} font-mono !text-[0.82rem] leading-relaxed whitespace-pre overflow-x-auto`} value={e.json} onChange={(x) => patch({ json: x.target.value })} />
            {error ? <Notice kind="error">{error}</Notice> : own.length > 0 ? (
              <ul className="text-sm list-disc pl-5 space-y-1">{own.map((p) => <li key={p.message} className={p.level === "error" ? "text-red-800" : ""}>{p.message}</li>)}</ul>
            ) : <p className="text-sm text-green-800">Valid JSON with all required fields.</p>}
          </div>
        );
      })}

      {admin && (
        <div className="flex flex-wrap gap-3">
          <select aria-label="Schema type" className={`${input} !w-auto`} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Schema type…</option>
            {SCHEMA_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <button type="button" className={secondary} disabled={!type} onClick={() => { update([...entries, { id: `${type}-${Date.now()}`, json: schemaTemplate(type, url, data.title), ...(isGlobal && { scope: "home" as const }) }]); setType(""); }}>Add schema</button>
          {faqs.length > 0 && <button type="button" className={secondary} onClick={() => update(syncFaqs(entries, url, faqs))}>Update from page FAQs</button>}
        </div>
      )}

      <div>
        <h2 className="font-serif text-lg mb-2">Final output</h2>
        <p className="text-sm mb-3">{isGlobal ? "All global schemas together." : "Everything this page outputs, including global schemas."}{useAuto && " The automatic BlogPosting is shown as last saved."}</p>
        {problems.length > 0 && <div className="mb-3"><Notice kind={problems.some((p) => p.level === "error") ? "error" : "warning"}>{problems.map((p) => p.message).join(" ")}</Notice></div>}
        {output.length === 0 ? <p className="text-sm">This page has no structured data.</p> : (
          <pre tabIndex={0} aria-label="Final JSON-LD" className="bg-bark text-cream text-[0.82rem] leading-relaxed rounded-lg p-4 overflow-auto max-h-[28rem]">
            {output.map((e) => { const { value } = parseSchema(e.json); return value ? `<script type="application/ld+json">\n${JSON.stringify(value, null, 2)}\n</script>` : "(invalid JSON is never output)"; }).join("\n\n")}
          </pre>
        )}
      </div>
    </div>
  );
}
