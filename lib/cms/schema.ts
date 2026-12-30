import type { Issue, SchemaEntry } from "@/lib/cms/types";

// JSON-LD checks. Client-safe: the editor shows the same results the server
// enforces when publishing.

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const filled = (v: unknown) => (Array.isArray(v) ? v.length > 0 : isNode(v) ? Object.keys(v).length > 0 : v !== undefined && v !== null && String(v).trim() !== "");

const REQUIRED: Record<string, string[]> = {
  Organization: ["name", "url"],
  ProfessionalService: ["name", "address"],
  LocalBusiness: ["name", "address"],
  WebSite: ["name", "url"],
  WebPage: ["name"],
  Service: ["name", "provider"],
  FAQPage: ["mainEntity"],
  BlogPosting: ["headline"],
  Article: ["headline"],
  Person: ["name"],
  BreadcrumbList: ["itemListElement"],
};

/** Types search engines expect at most once per page */
const ONCE = ["Organization", "ProfessionalService", "LocalBusiness", "WebSite", "FAQPage", "BreadcrumbList", "BlogPosting", "Article"];

export const typesOf = (n: Node): string[] => (Array.isArray(n["@type"]) ? n["@type"].map(String) : n["@type"] ? [String(n["@type"])] : []);

export function parseSchema(json: string): { value?: unknown; error?: string } {
  try {
    const value = JSON.parse(json);
    if (!isNode(value) && !Array.isArray(value)) return { error: "The schema must be a JSON object." };
    return { value };
  } catch (e) {
    return { error: `Invalid JSON: ${(e as Error).message}` };
  }
}

/** Top-level items of a JSON-LD block, including those inside @graph */
export function topNodes(value: unknown): Node[] {
  const list = Array.isArray(value) ? value : [value];
  return list.filter(isNode).flatMap((n) => (Array.isArray(n["@graph"]) ? n["@graph"].filter(isNode) : [n]));
}

/** Every @id that is defined (not just referenced) in a block */
export function definedIds(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => definedIds(v, out));
  else if (isNode(value)) {
    const own = Object.keys(value).filter((k) => !["@id", "@type", "@context"].includes(k));
    if (typeof value["@id"] === "string" && own.length > 0) out.push(value["@id"]);
    Object.values(value).forEach((v) => definedIds(v, out));
  }
  return out;
}

export const schemaLabel = (json: string) => {
  const { value } = parseSchema(json);
  return value ? topNodes(value).flatMap(typesOf).join(" + ") || "Unknown type" : "Invalid JSON";
};

function checkNode(n: Node): Issue[] {
  const issues: Issue[] = [];
  const types = typesOf(n);
  if (types.length === 0) return [{ level: "error", message: 'A schema item has no "@type".' }];
  for (const type of types) {
    for (const key of REQUIRED[type] ?? []) {
      if (!filled(n[key])) issues.push({ level: "error", message: `${type} is missing "${key}".` });
    }
  }
  if (types.includes("FAQPage") && filled(n.mainEntity)) {
    const questions = Array.isArray(n.mainEntity) ? n.mainEntity : [n.mainEntity];
    questions.forEach((q, i) => {
      const answer = isNode(q) ? q.acceptedAnswer : undefined;
      if (!isNode(q) || !filled(q.name) || !isNode(answer) || !filled(answer.text)) {
        issues.push({ level: "error", message: `FAQPage question ${i + 1} needs a question and an answer.` });
      }
    });
  }
  if (types.includes("BlogPosting") || types.includes("Article")) {
    for (const key of ["image", "datePublished", "author"]) {
      if (!filled(n[key])) issues.push({ level: "warning", message: `${types[0]} has no "${key}" (recommended).` });
    }
  }
  return issues;
}

/** Checks all schemas that will be output together on one page */
export function checkSchemas(entries: Pick<SchemaEntry, "json">[]): Issue[] {
  const issues: Issue[] = [];
  const ids: string[] = [];
  const types: string[] = [];
  for (const entry of entries) {
    const { value, error } = parseSchema(entry.json);
    if (error) {
      issues.push({ level: "error", message: error });
      continue;
    }
    const blocks = Array.isArray(value) ? value : [value];
    if (!blocks.every((b) => isNode(b) && /^https?:\/\/schema\.org\/?$/.test(String(b["@context"])))) {
      issues.push({ level: "error", message: '"@context" must be "https://schema.org".' });
    }
    const nodes = topNodes(value);
    if (nodes.length === 0) issues.push({ level: "error", message: "The schema is empty." });
    nodes.forEach((n) => {
      issues.push(...checkNode(n));
      types.push(...typesOf(n));
    });
    ids.push(...definedIds(value));
  }
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) {
    issues.push({ level: "error", message: `The @id "${id}" is defined more than once on this page.` });
  }
  for (const type of ONCE) {
    if (types.filter((t) => t === type).length > 1) issues.push({ level: "error", message: `This page has more than one ${type} schema.` });
  }
  return issues;
}

export function faqSchema(url: string, items: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}

/** Questions in the FAQPage schema, for comparing with the visible FAQs */
export function schemaFaqs(entries: SchemaEntry[]): { question: string; answer: string }[] | null {
  for (const e of entries) {
    const faq = topNodes(parseSchema(e.json).value).find((n) => typesOf(n).includes("FAQPage"));
    if (faq && Array.isArray(faq.mainEntity)) {
      return faq.mainEntity.filter(isNode).map((q) => ({
        question: String(q.name ?? ""),
        answer: String((isNode(q.acceptedAnswer) ? q.acceptedAnswer.text : "") ?? ""),
      }));
    }
  }
  return null;
}

/** Puts the page's visible FAQs into its FAQPage schema, adding one if needed */
export function syncFaqs(entries: SchemaEntry[], url: string, items: { question: string; answer: string }[]): SchemaEntry[] {
  let done = false;
  const next = entries.map((e) => {
    const { value } = parseSchema(e.json);
    const faq = topNodes(value).find((n) => typesOf(n).includes("FAQPage"));
    if (!faq || done) return e;
    done = true;
    faq.mainEntity = faqSchema(url, items).mainEntity;
    return { ...e, json: JSON.stringify(value, null, 2) };
  });
  if (done) return next;
  return [...entries, { id: `faq-${Date.now()}`, json: JSON.stringify({ "@context": "https://schema.org", ...faqSchema(url, items) }, null, 2) }];
}

const ORG = { "@id": "https://adadesign.com.au/#organization" };

/** Starting points for new schemas. Only facts already on the website are filled in. */
export function schemaTemplate(type: string, url: string, title: string): string {
  const base: Record<string, Node> = {
    Organization: { "@id": ORG["@id"], name: "ADA Design", url: "https://adadesign.com.au/" },
    ProfessionalService: {
      "@id": "https://adadesign.com.au/#professionalservice", name: "ADA Design", url: "https://adadesign.com.au/",
      telephone: "+61431231255", email: "info@adadesign.com.au",
      address: { "@type": "PostalAddress", addressLocality: "Sydney", addressRegion: "New South Wales", addressCountry: "AU" },
      parentOrganization: ORG,
    },
    WebSite: { "@id": "https://adadesign.com.au/#website", name: "ADA Design", url: "https://adadesign.com.au/", publisher: ORG },
    WebPage: { "@id": `${url}#webpage`, name: title, url, isPartOf: { "@id": "https://adadesign.com.au/#website" } },
    FAQPage: { "@id": `${url}#faq`, mainEntity: [] },
    BlogPosting: { "@id": `${url}#article`, headline: title, image: "", datePublished: "", publisher: ORG, mainEntityOfPage: url },
    Service: { "@id": `${url}#service`, name: title, url, provider: ORG },
    Person: { "@id": `${url}#person`, name: "", jobTitle: "", worksFor: ORG },
    BreadcrumbList: {
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://adadesign.com.au/" },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    },
  };
  return JSON.stringify({ "@context": "https://schema.org", "@type": type, ...(base[type] ?? {}) }, null, 2);
}

export const SCHEMA_TYPES = ["Organization", "ProfessionalService", "WebSite", "WebPage", "FAQPage", "BlogPosting", "Service", "Person", "BreadcrumbList"];
