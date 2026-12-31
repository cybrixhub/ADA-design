import { faqSchema } from "@/lib/cms/schema";
import type { DocData } from "@/lib/cms/types";
import { absoluteUrl } from "@/lib/site";

// Articles supplied with the website code, keyed by slug. Like defaultPages,
// they are shown until a version is published from the dashboard.

const SECTION_455 = "section-4-55-modifications-services-nsw-2026";

const section455Faqs = [
  { question: "How long does a section 4.55 modification take?", answer: "Section 4.55(1) applications have a 14-day determination period. Timeframes for section 4.55(1A) and (2) vary with the council and the complexity of the change." },
  { question: "Is Section 96 the same as section 4.55?", answer: "Section 96 is the former name. It was renumbered as section 4.55 in 2018." },
  { question: "Can council refuse a modification?", answer: "Yes. The exception is a section 4.55(1) application that isn’t determined within the 14-day period. Review or appeal options may be available for a refusal." },
  { question: "Do the 2026 rules apply to an older DA?", answer: "The changes apply to modification applications lodged from 21 March 2026, including those for consents granted earlier." },
];

export const defaultPosts: Record<string, DocData> = {
  [SECTION_455]: {
    title: "Section 4.55 Modifications Services in NSW and What Changed in 2026",
    // A sentence from the article itself
    excerpt: "This guide explains how section 4.55 works, what changed in March 2026 and how to prepare your application.",
    category: "Planning",
    image: { src: "/blog/section-4-55-plan-revisions.jpg", alt: "Two people reviewing a printed house floor plan with changes marked in red pen" },
    tags: [],
    author: "",
    date: "2026-12-31",
    seo: {
      title: "Section 4.55 Modifications NSW: What Changed in 2026 | ADA Design",
      description: "How section 4.55 modifications work in NSW, what changed on 21 March 2026 and how to prepare your application to change an approved DA.",
    },
    schemas: [
      {
        id: "faq",
        json: JSON.stringify({ "@context": "https://schema.org", ...faqSchema(absoluteUrl(`/blog/${SECTION_455}`), section455Faqs) }, null, 2),
      },
    ],
    sections: [
      { id: "s1", type: "post-heading", text: "Need to change an approved DA?" },
      { id: "s2", type: "post-paragraph", text: "Plans often change after approval. You may want to move a window, rework a floor plan or choose a different material. In New South Wales, you generally can’t just build the new version. You first need to modify your development consent." },
      { id: "s3", type: "post-paragraph", text: "This is where professional [Section 4.55 Modifications Services](/services/section-4-55-modifications) can help. This guide explains how section 4.55 works, what changed in March 2026 and how to prepare your application." },
      { id: "s4", type: "post-heading", text: "What is a section 4.55 modification?" },
      { id: "s5", type: "post-paragraph", text: "A section 4.55 modification is an application to change an existing development consent under the Environmental Planning and Assessment Act 1979. It can cover changes to approved plans or to conditions of consent." },
      { id: "s6", type: "post-paragraph", text: "It isn’t a shortcut for any change you like. If the proposal moves too far from what was approved, you may need a new development application (DA)." },
      { id: "s7", type: "post-heading", text: "What changed on 21 March 2026?" },
      { id: "s8", type: "post-paragraph", text: "The NSW planning reforms made the section 4.55(1) pathway more useful:" },
      { id: "s9", type: "post-list", items: [
        "Modifications with no environmental impact moved from section 4.55(1A) to section 4.55(1).",
        "A 14-day determination period now applies to section 4.55(1) applications.",
        "If an application isn’t determined within that period, it can’t be refused.",
      ] },
      { id: "s10", type: "post-paragraph", text: "Previously, section 4.55(1) was mainly for minor errors, misdescriptions and miscalculations. You can read the details in the [NSW Department of Planning information sheet](https://www.planning.nsw.gov.au/sites/default/files/2026-03/second-commencement-of-the-epaa-planning-system-reforms-act-2025.pdf)." },
      { id: "s11", type: "post-heading", text: "Section 4.55(1), (1A) and (2): which applies to you?" },
      { id: "s12", type: "post-table", columns: [
        "Pathway",
        "What it covers",
        "What to expect",
      ], rows: [
        { cells: [
          "Section 4.55(1)",
          "Minor errors, misdescriptions, miscalculations and changes with no environmental impact",
          "14-day determination period",
        ] },
        { cells: [
          "Section 4.55(1A)",
          "Changes with minimal environmental impact",
          "The development must remain substantially the same",
        ] },
        { cells: [
          "Section 4.55(2)",
          "Other changes with a greater impact",
          "The development must remain substantially the same, and notification may be required",
        ] },
      ] },
      { id: "s13", type: "post-paragraph", text: "The right pathway depends on your consent, your site and the effect of the change. A small-looking change can still affect privacy, overshadowing or streetscape, so check before you lodge." },
      { id: "s14", type: "post-heading", text: "How to apply for a section 4.55 modification" },
      { id: "s15", type: "post-numbers", items: [
        "**Review your consent.** Check the approved drawings and every condition that your change may affect.",
        "**Define the changes.** Mark clearly what is different between the approved and proposed design.",
        "**Choose the pathway.** Assess the environmental impact and whether the development remains substantially the same.",
        "**Prepare your documents.** These may include amended plans, a written planning statement, an updated BASIX certificate and consultant reports.",
        "**Lodge through the NSW Planning Portal.** The application is linked to your original consent.",
        "**Respond and wait for the decision.** Don’t build the changed work until the modification is approved.",
      ] },
      { id: "s16", type: "post-heading", text: "Common mistakes to avoid" },
      { id: "s17", type: "post-list", items: [
        "Building the change first and seeking approval later. A modification is not a simple way to fix work already built, so get advice on your options.",
        "Choosing section 4.55(1) when the change has some environmental impact.",
        "Submitting drawings that don’t clearly show every change.",
        "Forgetting to check whether BASIX or construction documents also need updating.",
      ] },
      { id: "s18", type: "post-heading", text: "How ADA Design can help" },
      { id: "s19", type: "post-paragraph", text: "ADA Design provides Section 4.55 Modifications Services for property owners across Sydney and NSW. We handle the application to modify your existing consent and can coordinate the consultants your project needs." },
      { id: "s20", type: "post-paragraph", text: "Explore our [Section 4.55 Modifications Services](/services/section-4-55-modifications) or [send us an enquiry](/contact) to discuss your approved plans and proposed changes." },
      { id: "faqs", type: "faqs", heading: "FAQs", items: section455Faqs },
    ],
  },
};
