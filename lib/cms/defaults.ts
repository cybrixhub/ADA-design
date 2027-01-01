import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { getServiceContent, type RichText } from "@/lib/service-content";
import { getServiceSchema } from "@/lib/service-schemas";
import type { Data, DocData, Section } from "@/lib/cms/types";

// The approved website content. Pages show this until a version is published
// from the dashboard, which is then stored in Redis and takes its place.

const sec = (type: string, data: Data = {}): Section => ({ id: type, type, ...data });
const img = (src: string, alt: string) => ({ src, alt });

const STAMP = img("/ada-stamp.jpg", "NSW Registered Architect · Denis Nobel · Reg. No. 12432");
const LINKEDIN = "https://linkedin.com/company/ada-design-nsw";
const SEAMLESS =
  "From engineering and town planning to BASIX and specialist consultants, we coordinate every discipline — providing one seamless point of contact from concept through approval.";
const projectImage = (slug: string) => projects.find((p) => p.slug === slug)?.images[0] ?? projects[0].images[0];
const slide = (n: string) => ({ image: img(`/hero/${n}.jpg`, "ADA Design — Architecture NSW"), label: "Architectural design · NSW" });

export const toMarkup = (rich: RichText) => rich.map((p) => (typeof p === "string" ? p : `[${p.text}](${p.href})`)).join("");

function servicePage(slug: string): DocData {
  const service = services.find((s) => s.slug === slug)!;
  const c = getServiceContent(slug)!;
  const schema = getServiceSchema(slug);
  return {
    title: service.title,
    seo: { title: c.metaTitle, description: c.metaDescription },
    schemas: schema ? [{ id: "service", json: JSON.stringify(schema, null, 2) }] : [],
    sections: [
      sec("service-hero", { title: service.title, code: service.code, heading: c.h1, tagline: c.tagline, text: c.intro, buttonLabel: c.heroCta, buttonHref: "/contact" }),
      sec("service-covers", { heading: c.covers.heading, paragraphs: c.covers.paragraphs.map(toMarkup) }),
      sec("service-scope", {
        heading: c.handled.heading, items: c.handled.items, notes: c.handled.notes.map(toMarkup),
        typesHeading: c.projectTypes.heading, types: c.projectTypes.items, typesNotes: c.projectTypes.notes.map(toMarkup),
        linkLabel: "Browse our projects", linkHref: "/projects",
      }),
      sec("service-process", { heading: c.process.heading, items: c.process.steps.map((s) => ({ title: s.title, text: s.detail })) }),
      sec("service-why", { heading: c.why.heading, items: c.why.items, notes: c.why.notes.map(toMarkup) }),
      sec("faqs", { heading: c.faqHeading, items: c.faqs }),
      sec("related", { eyebrow: "Related services", heading: "Often paired\n*with this service*", services: service.related }),
      sec("service-cta", { heading: c.finalCta.heading, text: c.finalCta.text, buttonLabel: c.finalCta.button, buttonHref: "/contact", phoneLabel: c.finalCta.phone, phoneHref: "tel:0431231255" }),
    ],
  };
}

export const SERVICE_PATHS = services.map((s) => `/services/${s.slug}`);

export const defaultPages: Record<string, DocData> = {
  "/": {
    title: "Home",
    seo: {
      title: "ADA Design | Architecture Across Sydney & NSW",
      description: "ADA Design is a Sydney architectural design studio for residential and industrial projects across NSW, each designed for its site and use.",
    },
    sections: [
      sec("home-hero", {
        eyebrow: "ADA Design · NSW",
        heading: "Designed for Place\n*–* Built for Life",
        text: "Residential dwellings and industrial developments across NSW. Each one designed for its land, its use, and the people it holds.",
        buttonLabel: "View projects", buttonHref: "/projects",
        slides: ["03", "02", "01", "04"].map(slide),
      }),
      sec("marquee", {
        eyebrow: "In rotation", heading: "A slice of\n*recent work.*", linkLabel: "All projects",
        projects: ["44-kidd-circuit-goulburn-nsw-2580", "12-dexter-road-lochinvar-nsw-2321", "6-brumby-sreet-seven-hills", "10-mccormack-street-arndell-park-nsw-2148"],
      }),
      sec("map", { eyebrow: "Where we build", heading: "Across NSW", text: "Projects spanning Western Sydney,\nHunter Valley, and beyond." }),
      sec("testimonials"),
      sec("featured", {
        eyebrow: "Selected work", heading: "Recent\n*projects*", linkLabel: "All projects",
        projects: ["44-kidd-circuit-goulburn-nsw-2580", "12-dexter-road-lochinvar-nsw-2321", "10-mccormack-street-arndell-park-nsw-2148"],
      }),
      sec("steps", {
        eyebrow: "How it works", heading: "Four steps\n*from brief*\nto approval.",
        text: "Every project follows the same sequence. Site and brief analysis first — design and documentation follow. One contact handles it through to council sign-off.",
        items: [
          { title: "Brief & site", text: "Tell us the block, the orientation, and what you want to build. We visit the site and return with a first-pass massing concept." },
          { title: "Design & render", text: "Floor plans, elevations, and a photorealistic 3D render. Materials resolved, cost-tested against the brief, ready for council." },
          { title: "DA/CDC approval", text: "We lodge the Development Application and manage all council RFIs through to consent. One point of contact from first sketch to signed-off drawings." },
          { title: "Complete Project Delivery", text: SEAMLESS },
        ],
      }),
      sec("values", {
        eyebrow: "How we work", heading: "A method,\n*not a style.*",
        text: "We don't bring a house type to the site. We bring a way of listening — to the block, the sun, the brief, the budget — and then we draw.",
        items: [
          { title: "Site-first design", text: "Every project starts from the land — orientation, aspect, view lines. The building follows the site." },
          { title: "Purpose over pattern", text: "We don't repeat a house type. A dual occupancy, an industrial shed, and a rural home each ask for their own logic." },
          { title: "Documented properly", text: "Renders, plans, and specifications delivered to a level that removes doubt from build and approval." },
        ],
        buttonLabel: "About the studio", buttonHref: "/about",
      }),
      sec("home-cta", {
        eyebrow: "Start a project", heading: "Every site\n*has* a right\nanswer.",
        text: "Send us the block and the brief. We'll come back with a direction.",
        buttonLabel: "Start an enquiry", buttonHref: "/contact",
      }),
    ],
  },

  "/projects": {
    title: "Projects",
    seo: {
      title: "Architecture Projects in Sydney & NSW | ADA Design",
      description: "Browse ADA Design projects across NSW: single and double storey homes, dual occupancies, granny flats, townhouses and industrial sites.",
    },
    sections: [
      sec("projects-list", {
        eyebrow: "What we build", heading: "Projects", stamp: STAMP,
        text: "Across New South Wales — residential dwellings and industrial developments, each designed for its site and use.",
        ctaEyebrow: "Talk to the studio", ctaHeading: "Have a site in mind?", buttonLabel: "Start an enquiry", buttonHref: "/contact",
      }),
    ],
  },

  "/services": {
    title: "Services",
    seo: {
      title: "Architecture & Approval Services Sydney NSW | ADA Design",
      description: "Architectural design, 3D rendering, DAs, CDCs, Section 4.55 modifications, BICs and BASIX certificates across Sydney and NSW.",
    },
    sections: [
      sec("page-hero", {
        eyebrow: "What we offer", heading: "Comprehensive Architecture &\n*Seamless Project Delivery*",
        text: "Visionary design. Expert execution. Stress-free approvals. From your first concept sketch to final council sign-off, ADA acts as the central hub for your entire project.",
      }),
      sec("service-cards", {
        eyebrow: "Design & visualisation", linkLabel: "Learn more",
        items: [
          { code: "Design", title: "Architectural Design & Documentation", text: "Site-led concept design, floor plans and elevations, carried through to DA, CC and construction documentation drawn to build cleanly.", href: "/services/architectural-design" },
          { code: "3D", title: "3D Architectural Rendering", text: "Photorealistic exterior and interior renders for approvals and marketing, produced in-house alongside the design.", href: "/services/3d-rendering" },
        ],
      }),
      sec("approval-cards", {
        eyebrow: "Navigating approvals", heading: "Every approval,\n*handled.*", linkLabel: "Learn more",
        text: "Securing the right approvals can be the most daunting part of any building project. Our team is highly experienced in navigating local council regulations and state planning policies.",
        items: [
          { code: "DA", href: "/services/development-applications", title: "Development Applications", text: "We prepare and manage comprehensive DA submissions, working closely with local councils to secure consent for your unique architectural projects." },
          { code: "CDC", href: "/services/complying-development-certificates", title: "Complying Development Certificates", text: "When your project fits within specific state development standards, we streamline the process to secure fast-tracked approvals through private certifiers." },
          { code: "S4.55", href: "/services/section-4-55-modifications", title: "Section 4.55 Modifications", text: "If you need to make changes to an already approved DA, we handle the Sec 4.55 application to modify your existing development consent smoothly and legally." },
          { code: "BIC", href: "/services/building-information-certificates", title: "Building Information Certificates", text: "Whether buying, selling, or regularising unauthorised building works, we guide you through the BIC process to ensure your property achieves compliance and peace of mind." },
          { code: "BASIX", href: "/services/basix-certificates", title: "BASIX Certificates", text: "We seamlessly integrate sustainability into our designs, ensuring your project meets all NSW statutory requirements for water efficiency, energy efficiency, and thermal comfort." },
        ],
      }),
      sec("delivery", {
        eyebrow: "Complete project delivery", heading: "One lead.\n*Every discipline.*",
        text: "A successful build requires an entire ecosystem of experts working in harmony. You don't need to stress about finding and managing multiple contractors — ADA does it for you.",
        items: ["Land Surveyors", "Geotechnical Engineers", "Structural Engineers", "Stormwater & Civil Engineers", "Town Planners", "Private Certifiers", "Arborists", "Acoustic Consultants", "BASIX & Energy Assessors"],
      }),
      sec("text-cards", {
        eyebrow: "The ADA advantage", heading: "Why choose ADA\n*to lead your project?*",
        items: [
          { title: "Single Point of Contact", text: "We streamline communication. You talk to ADA, and we talk to the engineers, councils, and certifiers." },
          { title: "Risk Mitigation", text: "Our deep understanding of DAs, CDCs, BASIX, and local planning laws means we anticipate roadblocks before they cost you time and money." },
          { title: "Cohesive Teamwork", text: "Because we regularly coordinate with the same top-tier consultants, your project benefits from a unified team that works together efficiently." },
        ],
      }),
      sec("centered-cta", {
        eyebrow: "Ready to start?", heading: "Bring your\n*vision to life.*",
        text: "Whether starting from scratch, modifying an existing design, or navigating complex council approvals — ADA Design is here to lead the way.",
        buttonLabel: "Start an enquiry", buttonHref: "/contact",
      }),
    ],
  },

  ...Object.fromEntries(services.map((s) => [`/services/${s.slug}`, servicePage(s.slug)])),

  "/about": {
    title: "Studio",
    seo: {
      title: "About Our Sydney Architecture Studio | ADA Design",
      description: "Meet ADA Design, a Sydney-based studio handling design, 3D rendering, documentation and council liaison in-house across metropolitan and regional NSW.",
    },
    sections: [
      sec("studio-header", {
        eyebrow: "Who we are", heading: "A studio of\n*architects*\nin NSW.", stamp: STAMP,
        text: "ADA Design works across eight building types — from a single-storey home on a suburban lot to an industrial development on a working site. Every project is drawn from its site, its brief, and the way a building actually gets built.",
        image: img(projectImage("12-dexter-road-lochinvar-nsw-2321"), "ADA Design project"),
        imageLabel: "Selected project · Lochinvar, NSW",
      }),
      sec("studio-story", {
        eyebrow: "The studio", heading: "Built to\n*the site*",
        paragraphs: [
          "ADA Design is an architectural design studio based in Sydney, working across metropolitan and regional New South Wales. Our practice covers the full spectrum of residential typology — single-storey homes, dual occupancies, granny flats, secondary dwellings — alongside townhouse projects and industrial developments.",
          "Every project starts with the land. Orientation, slope, view lines, existing vegetation, neighbouring buildings, council overlays — these decide the geometry before a single wall is drawn. When the site is read properly, the plan resolves itself.",
          "We handle design, 3D rendering, documentation, and council liaison in-house. That means one point of contact from the first sketch to the approved set — and no coordination gaps between the render and the drawings that get built.",
        ],
        highlight: SEAMLESS,
      }),
      sec("service-tiles", {
        eyebrow: "What we do",
        items: [
          { title: "Concept & Design", href: "/services/architectural-design", text: "Site analysis, massing, sun and wind, floor plans, form." },
          { title: "3D Rendering", href: "/services/3d-rendering", text: "Photorealistic exterior and interior renders for approvals and marketing." },
          { title: "Documentation", href: "/services/architectural-design", text: "DA, CC, and construction sets — drawn to build cleanly." },
          { title: "Council Liaison", href: "/services/development-applications", text: "Compliance strategy across NSW councils. LEP, DCP, BCA." },
        ],
      }),
      sec("building-types", {
        eyebrow: "Building types", heading: "Eight categories,\n*one method*",
        text: "We work across every residential typology allowed under NSW planning — plus commercial types where the brief calls for architectural clarity. Each type has its own rules; the method that reads them stays the same.",
        items: ["Single Storey Dwelling", "Double Storey Dwelling", "Dual Occupancy", "Dwelling with Granny Flat", "Secondary Dwelling & Studio", "Rural House", "Multidwelling (Townhouses)", "Industrial / Sheds"],
      }),
      sec("timeline", {
        eyebrow: "The process", heading: "From site\n*to signed off*",
        items: [
          { title: "Concept", text: "Site visit, brief, and a first sketch of the massing." },
          { title: "Schematic", text: "Floor plans and elevations. Options tested against light, cost, and code." },
          { title: "Render", text: "Photorealistic 3D views. Materials selected, form resolved." },
          { title: "Approval", text: "DA lodged with the council. We manage RFIs through to consent." },
          { title: "Construction", text: "Documentation, tender support, and inspection through build." },
        ],
      }),
      sec("studio-cta", { heading: "Have a site to design for?", buttonLabel: "Start an enquiry", buttonHref: "/contact", linkLabel: "Browse projects instead →", linkHref: "/projects" }),
    ],
  },

  "/about/denis-nobel": {
    title: "Denis Nobel",
    seo: {
      title: "Denis Nobel, Principal Architect Sydney | ADA Design",
      description: "Denis Nobel leads ADA Design in Sydney. NSW Registered Architect No. 12432, B.Arch, LEED AP BD+C, CDT, with over 13 years of experience.",
    },
    sections: [
      sec("profile-hero", {
        eyebrow: "ADA Design", heading: "*Denis Nobel*",
        image: img("/team/denis-nobel-portrait-enhanced.jpg", "Portrait of Denis Nobel, Principal Architect at ADA Design"),
        role: "Principal Architect", qualifications: "B.Arch, LEED AP BD+C, CDT", registration: "NSW Registered Architect No. 12432",
        text: "Denis Nobel is a Sydney-based Registered Architect and Principal Architect of ADA Design, with over 13 years of professional experience across Australia and overseas. He specialises in residential, commercial and industrial architecture, bringing together thoughtful design, technical expertise and an in-depth understanding of the NSW planning and approval framework.",
        buttonLabel: "Discuss your project", buttonHref: "/contact", linkLabel: "Connect on LinkedIn", linkHref: LINKEDIN,
      }),
      sec("split-text", {
        heading: "Professional \n*expertise*",
        paragraphs: [
          "Denis designs homes, duplexes and multi-dwelling developments, as well as commercial and industrial buildings. He works with clients to assess what their site can accommodate, explore design options and understand the planning approval pathways available to them.",
          "His background in construction documentation and Building Information Modelling (BIM) helps him coordinate the architectural and engineering drawings and resolve construction details early in the design process.",
        ],
      }),
      sec("split-lead", {
        heading: "Design \n*philosophy*",
        lead: "For Denis, designing a home starts with a conversation about everyday life. Where does the family gather? Which rooms need quiet? How might those needs change over time?",
        text: "He considers those answers alongside the site’s orientation, slope and neighbouring buildings. These factors shape decisions about where to bring in winter sunlight, how to protect privacy and how living spaces open onto the garden.",
      }),
      sec("text-image", {
        heading: "A personal \n*commitment*",
        text: "Clients work directly with Denis as their registered architect, from the first site assessment through design, documentation and the approvals process. He explains how each option affects the budget, the use of space and the way the building will be constructed.",
        image: img("/team/denis-nobel-garden.jpg", "Denis Nobel outdoors in a white striped shirt and sunglasses"),
      }),
      sec("quote", {
        quote: "“I believe good architecture should make everyday life better. It should respond to its surroundings, reflect the people who use it and remain relevant for years to come.”",
        cite: "— Denis Nobel, Principal Architect",
      }),
      sec("credentials", {
        heading: "Professional \n*credentials*",
        items: [
          { title: "Registered Architect NSW", text: "No. 12432" },
          { title: "Bachelor of Architecture (5 years)", text: "" },
          { title: "LEED AP BD+C", text: "LEED Accredited Professional in Building Design and Construction. Green Business Certification Inc. (GBCI), a US-based organisation specialising in sustainable building certification, administers this credential." },
          { title: "Construction Documents Technologist (CDT)", text: "Construction Specifications Institute, USA" },
          { title: "13+ years of professional experience in Australia and overseas", text: "" },
        ],
      }),
      sec("link-panels", { linkLabel: "Connect on LinkedIn", linkHref: LINKEDIN, buttonLabel: "Discuss your project", buttonHref: "/contact" }),
    ],
  },

  "/blog": {
    title: "Blog",
    seo: {
      title: "Architecture & Design Blog Sydney NSW | ADA Design",
      description: "Insights and ideas from ADA Design on architecture, design, planning approvals and development across Sydney and New South Wales.",
    },
    sections: [
      sec("blog-hero", {
        eyebrow: "Blog", heading: "Insights \n*& Ideas*",
        text: "Notes on architecture, design and development across New South Wales, from the ADA Design studio.",
        image: img("/hero/02.jpg", "White two-storey home with tall windows, lit at dusk"),
      }),
      sec("blog-list", {
        featuredHeading: "Featured article", gridHeading: "More *articles*",
        emptyHeading: "No articles published yet",
        emptyText: "New articles will appear here as they are published. In the meantime, take a look at our projects.",
      }),
    ],
  },

  "/contact": {
    title: "Contact",
    seo: {
      title: "Contact ADA Design | Sydney Architectural Design Studio",
      description: "Tell us about your site and brief. Call ADA Design in Sydney on 0431 231 255 or send an enquiry. Open Monday to Friday, consultations by appointment.",
    },
    sections: [
      sec("contact-header", { eyebrow: "Get in touch", heading: "Tell us about\nthe site &\n*the brief.*" }),
      sec("contact-main", {
        address: "Sydney, NSW\nAustralia", email: "info@adadesign.com.au", phone: "0431 231 255", phoneHref: "tel:0431231255",
        hours: "Open Mon–Fri, 9am–5pm AEST\nConsultations by appointment",
        quote: "“We reply to every enquiry personally. Usually within a day.”",
        image: img(projectImage("44-kidd-circuit-goulburn-nsw-2580"), "ADA Design project"),
        subjects: ["New residential project", "New commercial / industrial project", "Renders for an existing design", "Council / DA advice", "Something else"],
        messageHint: "Tell us about the site (address if you can), what you want to build, and the timeline. If you have a survey, sketches, or reference images, mention that too.",
      }),
      sec("contact-steps", {
        items: [
          { title: "Tell us the site", text: "Address, block dimensions, orientation. Council area if you know it." },
          { title: "We propose an approach", text: "First-pass sketches, feasibility, timeline, and fee structure. Usually within a week." },
          { title: "Design to approval", text: "Concept → render → documentation → DA. One point of contact through to consent." },
        ],
      }),
    ],
  },
};

// Approved Organization schema, shown on the homepage only.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://adadesign.com.au/#organization",
  name: "ADA Design",
  legalName: "ADA Design Pty Ltd",
  url: "https://adadesign.com.au/",
  logo: "https://adadesign.com.au/ada-logo.jpg",
  description:
    "ADA Design is an architectural design studio delivering residential dwellings and industrial developments across New South Wales, Australia.",
  email: "info@adadesign.com.au",
  telephone: "+61431231255",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Australian Business Number (ABN)",
    value: "87 694 958 837",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "New South Wales",
    addressCountry: "AU",
  },
};

export const defaultSets: Record<string, DocData> = {
  navigation: {
    title: "Navigation",
    sections: [
      sec("navigation", {
        items: [
          { label: "Projects", href: "/projects" },
          { label: "Services", href: "/services" },
          { label: "Studio", href: "/about" },
          { label: "About", href: "/about/denis-nobel" },
          { label: "Blog", href: "/blog" },
          { label: "Enquire", href: "/contact" },
        ],
      }),
    ],
  },
  footer: {
    title: "Footer",
    sections: [
      sec("footer", {
        abn: "ABN:\u00a0\u00a087\u00a0694\u00a0958\u00a0837",
        text: "Architectural design across New South Wales.\nResidential and industrial — every project designed for its site.",
        navHeading: "Navigate",
        items: [{ label: "Projects", href: "/projects" }, { label: "Studio", href: "/about" }, { label: "Enquire", href: "/contact" }],
        servicesHeading: "Services", contactHeading: "Contact",
        email: "info@adadesign.com.au", phone: "0431 231 255", phoneHref: "tel:0431231255", address: "Sydney, NSW\nAustralia",
        copyright: "© 2026 ADA Design. All rights reserved.", tagline: "Purpose-built for its site.",
      }),
    ],
  },
  testimonials: {
    title: "Testimonials",
    sections: [
      sec("testimonial-list", {
        eyebrow: "What clients say", heading: "Client *reviews*", source: "Google Reviews",
        items: [
          { quote: "Every question the council raised, they had an answer ready. Approval came through without a single rewrite.", name: "Kidd Circuit Estate", role: "Dual Occupancy · Goulburn, NSW" },
          { quote: "Renders looked exactly like what we ended up building. That level of accuracy makes everything easier.", name: "McCormack Industrial Estate", role: "Industrial Development · Arndell Park, NSW" },
          { quote: "From first sketch to signed drawings — one contact, no confusion. Exactly what you want when building.", name: "Dexter Road Residence", role: "Residential · Lochinvar, NSW" },
          { quote: "The design made the most of every square metre on a difficult block. Couldn't be happier with the result.", name: "Woodbine Crescent", role: "Dual Occupancy · Ryde, NSW" },
        ],
      }),
    ],
  },
  schemas: {
    title: "Global schemas",
    schemas: [{ id: "organization", json: JSON.stringify(organization, null, 2), scope: "home" }],
  },
};
