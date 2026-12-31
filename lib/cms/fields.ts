// What each page section contains and how the dashboard edits it.
// Client-safe. The matching React components are in components/cms/registry.tsx.

export type FieldKind =
  | "text" // one line
  | "area" // plain paragraph
  | "heading" // line breaks and *accent* text
  | "rich" // paragraph with [links](/path)
  | "link"
  | "image"
  | "strings" // list of short texts
  | "paragraphs" // list of rich paragraphs
  | "projects" // list of project slugs
  | "services" // list of service slugs
  | "items"; // list of objects described by `fields`

export type Field = {
  key: string;
  label: string;
  kind: FieldKind;
  fields?: Field[];
  /** Must be filled in before publishing */
  required?: boolean;
  hint?: string;
};

export type SectionDef = {
  label: string;
  fields: Field[];
  /** Offered under "Add section" */
  add?: boolean;
};

const f = (key: string, label: string, kind: FieldKind = "text", extra: Partial<Field> = {}): Field => ({ key, label, kind, ...extra });
const need = { required: true };
const eyebrow = f("eyebrow", "Small label above the heading");
const heading = f("heading", "Heading", "heading", need);
const text = f("text", "Text", "area");
const button = [f("buttonLabel", "Button text"), f("buttonHref", "Button link", "link")];
const cards = (extra: Field[] = []) =>
  f("items", "Cards", "items", { fields: [...extra, f("title", "Title", "text", need), f("text", "Text", "area")] });

const POST_HINT = "For a link, write [link text](/contact). For bold, write **text**.";

export const SECTIONS: Record<string, SectionDef> = {
  // Home
  "home-hero": {
    label: "Hero slideshow",
    fields: [
      eyebrow, heading, text, ...button,
      f("slides", "Slides", "items", { required: true, fields: [f("image", "Image", "image", need), f("label", "Caption")] }),
    ],
  },
  marquee: {
    label: "Rotating projects",
    add: true,
    fields: [eyebrow, heading, f("linkLabel", "Link text"), f("projects", "Projects shown first", "projects", { hint: "Filled up to six with other projects." })],
  },
  map: { label: "Project map", add: true, fields: [eyebrow, heading, f("text", "Text", "heading")] },
  testimonials: { label: "Testimonials", add: true, fields: [] },
  featured: { label: "Featured projects", add: true, fields: [eyebrow, heading, f("linkLabel", "Link text"), f("projects", "Projects", "projects")] },
  steps: { label: "Numbered steps (dark)", add: true, fields: [eyebrow, heading, text, cards()] },
  values: { label: "Numbered list with button", add: true, fields: [eyebrow, heading, text, cards(), ...button] },
  "home-cta": { label: "Call to action with leaves", add: true, fields: [eyebrow, heading, text, ...button] },

  // Studio
  "studio-header": {
    label: "Studio header",
    fields: [eyebrow, heading, text, f("stamp", "Registration stamp", "image", need), f("image", "Wide image", "image", need), f("imageLabel", "Image caption")],
  },
  "studio-story": { label: "Story", add: true, fields: [eyebrow, heading, f("paragraphs", "Paragraphs", "paragraphs"), f("highlight", "Highlighted text", "area")] },
  "service-tiles": {
    label: "Linked tiles", add: true,
    fields: [eyebrow, f("items", "Tiles", "items", { fields: [f("title", "Title", "text", need), f("text", "Text", "area"), f("href", "Link", "link", need)] })],
  },
  "building-types": { label: "Numbered short list", add: true, fields: [eyebrow, heading, text, f("items", "List", "strings")] },
  timeline: { label: "Timeline", add: true, fields: [eyebrow, heading, cards()] },
  "studio-cta": { label: "Slim call to action", add: true, fields: [heading, ...button, f("linkLabel", "Second link text"), f("linkHref", "Second link", "link")] },

  // Profile
  "profile-hero": {
    label: "Profile hero",
    fields: [
      eyebrow, heading, f("image", "Portrait", "image", need), f("role", "Role"), f("qualifications", "Qualifications"),
      f("registration", "Registration"), text, ...button, f("linkLabel", "Second link text"), f("linkHref", "Second link", "link"),
    ],
  },
  "split-text": { label: "Heading with paragraphs", add: true, fields: [heading, f("paragraphs", "Paragraphs", "paragraphs")] },
  "split-lead": { label: "Heading with lead text", add: true, fields: [heading, f("lead", "Lead text", "area"), f("text", "Text", "rich")] },
  "text-image": { label: "Text with image", add: true, fields: [heading, f("text", "Text", "rich"), f("image", "Image", "image", need)] },
  quote: { label: "Quote", add: true, fields: [f("quote", "Quote", "area", need), f("cite", "Said by")] },
  credentials: { label: "List with details", add: true, fields: [heading, cards()] },
  "link-panels": {
    label: "Two large links", add: true,
    fields: [f("linkLabel", "First link text", "text", need), f("linkHref", "First link", "link", need), f("buttonLabel", "Second link text", "text", need), f("buttonHref", "Second link", "link", need)],
  },

  // Services listing
  "page-hero": { label: "Page heading", add: true, fields: [eyebrow, heading, text] },
  "service-cards": {
    label: "Linked cards", add: true,
    fields: [eyebrow, f("items", "Cards", "items", { fields: [f("code", "Label"), f("title", "Title", "text", need), f("text", "Text", "area"), f("href", "Link", "link", need)] }), f("linkLabel", "Link text")],
  },
  "approval-cards": {
    label: "Cards with heading", add: true,
    fields: [eyebrow, heading, text, f("items", "Cards", "items", { fields: [f("code", "Label"), f("title", "Title", "text", need), f("text", "Text", "area"), f("href", "Link", "link", need)] }), f("linkLabel", "Link text")],
  },
  delivery: { label: "Text with short list (dark)", add: true, fields: [eyebrow, heading, text, f("items", "List", "strings")] },
  "text-cards": { label: "Text cards", add: true, fields: [eyebrow, heading, cards()] },
  "centered-cta": { label: "Centred call to action", add: true, fields: [eyebrow, heading, text, ...button] },

  // Service pages
  "service-hero": {
    label: "Service heading",
    fields: [f("title", "Service name", "text", { required: true, hint: "Also used in the footer and related services." }), f("code", "Short label", "text", need), f("heading", "Main heading (H1)", "area", need), f("tagline", "Tagline"), text, ...button],
  },
  "service-covers": { label: "What it covers", add: true, fields: [f("heading", "Heading", "text", need), f("paragraphs", "Paragraphs", "paragraphs")] },
  "service-scope": {
    label: "Scope and project types", add: true,
    fields: [
      f("heading", "Heading", "text", need), f("items", "What we handle", "strings"), f("notes", "Notes", "paragraphs"),
      f("typesHeading", "Project types heading"), f("types", "Project types", "strings"), f("typesNotes", "Project type notes", "paragraphs"),
      f("linkLabel", "Link text"), f("linkHref", "Link", "link"),
    ],
  },
  "service-process": { label: "Process", add: true, fields: [f("heading", "Heading", "text", need), cards()] },
  "service-why": { label: "Why ADA Design", add: true, fields: [f("heading", "Heading", "text", need), f("items", "Points", "strings"), f("notes", "Notes", "paragraphs")] },
  faqs: {
    label: "FAQs", add: true,
    fields: [f("heading", "Heading", "text", need), f("items", "Questions", "items", { fields: [f("question", "Question", "text", need), f("answer", "Answer", "area", need)] })],
  },
  related: { label: "Related services", add: true, fields: [eyebrow, heading, f("services", "Services", "services")] },
  "service-cta": {
    label: "Call to action with phone", add: true,
    fields: [f("heading", "Heading", "text", need), text, ...button, f("phoneLabel", "Phone text"), f("phoneHref", "Phone link", "link")],
  },

  // Projects, contact and blog
  "projects-list": {
    label: "Projects listing",
    fields: [
      eyebrow, heading, text, f("stamp", "Registration stamp", "image", need),
      f("ctaEyebrow", "Closing label"), f("ctaHeading", "Closing heading"), ...button,
    ],
  },
  "contact-header": { label: "Contact heading", fields: [eyebrow, heading] },
  "contact-main": {
    label: "Contact details and form",
    fields: [
      f("address", "Address", "heading"), f("email", "Email", "text", need), f("phone", "Phone", "text", need), f("phoneHref", "Phone link", "link", need),
      f("hours", "Opening hours", "heading"), f("quote", "Quote", "area"), f("image", "Image", "image", need),
      f("subjects", "Enquiry subjects", "strings", need), f("messageHint", "Message placeholder", "area"),
    ],
  },
  "contact-steps": { label: "Three steps (dark)", add: true, fields: [cards()] },
  "blog-hero": { label: "Blog heading", fields: [eyebrow, heading, text, f("image", "Image", "image", need)] },
  "blog-list": {
    label: "Article list",
    fields: [f("featuredHeading", "Featured heading"), f("gridHeading", "More articles heading", "heading"), f("emptyHeading", "Heading when empty"), f("emptyText", "Text when empty", "area")],
  },

  // Shared content (Navigation, Footer, Testimonials)
  navigation: {
    label: "Menu",
    fields: [f("items", "Menu links", "items", { required: true, fields: [f("label", "Text", "text", need), f("href", "Link", "link", need)] })],
  },
  footer: {
    label: "Footer",
    fields: [
      f("abn", "ABN line"), f("text", "Description", "heading"), f("navHeading", "Links heading"),
      f("items", "Links", "items", { fields: [f("label", "Text", "text", need), f("href", "Link", "link", need)] }),
      f("servicesHeading", "Services heading"), f("contactHeading", "Contact heading"), f("email", "Email", "text", need), f("phone", "Phone", "text", need),
      f("phoneHref", "Phone link", "link", need), f("address", "Address", "heading"), f("copyright", "Copyright"), f("tagline", "Closing line"),
    ],
  },
  "testimonial-list": {
    label: "Testimonials",
    fields: [
      eyebrow, heading, f("source", "Source label"),
      f("items", "Reviews", "items", { required: true, fields: [f("quote", "Review", "area", need), f("name", "Name", "text", need), f("role", "Details")] }),
    ],
  },

  // Article content
  "post-paragraph": { label: "Paragraph", fields: [f("text", "Text", "rich", { ...need, hint: POST_HINT })] },
  "post-heading": { label: "Heading", fields: [f("text", "Heading", "text", need)] },
  "post-subheading": { label: "Smaller heading", fields: [f("text", "Heading", "text", need)] },
  "post-list": { label: "Bullet list", fields: [f("items", "Points", "paragraphs", { ...need, hint: POST_HINT })] },
  "post-numbers": { label: "Numbered list", fields: [f("items", "Points", "paragraphs", { ...need, hint: POST_HINT })] },
  "post-table": {
    label: "Table",
    fields: [
      f("columns", "Columns", "strings", need),
      f("rows", "Rows", "items", { required: true, fields: [f("cells", "Cells", "strings", { ...need, hint: "One for each column, in the same order." })] }),
    ],
  },
  "post-quote": { label: "Quote", fields: [f("text", "Quote", "area", need), f("cite", "Said by")] },
  "post-image": { label: "Image", fields: [f("image", "Image", "image", need), f("caption", "Caption")] },
};

export const PAGE_BLOCKS = Object.keys(SECTIONS).filter((k) => SECTIONS[k].add);
export const POST_BLOCKS = [...Object.keys(SECTIONS).filter((k) => k.startsWith("post-")), "faqs"];

/** Sections shown once per page that must stay on their page */
export const REQUIRED_SECTIONS: Record<string, string[]> = {
  "/projects": ["projects-list"],
  "/contact": ["contact-main"],
  "/blog": ["blog-list"],
};

/** Article and project details above the sections, in the same field format */
export const POST_FIELDS: Field[] = [
  f("excerpt", "Summary", "area", { required: true, hint: "Shown on article cards and used as the default meta description." }),
  f("image", "Featured image", "image", need),
  f("category", "Category", "text", need),
  f("tags", "Tags", "strings"),
  f("author", "Author", "text", { hint: "The real author's name. Leave empty to show none." }),
];

export const PROJECT_FIELDS: Field[] = [
  f("address", "Address", "text", need),
  f("category", "Category / building type", "text", need),
  f("description", "Description", "area", { hint: "Text after a line that says BRIEFING is shown as a list. Write each line as Label: value." }),
];

/** An empty value for a field, used when something is added in the editor */
export function emptyValue(field: Field): unknown {
  switch (field.kind) {
    case "image": return { src: "", alt: "" };
    case "strings": case "paragraphs": case "projects": case "services": case "items": return [];
    default: return "";
  }
}

export function emptyFrom(fields: Field[]): Record<string, unknown> {
  return Object.fromEntries(fields.map((x) => [x.key, emptyValue(x)]));
}
