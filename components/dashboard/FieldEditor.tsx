"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import MediaLibrary, { type Picked } from "@/components/dashboard/MediaLibrary";
import { iconButton, input, Modal, secondary } from "@/components/dashboard/ui";
import { emptyFrom, type Field } from "@/lib/cms/fields";
import type { Data } from "@/lib/cms/types";

export type Option = { value: string; label: string };
export type Options = { projects: Option[]; services: Option[]; posts: Option[]; categories: string[] };

const HINTS: Partial<Record<Field["kind"], string>> = {
  heading: "Press Enter for a new line. Put *stars* around words to use the accent colour.",
  rich: "For a link, write [link text](/contact).",
  paragraphs: "For a link, write [link text](/contact).",
  link: "A page such as /contact, or a full address starting with https://.",
};
const SINGULAR: Record<string, string> = {
  Cards: "card", Slides: "slide", Questions: "question", Paragraphs: "paragraph", Links: "link", Tiles: "tile", Reviews: "review",
  Points: "point", Notes: "note", "Menu links": "link", Tags: "tag", Columns: "column", Rows: "row", Cells: "cell",
};

export function move<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function Moves<T>({ list, i, name, onChange }: { list: T[]; i: number; name: string; onChange: (v: T[]) => void }) {
  return (
    <span className="flex shrink-0">
      <button type="button" className={iconButton} disabled={i === 0} aria-label={`Move ${name} up`} onClick={() => onChange(move(list, i, i - 1))}><ArrowUp size={16} /></button>
      <button type="button" className={iconButton} disabled={i === list.length - 1} aria-label={`Move ${name} down`} onClick={() => onChange(move(list, i, i + 1))}><ArrowDown size={16} /></button>
      <button type="button" className={iconButton} aria-label={`Remove ${name}`} onClick={() => onChange(list.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
    </span>
  );
}

/** `plain` is for images without alt text, such as share images */
export function ImageField({ value, onChange, label, plain }: { value?: Picked; onChange: (v: Picked) => void; label: string; plain?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="flex flex-col sm:flex-row gap-4 flex-1 min-w-0">
      <div className="relative w-full sm:w-40 aspect-[4/3] bg-linen rounded overflow-hidden shrink-0">
        {value?.src ? <Image src={value.src} alt="" fill sizes="160px" className="object-contain" /> : <span className="absolute inset-0 grid place-items-center text-sm text-bark/70">No image</span>}
      </div>
      <div className="flex-1 space-y-3 min-w-0">
        <button type="button" className={secondary} onClick={() => setOpen(true)}>{value?.src ? "Change image" : "Choose image"}</button>
        {plain ? value?.src && <button type="button" className="text-sm underline underline-offset-4 ml-3" onClick={() => onChange({ src: "", alt: "" })}>Remove</button> : <div>
          <label htmlFor={id} className="block text-sm mb-1">Alt text</label>
          <input id={id} className={input} value={value?.alt ?? ""} placeholder="What the photo shows" onChange={(e) => onChange({ src: "", ...value, alt: e.target.value })} />
        </div>}
      </div>
      {open && (
        <Modal title={`Choose image: ${label}`} wide onClose={() => setOpen(false)}>
          <MediaLibrary onPick={(p) => { onChange(p); setOpen(false); }} />
        </Modal>
      )}
    </div>
  );
}

export function PickList({ value, options, onChange, name }: { value: string[]; options: Option[]; onChange: (v: string[]) => void; name: string }) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={v} className="flex items-center gap-2 border border-sand/50 rounded pl-3">
          <span className="flex-1 min-w-0 truncate text-sm">{options.find((o) => o.value === v)?.label ?? `${v} (not published)`}</span>
          <Moves list={value} i={i} name={name} onChange={onChange} />
        </div>
      ))}
      <select aria-label={`Add ${name}`} className={input} value="" onChange={(e) => e.target.value && onChange([...value, e.target.value])}>
        <option value="">Add {name}…</option>
        {options.filter((o) => !value.includes(o.value)).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

const rowsFor = (text: string, min: number, max: number) =>
  Math.min(max, Math.max(min, text.split("\n").reduce((n, line) => n + Math.max(1, Math.ceil(line.length / 80)), 0)));

export default function FieldEditor({ field, value, onChange, options }: { field: Field; value: unknown; onChange: (v: unknown) => void; options: Options }) {
  const id = useId();
  const hint = field.hint ?? HINTS[field.kind];
  const described = hint ? `${id}-h` : undefined;
  const list = Array.isArray(value) ? value : [];
  const text = typeof value === "string" ? value : "";
  const one = SINGULAR[field.label] ?? "item";
  const setAt = (i: number, v: unknown) => onChange(list.map((x, j) => (j === i ? v : x)));

  let control: React.ReactNode;
  switch (field.kind) {
    case "area": case "heading": case "rich":
      control = <textarea id={id} aria-describedby={described} rows={rowsFor(text, field.kind === "heading" ? 2 : 3, 16)} className={input} value={text} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "image":
      control = <ImageField label={field.label} value={value as Picked | undefined} onChange={onChange} />;
      break;
    case "projects":
      control = <PickList name="project" value={list} options={options.projects} onChange={onChange} />;
      break;
    case "services":
      control = <PickList name="service" value={list} options={options.services} onChange={onChange} />;
      break;
    case "strings": case "paragraphs":
      control = (
        <div className="space-y-2">
          {list.map((v: string, i) => (
            <div key={i} className="flex items-start gap-1">
              {field.kind === "strings"
                ? <input aria-label={`${field.label} ${i + 1}`} className={input} value={v} onChange={(e) => setAt(i, e.target.value)} />
                : <textarea aria-label={`${field.label} ${i + 1}`} rows={rowsFor(v, 2, 12)} className={input} value={v} onChange={(e) => setAt(i, e.target.value)} />}
              <Moves list={list} i={i} name={`${one} ${i + 1}`} onChange={onChange} />
            </div>
          ))}
          <button type="button" className={secondary} onClick={() => onChange([...list, ""])}><Plus size={15} /> Add {one}</button>
        </div>
      );
      break;
    case "items":
      control = (
        <div className="space-y-3">
          {list.map((item: Data, i) => (
            <div key={i} role="group" aria-label={`${one} ${i + 1}`} className="border border-sand/50 rounded p-4 space-y-4 min-w-0">
              <div className="flex items-center justify-between -mt-1">
                <span className="text-sm font-medium first-letter:uppercase">{one} {i + 1}</span>
                <Moves list={list} i={i} name={`${one} ${i + 1}`} onChange={onChange} />
              </div>
              {(field.fields ?? []).map((f) => (
                <FieldEditor key={f.key} field={f} value={item[f.key]} options={options} onChange={(v) => setAt(i, { ...item, [f.key]: v })} />
              ))}
            </div>
          ))}
          <button type="button" className={secondary} onClick={() => onChange([...list, emptyFrom(field.fields ?? [])])}><Plus size={15} /> Add {one}</button>
        </div>
      );
      break;
    default:
      control = <input id={id} aria-describedby={described} list={field.key === "category" ? "categories" : undefined} className={input} value={text} onChange={(e) => onChange(e.target.value)} />;
  }

  const single = ["text", "area", "heading", "rich", "link"].includes(field.kind);
  return (
    <div className="min-w-0">
      {single ? <label htmlFor={id} className="block text-sm font-medium mb-1.5">{field.label}</label> : <p className="text-sm font-medium mb-1.5">{field.label}</p>}
      {control}
      {hint && <p id={described} className="text-sm text-bark/70 mt-1.5">{hint}</p>}
      {field.key === "category" && <datalist id="categories">{options.categories.map((c) => <option key={c} value={c} />)}</datalist>}
    </div>
  );
}
