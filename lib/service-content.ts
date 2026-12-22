// Full page content for service pages, taken verbatim from the approved SEO
// Word documents. Services without an entry here (consultant coordination)
// keep the standard template in app/services/[slug]/page.tsx.

export type RichText = (string | { text: string; href: string })[];

export type ServiceContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  heroCta: string;
  covers: { heading: string; paragraphs: RichText[] };
  handled: { heading: string; items: string[]; notes: RichText[] };
  projectTypes: { heading: string; items: string[]; notes: RichText[] };
  process: { heading: string; steps: { title: string; detail: string }[] };
  why: { heading: string; items: string[]; notes: RichText[] };
  faqHeading: string;
  /** Rendered visibly on the page and reused for the FAQPage JSON-LD */
  faqs: { question: string; answer: string }[];
  finalCta: { heading: string; text: string; button: string; phone: string };
};

export const serviceContent: Record<string, ServiceContent> = {
  "architectural-design": {
    "metaTitle": "Architectural Design Services Sydney | ADA Design",
    "metaDescription": "Architectural design services from concept to council-ready drawings. ADA Design delivers architectural services in Sydney and NSW.",
    "h1": "Architectural Design Services in Sydney, NSW",
    "tagline": "Designed around your site. Documented for approval.",
    "intro": "Good architectural design services start on the site, not at the drawing board. ADA Design is a Sydney practice that handles your project from first concept through to construction documentation. We read the land, the council controls and your budget, then draw a design that can actually be approved and built.",
    "heroCta": "Discuss your project",
    "covers": {
      "heading": "What our architectural design services cover",
      "paragraphs": [
        [
          "Our architectural design services take you from a rough brief to a set of drawings your builder can price and build from. That includes site analysis, concept design, council-ready plans and construction documentation, all prepared by one in-house team."
        ],
        [
          "Because we offer design and architectural services under one roof, the person who studies your slope, orientation and council overlays is the same person who draws the plans. Nothing gets lost in handover. We work across Sydney and surrounding NSW councils, so we know how each one reads a DA."
        ],
        [
          "Floor plans show how a home works, but they don’t always show how it will feel. Our ",
          {
            "text": "3D architectural rendering services",
            "href": "/services/3d-rendering"
          },
          " turn your drawings into realistic views, so you can weigh up materials, light and form before the design is locked in."
        ]
      ]
    },
    "handled": {
      "heading": "Handled by ADA, start to finish",
      "items": [
        "Site analysis covering slope, orientation, access, overlays and setbacks",
        "Concept design that responds to your brief and the land",
        "Floor plans and elevations drawn clearly for owners and builders",
        "Options tested against light, cost and code requirements",
        "DA, CC and construction drawing sets ready for lodgement and pricing",
        "Compliance checks across NSW councils, LEPs, DCPs and the BCA"
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Common Project Types",
      "items": [
        "Dual occupancy: Two dwellings on one lot, planned to suit both households and council controls.",
        "New family homes: Houses shaped by the block, the aspect and how you live.",
        "Alterations and additions: Extensions that fit the existing structure and meet current rules.",
        "Secondary dwellings: Compact, well-planned granny flats for family or rental use.",
        "Townhouses and multi-dwelling housing: Small-scale developments designed to meet setbacks, density and parking requirements.",
        "Rural and acreage homes: Rural builds that deal with bushfire, access, wind and water.",
        "Industrial and warehouse buildings: Functional layouts for logistics, storage and light industry.",
        "Small commercial buildings: Practical premises for owners and developers who need approvals sorted early."
      ],
      "notes": []
    },
    "process": {
      "heading": "Our Complete Process",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "We study your site and brief, then sketch layouts that show what's possible. You see the big decisions early, before money goes into detail."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "We refine the preferred concept and test it against light, cost and council controls. You end up with a design you can approve knowing it holds up."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "We prepare DA, CC and construction drawings with the detail builders need. Clear drawings mean fewer questions on site."
        }
      ]
    },
    "why": {
      "heading": "Why Choose ADA Design",
      "items": [
        "In-house team: Design, documentation and council liaison sit under one roof.",
        "Site-led thinking: Every design begins with the land, not a template.",
        "No coordination gaps: One team carries your project from sketch to submission, so nothing falls between consultants.",
        "Drawings that get built: Builders get clear, buildable detail instead of guesswork."
      ],
      "notes": [
        [
          "Need to see the finished result before you commit? We also provide 3D rendering, prepare development applications and coordinate your consultants, so the whole job stays with one team. You can see how that plays out in our ",
          {
            "text": "McCormack Street industrial estate",
            "href": "/projects/10-mccormack-street-arndell-park-nsw-2148"
          },
          " at Arndell Park and the ",
          {
            "text": "modern family dual occupancy",
            "href": "/projects/16-showers-street-grantham-farm-nsw-2765"
          },
          " at Grantham Farm."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long do architectural design and documentation take?",
        "answer": "It depends on size, site constraints and how quickly decisions are made. A simple alteration moves faster than a dual occupancy on a sloping or overlay-affected lot. We'll give you a realistic program after reviewing your brief and site. Council assessment time sits outside our control and varies between councils."
      },
      {
        "question": "What affects the cost of architectural design services?",
        "answer": "The cost of architectural design services depends on the project's size, complexity and site conditions. Bushfire, flooding, heritage or steep slopes add work, as does the level of detail your builder needs. We don't publish exact prices because every site differs. Send us your brief and we'll outline fees after a review."
      },
      {
        "question": "Do you handle DA and CC approval?",
        "answer": "Yes. We prepare the drawings and supporting documents for your development application and respond to council requests for information. Once the DA is approved, we document the construction certificate set. Approval itself rests with council or your certifier, but a well-prepared submission helps avoid delays."
      },
      {
        "question": "What's included in the drawings?",
        "answer": "Usually site plans, floor plans, elevations, sections and construction details, plus the schedules your builder and certifier need. Scope depends on whether you need DA drawings only or a full construction set. We'll confirm exactly what's included before work starts."
      }
    ],
    "finalCta": {
      "heading": "Ready to talk about your site?",
      "text": "Tell us about your land and what you want to build. We'll explain your options and the next steps.",
      "button": "Request a consultation",
      "phone": "Phone: 0431 231 255"
    }
  },
  "3d-rendering": {
    "metaTitle": "3D Architectural Rendering Services Sydney | ADA Design",
    "metaDescription": "3D architectural rendering services in Sydney. Photorealistic renders made in-house with your design. Call us now or book a meeting.",
    "h1": "3D Architectural Rendering Services in Sydney",
    "tagline": "See it built before it's built.",
    "intro": "Our 3D architectural rendering services give you photorealistic exterior and interior views while the design is still on the table. We produce them in-house, alongside the plans, so you can judge materials, form and light with confidence and present the project clearly to councils, buyers and stakeholders.",
    "heroCta": "Enquire about 3D rendering",
    "covers": {
      "heading": "What our 3D architectural rendering services cover",
      "paragraphs": [
        [
          "Rendering is where a set of drawings becomes something you can judge. You see the materials, the form and how the building sits on its site, well before anyone breaks ground. For many clients, it's the moment the brief turns into a decision."
        ],
        [
          "We run this as an architectural 3D rendering service in Sydney that sits inside the design process. The same team that draws your plans produces the renders, so the image matches the documentation set. That helps with council submissions, marketing and the choices you make along the way."
        ],
        [
          "A clear render helps you explain your proposal, but council still needs compliant drawings and reports. Through our ",
          {
            "text": "development application services",
            "href": "/services/development-applications"
          },
          ", we prepare the submission so the images and documents present the same design."
        ]
      ]
    },
    "handled": {
      "heading": "ADA Takes Care of Every Step",
      "items": [
        "Site analysis covering slope, orientation, overlays and setbacks",
        "Concept design built around your brief",
        "Floor plans and elevations drawn by the same team",
        "Design options tested against light, cost and code",
        "DA, CC and construction documentation sets prepared for submission",
        "Compliance across Sydney and surrounding NSW councils"
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Common project types we work on",
      "items": [
        "New homes: Single dwellings designed around slope, orientation and aspect.",
        "Dual occupancy design: Two dwellings on one lot, planned for privacy, access and council controls.",
        "Secondary dwellings: Granny flats and family suites that sit well beside the main house.",
        "Townhouses: Attached dwellings with consistent materials and a clear streetscape presence.",
        "Multi-dwelling projects: Larger residential schemes where massing and setbacks need testing early.",
        "Rural and acreage homes: Houses placed to suit the landscape, views and access.",
        "Industrial and commercial developments: Commercial architectural 3D rendering for buildings that need clear approval and marketing imagery."
      ],
      "notes": []
    },
    "process": {
      "heading": "Our process, step by step",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "We start with your site and your brief. Slope, orientation and council controls shape the first ideas, so nothing gets drawn in a vacuum."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "Form and layout are resolved, materials are selected and the photorealistic views are produced. We review them with you and adjust before anything moves on."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "The agreed design becomes the drawing set for DA, CC and construction. The building in the render is the building on the page."
        }
      ]
    },
    "why": {
      "heading": "Why choose ADA Design for architectural rendering",
      "items": [
        "One team, start to finish. The people who design your building also document and render it, so drawings and images always agree.",
        "Site-led from day one. We look at slope, aspect and overlays before we put a line on paper.",
        "No gaps between stages. Design, documentation and council liaison stay with the same people, so nothing gets lost in a handover.",
        "Decisions made earlier. You judge materials and light in the render, before documentation begins."
      ],
      "notes": [
        [
          "Our 3D rendering work often runs alongside development applications and consultant coordination, ensuring approvals and specialist input remain aligned with one cohesive design. This keeps the drawings, renders and council paperwork consistent throughout the process. See how this approach comes together in our ",
          {
            "text": "dual living estate in Georges Hall",
            "href": "/projects/5-hervey-street-georges-hall-nsw-2198"
          },
          ", alongside our in-house designed ",
          {
            "text": "secondary residence at Kingswood",
            "href": "/projects/8-lucy-street-kingswood"
          },
          "."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long do 3D architectural renders take?",
        "answer": "Timing depends on the size of the project and how many views you need. Because we produce renders during schematic design, they run alongside the plans rather than after them. Once we've seen your site and brief, we'll give you a realistic schedule, including time for your review and adjustments."
      },
      {
        "question": "What affects the cost of 3D architectural rendering services?",
        "answer": "Cost depends on the number of views, the mix of exterior and interior images, and how complex the building and site are. Our 3D architectural rendering services are scoped alongside the design, so the figure reflects your actual project. Send us your site details and we'll outline what's involved."
      },
      {
        "question": "Do I need a DA or CC, and can renders support council approval?",
        "answer": "Many new builds need a development application (DA), then a construction certificate (CC) before work starts. Renders help councils and neighbours read the design, but approval rests on drawings that meet your council's LEP, DCP and the BCA. We prepare both, so they match."
      },
      {
        "question": "What's included in the drawings and renders?",
        "answer": "You get exterior and interior renders of key spaces, with materials and finishes selected, plus imagery suitable for approvals and marketing. Where we also handle design, the documentation set covers floor plans, elevations, and DA, CC and construction drawings. The render and the drawings come from the same team, so they stay consistent."
      }
    ],
    "finalCta": {
      "heading": "Talk to us about your project",
      "text": "Tell us about your site and what you're planning. We'll let you know how ADA Design can help and what the next step looks like.",
      "button": "Start an enquiry",
      "phone": "Phone: 0431 231 255"
    }
  },
  "development-applications": {
    "metaTitle": "Development Application Sydney & NSW | ADA Design",
    "metaDescription": "Get expert development application services in Sydney. From initial design to council approval, ADA Design manages the process. Call us to discuss your project.",
    "h1": "Council Approval and Development Applications in Sydney",
    "tagline": "Designed for your site, managed through to consent.",
    "intro": "ADA Design prepares and manages development applications for homes, townhouses and industrial sites across Sydney and surrounding NSW councils. We design against your site's planning controls, lodge the submission and handle council's questions until consent is issued. You deal with one team from first sketch to determination.",
    "heroCta": "Enquire about this service",
    "covers": {
      "heading": "What our development applications service covers",
      "paragraphs": [
        [
          "A development application (DA) asks your local council, or another consent authority, for permission to carry out development. It's assessed against the local environmental plan (LEP), the development control plan (DCP) and any other planning controls that apply to your land. For any development application in NSW, getting that right early saves a lot of back and forth."
        ],
        [
          "We design and document with those controls in mind. Then we coordinate the consultant reports council requires, lodge the application and handle requests for information (RFIs) through to consent. It's the part of a build most people find daunting, so we keep it simple for you."
        ],
        [
          "Not every project needs to go through a full DA. If your site and design meet the NSW code standards, a ",
          {
            "text": "complying development certificate",
            "href": "/services/complying-development-certificates"
          },
          " can cover planning and construction approval in one step."
        ]
      ]
    },
    "handled": {
      "heading": "Your Project From Start to Completion",
      "items": [
        "Site analysis covering slope, orientation, overlays and setbacks",
        "Concept design shaped by your brief and the land",
        "Floor plans and elevations drawn for council assessment",
        "Options tested against light, cost and code before you commit",
        "DA, CC and construction sets prepared in-house",
        "Compliance checked across NSW councils, LEPs and DCPs"
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Projects we prepare development applications for",
      "items": [
        "Single and double-storey dwellings: Family homes planned around slope, orientation and street setbacks.",
        "Dual occupancy: Dual occupancy design for two dwellings on one lot, with privacy and parking resolved.",
        "Multi-dwelling townhouses: Medium-density layouts that balance yield, outlook and landscaped area.",
        "Industrial developments: Warehouses and units sized for operations, loading and council requirements.",
        "Rural dwellings: Homes on larger holdings, with access, servicing and bushfire considered early.",
        "Alterations and additions: Extensions that respect the existing home, your neighbours and any overlays.",
        "Demolition and rebuilds: New homes on existing lots, with demolition included in the application."
      ],
      "notes": []
    },
    "process": {
      "heading": "Our development application process",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "We study your site and draft a layout against the LEP and DCP. You see early on how the land, your brief and the controls fit together."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "We refine the plans and elevations, testing options for light, cost and code. You choose a direction before detailed drawing begins."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "We assemble the DA drawings and consultant reports, lodge with council and answer RFIs. You have one point of contact through to consent."
        }
      ]
    },
    "why": {
      "heading": "Why homeowners, builders and developers choose ADA Design",
      "items": [
        "One in-house team handles design, documentation and council liaison.",
        "Drawings never get passed between separate firms, so details don't get lost.",
        "Sydney development applications turn on site detail, so we start with slope, orientation, overlays and setbacks.",
        "You get one contact for council questions and RFIs, from lodgement to consent."
      ],
      "notes": [
        [
          "Our ",
          {
            "text": "contemporary family residence in St Marys",
            "href": "/projects/53-marsden-road-st-marys-nsw-2760"
          },
          " shows the kind of family homes we design. Many clients pair development applications with 3D rendering, so council and neighbours can see the proposal before anything is built. We also handle consultant coordination for the reports your submission relies on. For a different style, see our ",
          {
            "text": "modern classical double-storey in Blacktown",
            "href": "/projects/lot-21-road-no-1-blacktown"
          },
          "."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long does a development application take in NSW?",
        "answer": "It depends on the project, the council and how complete the submission is. Design and documentation come first, then lodgement and assessment. RFIs can add time. Well-prepared drawings and reports, checked against the LEP and DCP, help keep assessment moving. We'll give you a realistic timeline once we've reviewed your site."
      },
      {
        "question": "What affects the cost of a development application in Sydney?",
        "answer": "Cost depends on the size and complexity of the project, site constraints such as slope, bushfire or heritage overlays, and the consultant reports council requires. Each council also sets its own lodgement fees. After reviewing your site and brief, we'll outline what's involved so you know what to budget for."
      },
      {
        "question": "How does council approval work, DA versus CC?",
        "answer": "Development applications and construction certificates do different jobs. A DA is council's consent to carry out the development. A construction certificate (CC) follows, confirming your detailed plans comply with the BCA and the consent conditions. Some smaller projects suit a complying development certificate (CDC) instead."
      },
      {
        "question": "What's included in the drawings?",
        "answer": "A DA set usually includes a site analysis, floor plans, elevations, sections and shadow diagrams, drawn to suit council's controls. We coordinate the consultant reports lodgement requires. Construction documentation comes after consent, so your builder can price and build from detailed drawings."
      }
    ],
    "finalCta": {
      "heading": "Talk to us about your project",
      "text": "Tell us about your site and what you have in mind. We'll explain how we can help and what happens next.",
      "button": "Start an enquiry",
      "phone": "Phone: 0431 231 255"
    }
  },
  "complying-development-certificates": {
    "metaTitle": "Complying Development Certificate Sydney | ADA Design",
    "metaDescription": "Complying development certificate NSW by ADA Design. We check your site, design to the code and liaise with certifiers. Get started today.",
    "h1": "Complying Development Certificate Design and Approval",
    "tagline": "Check the code first. Design second.",
    "intro": "A complying development certificate lets you avoid a full development application when your project meets the NSW code standards. ADA Design is a Sydney architecture and building design practice. We check your site first, design to the numbers in the code, and prepare drawings your certifier can approve without repeated back-and-forth.",
    "heroCta": "Check My Site",
    "covers": {
      "heading": "What does a complying development certificate involve?",
      "paragraphs": [
        [
          "A complying development certificate in NSW is a combined planning and construction approval for projects that meet fixed standards for height, setbacks, floor area and landscaping. A council or accredited private certifier issues it, so there's no merit assessment like you'd get with a full DA."
        ],
        [
          "Sydney lots vary widely. Slope, lot width, bushfire, flood and heritage controls in your local LEP can rule this pathway in or out. We run the site analysis first, so you know where you stand before paying for full drawings."
        ],
        [
          "Already have a DA consent and want to change the design? A CDC isn’t the way to amend it. Our ",
          {
            "text": "Section 4.55 modification services",
            "href": "/services/section-4-55-modifications"
          },
          " help you update the existing consent so your drawings match what you plan to build."
        ]
      ]
    },
    "handled": {
      "heading": "ADA Manages Every Step of the Process",
      "items": [
        "Site analysis covering zoning, slope, bushfire, flood and heritage eligibility checks",
        "Concept design shaped by your brief and the code envelope",
        "Floor plans and elevations drawn to code setbacks, height and landscaping limits",
        "Design options tested against light, cost and code compliance",
        "CDC, DA and construction sets prepared for your certifier or council",
        "Compliance checked against the Codes SEPP, your LEP and the BCA"
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Common Project Types",
      "items": [
        "Single-storey homes: Flat or gently sloping lots where setbacks and landscaping are the main limits.",
        "Double-storey homes: Height, overshadowing and side setbacks checked before the first plan is drawn.",
        "Dual occupancy: Two dwellings on one lot, with lot width, parking and privacy tested early.",
        "Secondary dwellings: Granny flats sized and sited to the limits that apply to your lot.",
        "Rural and acreage homes: Bushfire, access, services and land size checked against the Rural Housing Code.",
        "Second-storey additions and extensions: Work that meets the code without breaching boundary or height standards.",
        "Knockdown rebuilds: New homes on existing lots, with demolition and site constraints planned in.",
        "Garages, carports and decks: Smaller structures that often qualify under the General Development Code."
      ],
      "notes": [
        [
          "Eligibility depends on your zone, lot size, overlays and the code in force when the application is lodged."
        ]
      ]
    },
    "process": {
      "heading": "Our Process (Step by Step)",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "We confirm your land is eligible by checking zoning, your 10.7 planning certificate, lot size, and bushfire and flood mapping. Then we sketch layouts inside the code envelope, so you don't fall for a design that can't be approved this way."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "We test the design against the numbers: height, setbacks, floor area, landscaped area, private open space, and cut and fill. If one standard is breached, we adjust the design or tell you straight away that a DA is the better route."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "We prepare the CDC drawing set, BASIX inputs and consultant reports for lodgement with your certifier, then answer their queries. Your builder prices from construction details that match the approved plans, which keeps variations down on site."
        }
      ]
    },
    "why": {
      "heading": "Why Choose ADA Design?",
      "items": [
        "Eligibility checked before design: We confirm zoning, overlays and lot constraints first, so you don't pay for drawings that can't qualify.",
        "Designed to the code numbers: Setbacks, height and landscaped area are built in from the first sketch.",
        "One team, no gaps: The architects who design your home also document it and respond to certifier questions.",
        "A fallback plan: If your site falls outside the code, the same team moves straight to a development application."
      ],
      "notes": [
        [
          "Our ",
          {
            "text": "modern single-storey home at Grantham Farm",
            "href": "/projects/27-david-street-grantham-farm-nsw-2765"
          },
          " shows how we design to a site. If your lot falls outside the code, we prepare a development application instead, and we can add 3D rendering so you can judge materials and light before approval. We also coordinate surveyors, engineers and bushfire consultants. For a dual-living example, see the ",
          {
            "text": "Dexter Residence in Lochinvar",
            "href": "/projects/12-dexter-road-lochinvar-nsw-2321"
          },
          "."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long does a complying development certificate take in NSW?",
        "answer": "Once a complete application reaches the certifier, a CDC is usually determined faster than a DA. The longer part is upfront work: site analysis, design, BASIX and consultant reports such as survey or bushfire assessment. Missing or non-compliant documents are a common cause of delay, so we check the package before it's lodged."
      },
      {
        "question": "What affects the cost of a CDC design and approval?",
        "answer": "Cost depends on project size, site complexity and the reports required. A sloping or bushfire-prone lot needs more investigation than a flat one. Budget separately for certifier fees, council or state fees, BASIX and consultants such as surveyors and engineers. We scope your project and explain our fees before you commit."
      },
      {
        "question": "Do I need a DA or a complying development certificate?",
        "answer": "A DA is assessed by council on merit and then needs a construction certificate. A complying development certificate is issued by council or a private certifier when your project meets every code standard, and it covers planning and construction approval together. Council DCPs don't apply to a CDC, but one breached standard sends you back to the DA pathway."
      },
      {
        "question": "What drawings are included in a CDC application?",
        "answer": "A typical set includes a site plan, floor plans, elevations, sections, a compliance table showing setbacks, height and landscaped area, and construction details. Survey, structural and BASIX reports are coordinated as needed. We confirm the exact list when we scope your project."
      }
    ],
    "finalCta": {
      "heading": "Not Sure Your Site Qualifies for a CDC?",
      "text": "Send us your address and what you want to build. We'll check zoning, overlays and the code, then tell you which approval pathway fits.",
      "button": "Request a Site Check",
      "phone": "Phone: 0431 231 255"
    }
  },
  "section-4-55-modifications": {
    "metaTitle": "Section 4.55 Modifications Services Sydney | ADA Design",
    "metaDescription": "Get Section 4.55 Modification Services across Sydney & NSW. ADA Design manages modification applications and council submissions. Call us now!",
    "h1": "Section 4.55 Modification Services for Development Consent Changes",
    "tagline": "Changing an approved DA, the right way.",
    "intro": "Need to change an approved DA? Our Section 4.55 Modification Services cover the whole job, from reviewing your consent to lodging the application and dealing with council. We work with homeowners, builders, developers and rural landholders across Sydney and surrounding NSW councils, so the result matches the building you have in mind.",
    "heroCta": "Enquire about this service",
    "covers": {
      "heading": "What our Section 4.55 Modification Services cover",
      "paragraphs": [
        [
          "Section 4.55 of the Environmental Planning and Assessment Act 1979 lets you modify an existing development consent instead of starting a new application. A section 4.55 modification suits changes that come from a revised brief, a shift in budget, construction requirements, or a condition of consent that needs adjusting."
        ],
        [
          "We review the approved plans and conditions, document the proposed changes clearly and prepare the application for council. We liaise with council throughout, so the modified consent reflects what you actually intend to build."
        ],
        [
          "Sometimes a review of the approved plans shows that work on site was done without the required approval. In that case, you may also need a ",
          {
            "text": "building information certificate",
            "href": "/services/building-information-certificates"
          },
          " to address the status of those existing works with council."
        ]
      ]
    },
    "handled": {
      "heading": "Complete Project Coordination Under One Roof",
      "items": [
        "Slope, orientation, setbacks and overlays checked against your consent.",
        "Concept design for the changes you want, built on the approved scheme.",
        "Floor plans and elevations updated to show every proposed change.",
        "Options tested against light, cost and code before anything is lodged.",
        "DA, CC and construction documentation sets prepared for the modified consent.",
        "Compliance checked against LEP, DCP and BCA requirements across NSW councils."
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Our Project Experience Across Different Developments",
      "items": [
        "Approved residential homes: changes to layout, footprint or finishes after consent has been granted.",
        "Dual occupancy: adjusting an approved dual occupancy design when the brief or budget shifts.",
        "Townhouses: amending approved townhouse and multi-dwelling schemes.",
        "Industrial buildings: modifying approved industrial projects once construction needs become clear.",
        "Rural and acreage homes: updating approved dwellings on larger landholdings.",
        "Alterations and additions: changing approved extensions before or during construction.",
        "Conditions of consent: adjusting a condition that no longer suits the build."
      ],
      "notes": []
    },
    "process": {
      "heading": "Our Approach to Every Project",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "We review your approved plans and conditions against the changes you need. You find out early what the consent already allows and what has to change."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "Modified drawings take shape and get tested against light, cost and code. You see the options before anything goes to council."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "We prepare the modified drawings and the application, then lodge it and manage it with council through determination. You get a clear set of documents that the builder can work from."
        }
      ]
    },
    "why": {
      "heading": "What Sets ADA Design Apart",
      "items": [
        "Everything happens in-house, from design and documentation to council liaison.",
        "Slope, orientation, overlays and setbacks inform every change we propose.",
        "One team follows your project from the first review through to determination.",
        "Drawings, application and council responses all say the same thing, so there are no coordination gaps."
      ],
      "notes": [
        [
          "Our ",
          {
            "text": "modern acreage home in Maraylya",
            "href": "/projects/7-zed-place-maraylya-nsw-2765"
          },
          " is a good example of how we let the site lead the design. Modifications often sit alongside other work, so we also offer 3D rendering, development applications and consultant coordination. For something more compact, the ",
          {
            "text": "contemporary townhouse collection in Seven Hills",
            "href": "/projects/66-68-hope-street-seven-hills-nsw-2147"
          },
          " shows how we handle multiple dwellings on one site."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long does a modification application take?",
        "answer": "It depends on how big the change is and how your council is running. We need time to review your consent, prepare the drawings and lodge the application. Council then assesses it and may issue a request for information. Simple changes generally move faster than ones that touch setbacks, height or conditions."
      },
      {
        "question": "What affects the cost of a 4.55 modification?",
        "answer": "Cost depends on the scope of changes, the number of drawings affected, the complexity of the site and whether specialist consultants need to update their reports. Council fees also apply and vary between councils. We can't give a fair figure without seeing your approved plans and consent, so send them through and we'll scope it with you."
      },
      {
        "question": "Do I need council approval to change an approved DA?",
        "answer": "Yes. Council, as the consent authority in most cases, must approve a modification before you build the changes. Our Section 4.55 Modifications Services cover preparing the application and answering council's questions. Your construction certificate (CC) then needs to match the modified consent."
      },
      {
        "question": "What's included in the drawings?",
        "answer": "Typically, floor plans, elevations and sections showing the proposed changes, plus a site plan and any updated documents council needs. We also prepare the application itself, explaining what's changing compared with the approved consent. If you're heading to construction, we can extend this to full construction documentation."
      }
    ],
    "finalCta": {
      "heading": "Talk to us about your project.",
      "text": "Tell us about your site and what you're planning. We'll let you know how ADA Design can help and what the next step looks like.",
      "button": "Start an enquiry",
      "phone": "Phone: 0431 231 255"
    }
  },
  "building-information-certificates": {
    "metaTitle": "Building Information Certificate Services | ADA Design",
    "metaDescription": "Building information certificate services in NSW. We document existing works, prepare council drawings and guide you through the application process.",
    "h1": "Building Information Certificate Services From Application to Approval",
    "tagline": "Clear answers about where your property stands.",
    "intro": "Buying, selling, or living with building works council never signed off? Our building information certificate services help you sort out the paperwork. We document what's on site, prepare the drawings council needs, and guide your application through to a clear outcome. That gives you peace of mind about your property's status.",
    "heroCta": "Enquire about this service",
    "covers": {
      "heading": "How We Assist With Building Information Certificates",
      "paragraphs": [
        [
          "A building information certificate (BIC) is issued by council and relates to the building works on a property. People usually seek one when buying or selling, or when works were built without the required approvals and need regularising."
        ],
        [
          "Our role sits on the documentation side of building certification services. We document the existing works, prepare the drawings and information your council requires, and coordinate consultant input where needed. Then we guide you through the application, so your property's status is resolved."
        ],
        [
          "Once the existing works are sorted, you might be ready to extend or improve your home. Some residential projects need ",
          {
            "text": "BASIX certificates",
            "href": "/services/basix-certificates"
          },
          " before approval, so it’s worth checking water, energy and thermal requirements while you plan."
        ]
      ]
    },
    "handled": {
      "heading": "Your Application Managed From Beginning to End",
      "items": [
        "We document the existing building works on your property.",
        "Drawings and information are prepared for council.",
        "Consultant input is coordinated where it's required.",
        "You're guided through the BIC application from start to finish."
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Projects Covered by Our Certificate Services",
      "items": [
        "Properties being bought: Know the status of existing building works before you commit.",
        "Properties being sold: Resolve open questions about past works before they slow a sale.",
        "Unapproved building works: Works built without the required approvals, documented and regularised.",
        "Unauthorised additions: Extensions or alterations to a house that council hasn't signed off.",
        "Existing dwellings: Older homes where the approved plans and the built result don't match.",
        "Granny flats: Secondary dwellings that were built without the necessary paperwork.",
        "Outbuildings: Sheds, studios and similar structures sitting on your site without approval.",
        "Rural and acreage properties: Larger landholdings with older buildings that need their status clarified."
      ],
      "notes": []
    },
    "process": {
      "heading": "How We Handle Each Stage of Your Application",
      "steps": [
        {
          "title": "Step 01: Inspect",
          "detail": "We visit the site and document the existing works. You get a clear picture of what's there before anything goes to council."
        },
        {
          "title": "Step 02: Prepare",
          "detail": "We prepare the drawings and supporting information council needs. Consultant input is coordinated where your site requires it."
        },
        {
          "title": "Step 03: Resolve",
          "detail": "We guide the application through council. The aim is a clear outcome and a settled property status."
        }
      ]
    },
    "why": {
      "heading": "What Sets ADA Design Apart",
      "items": [
        "In-house from start to finish. Inspection, drawings and council liaison all sit within one team.",
        "Site-led. Your property is documented as it actually stands, not as old plans suggest it should.",
        "No coordination gaps. Nothing gets lost between design, documentation and council, because the same people handle each stage.",
        "Local knowledge. We work across Sydney and surrounding NSW councils, and we understand the LEP, DCP and BCA requirements that shape each application."
      ],
      "notes": [
        [
          "A BIC often sits alongside other work. We also handle development applications, consultant coordination and 3D rendering, so a site can move from clearing up the past to designing what's next. You can see how we approach a site in the ",
          {
            "text": "Ashbourne Residence at Londonderry",
            "href": "/projects/32-34-torkington-road-londonderry-nsw-2753"
          },
          "."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long does the building information certificate process take?",
        "answer": "It depends on how much needs documenting, whether consultants are involved, and how quickly your council assesses the application. A single outbuilding is usually simpler than a house with several unapproved additions. After reviewing your site and the works, we'll outline the steps and give you a realistic sense of timing."
      },
      {
        "question": "What affects the cost of building information certificate services?",
        "answer": "The cost of building information certificate services depends on the size and number of buildings, how much needs documenting, whether consultants are required, and your council's fees, which vary between councils. We'll scope the work once we understand your property, so you know what's involved before you commit."
      },
      {
        "question": "Do I need a DA or CC as well as a BIC?",
        "answer": "A BIC is issued by council and is a separate process from a development application or construction certificate. Whether you also need a DA or CC depends on the works and your council's requirements. We'll check this early, then guide you through the right application for your situation."
      },
      {
        "question": "What's included in the drawings?",
        "answer": "We document the existing building works and prepare the drawings and supporting information your council requires. Where the application needs it, we coordinate consultant input as well. You get a clear set of documents that shows what's on site, ready to support your application."
      }
    ],
    "finalCta": {
      "heading": "Get Professional Guidance for Your Project",
      "text": "Tell us about your site and what you're planning. We'll let you know how we can help and what the next step looks like.",
      "button": "Start an enquiry",
      "phone": "Or call 0431 231 255"
    }
  },
  "basix-certificates": {
    "metaTitle": "BASIX Certificate Services Sydney NSW | ADA Design",
    "metaDescription": "BASIX Certificate Services Sydney. ADA Design prepares BASIX certificates for NSW homes, integrating requirements into your design.",
    "h1": "BASIX Certificate Services for New Homes and Renovations",
    "tagline": "Sustainability, designed in from the start.",
    "intro": "ADA Design builds BASIX into your plans from the first sketch. Our BASIX certificate services cover homes across Sydney and surrounding NSW councils, so water, energy and thermal comfort targets are met without last-minute redesign. Your drawings and certificate line up at lodgement.",
    "heroCta": "Enquire about this service",
    "covers": {
      "heading": "How We Assist With BASIX Certification",
      "paragraphs": [
        [
          "BASIX, the Building Sustainability Index, is a NSW planning requirement for residential development. A BASIX certificate sets out the water, energy and thermal performance commitments your project must meet, and it forms part of the documentation lodged for approval."
        ],
        [
          "That's why we treat BASIX certificates in NSW as part of the design, not a box to tick at the end. Orientation, glazing, shading and services all shift the result. We weigh them early, then coordinate with the BASIX and energy assessors so the commitments are reflected accurately in the approval and construction drawings."
        ],
        [
          "Meeting BASIX targets is much easier when they shape the design from day one. Our ",
          {
            "text": "architectural design services",
            "href": "/services/architectural-design"
          },
          " consider orientation, glazing and shading early, which helps you avoid costly redraws later."
        ]
      ]
    },
    "handled": {
      "heading": "Your BASIX Application Managed From Start to Completion",
      "items": [
        "Site analysis covering orientation, slope, overlays and neighbouring buildings",
        "Concept design that settles glazing, shading and layout early",
        "Floor plans and elevations drawn to suit your lot",
        "Design options tested against light, cost and code",
        "DA, CC and construction sets with BASIX commitments included",
        "Compliance checked against Sydney and wider NSW council requirements"
      ],
      "notes": []
    },
    "projectTypes": {
      "heading": "Projects Covered by Our BASIX Services",
      "items": [
        "New single and double storey dwellings: Full homes designed around the lot, with BASIX considered from day one.",
        "Dual occupancy: Two dwellings on one site, each needing its own commitments to stack up.",
        "Granny flats and secondary dwellings: Smaller builds that still need sustainability commitments documented.",
        "Multi-dwelling townhouses: Repeated layouts where orientation and shading vary unit by unit.",
        "Knockdown rebuilds: New homes on existing suburban lots, designed around what's next door.",
        "Rural and acreage homes: Larger sites where siting and aspect give you real options.",
        "Alterations and additions: Extensions that need to work with the existing house and its orientation.",
        "Builder and developer projects: Documentation sets that stay consistent from approval to construction."
      ],
      "notes": []
    },
    "process": {
      "heading": "Our Approach to BASIX Certificate Preparation",
      "steps": [
        {
          "title": "Step 01: Concept",
          "detail": "Orientation, glazing and shading are considered from the outset. Early decisions reduce the chance of redesign once the assessment runs."
        },
        {
          "title": "Step 02: Schematic",
          "detail": "We coordinate the BASIX and energy assessment with the assessor. You see how the design performs before the drawings are locked in."
        },
        {
          "title": "Step 03: Documentation",
          "detail": "The commitments are carried into the approval and construction sets. Council, certifier and builder all work from the same information."
        }
      ]
    },
    "why": {
      "heading": "Why Clients Work With ADA Design",
      "items": [
        "Design, documentation and council liaison sit with one in-house team.",
        "There are no coordination gaps between the architect, the drawings and the BASIX commitments.",
        "Site-led thinking shapes orientation, glazing and shading before anything is drawn up.",
        "Your certificate and drawings stay consistent from approval through to construction."
      ],
      "notes": [
        [
          "Every BASIX job we take on starts with the site, not a stock plan. You can see that approach in ",
          {
            "text": "the Blacktown double-storey home",
            "href": "/projects/lot-21-road-no-1-blacktown"
          },
          ". BASIX usually sits alongside a development application, and we can add 3D rendering and consultant coordination when the job needs it. For a different scale, have a look at ",
          {
            "text": "the single-storey dwelling at Riverstone",
            "href": "/projects/33a-hunter-street-riverstone-nsw-2765"
          },
          "."
        ]
      ]
    },
    "faqHeading": "FAQs",
    "faqs": [
      {
        "question": "How long does a BASIX certificate take?",
        "answer": "It depends on how settled your design is. BASIX runs against a reasonably resolved set of plans, so it usually follows concept and schematic design. Because we consider orientation, glazing and shading early, there are fewer changes to chase later. Assessor workload and council requests can also affect timing."
      },
      {
        "question": "What affects the cost of BASIX certificate services?",
        "answer": "The cost of BASIX certificate services depends on the size and type of dwelling, how many dwellings are on the site, and how much the design must change to meet the targets. A dual occupancy involves more work than a single home. Send us your site details and we'll explain what applies."
      },
      {
        "question": "Do I need BASIX for council approval (DA, CDC or CC)?",
        "answer": "Yes. A BASIX certificate forms part of the documentation lodged for approval, so we include it in DA and CDC submissions. The commitments then carry into your construction drawings. Council LEP and DCP controls apply separately, so we check those alongside the sustainability targets before lodging."
      },
      {
        "question": "What's included in the drawings?",
        "answer": "You get floor plans, elevations and construction sets, with the BASIX commitments for water, energy and thermal comfort shown on them. That covers items the certificate relies on, such as glazing, shading and services. The drawings match the certificate, so your certifier and builder work from the same information."
      }
    ],
    "finalCta": {
      "heading": "Plan Your Next Steps",
      "text": "Tell us about your site and what you're planning. We'll let you know how ADA Design can help and what the next step looks like.",
      "button": "Start an enquiry",
      "phone": "Phone: 0431 231 255"
    }
  }
};

export function getServiceContent(slug: string): ServiceContent | undefined {
  return serviceContent[slug];
}
