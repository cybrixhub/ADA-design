// Approved JSON-LD for the 7 document-based service pages: Service +
// BreadcrumbList + FAQPage in one @graph per page. Copied verbatim from
// ada-design-service-schemas.md; the FAQ text matches each page's visible FAQs.
export const serviceSchemas: Record<string, object> = {
  "architectural-design": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/architectural-design#service",
        "name": "Architectural Design & Documentation",
        "serviceType": "Architectural design services",
        "description": "Architectural design services in Sydney and NSW, from site analysis and concept design to council-ready DA, CC and construction drawings, delivered by one in-house team.",
        "url": "https://adadesign.com.au/services/architectural-design",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/architectural-design#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Architectural Design & Documentation",
            "item": "https://adadesign.com.au/services/architectural-design"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/architectural-design#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long do architectural design and documentation take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on size, site constraints and how quickly decisions are made. A simple alteration moves faster than a dual occupancy on a sloping or overlay-affected lot. We'll give you a realistic program after reviewing your brief and site. Council assessment time sits outside our control and varies between councils."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of architectural design services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of architectural design services depends on the project's size, complexity and site conditions. Bushfire, flooding, heritage or steep slopes add work, as does the level of detail your builder needs. We don't publish exact prices because every site differs. Send us your brief and we'll outline fees after a review."
            }
          },
          {
            "@type": "Question",
            "name": "Do you handle DA and CC approval?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We prepare the drawings and supporting documents for your development application and respond to council requests for information. Once the DA is approved, we document the construction certificate set. Approval itself rests with council or your certifier, but a well-prepared submission helps avoid delays."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Usually site plans, floor plans, elevations, sections and construction details, plus the schedules your builder and certifier need. Scope depends on whether you need DA drawings only or a full construction set. We'll confirm exactly what's included before work starts."
            }
          }
        ]
      }
    ]
  },
  "3d-rendering": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/3d-rendering#service",
        "name": "3D Architectural Rendering",
        "serviceType": "3D architectural rendering",
        "description": "3D architectural rendering services in Sydney and NSW. Photorealistic exterior and interior renders produced in-house alongside the design, for council approvals, marketing and sales.",
        "url": "https://adadesign.com.au/services/3d-rendering",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/3d-rendering#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "3D Architectural Rendering",
            "item": "https://adadesign.com.au/services/3d-rendering"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/3d-rendering#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long do 3D architectural renders take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Timing depends on the size of the project and how many views you need. Because we produce renders during schematic design, they run alongside the plans rather than after them. Once we've seen your site and brief, we'll give you a realistic schedule, including time for your review and adjustments."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of 3D architectural rendering services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cost depends on the number of views, the mix of exterior and interior images, and how complex the building and site are. Our 3D architectural rendering services are scoped alongside the design, so the figure reflects your actual project. Send us your site details and we'll outline what's involved."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need a DA or CC, and can renders support council approval?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Many new builds need a development application (DA), then a construction certificate (CC) before work starts. Renders help councils and neighbours read the design, but approval rests on drawings that meet your council's LEP, DCP and the BCA. We prepare both, so they match."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings and renders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You get exterior and interior renders of key spaces, with materials and finishes selected, plus imagery suitable for approvals and marketing. Where we also handle design, the documentation set covers floor plans, elevations, and DA, CC and construction drawings. The render and the drawings come from the same team, so they stay consistent."
            }
          }
        ]
      }
    ]
  },
  "development-applications": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/development-applications#service",
        "name": "Development Applications (DA)",
        "serviceType": "Development application preparation and management",
        "description": "Development application services in Sydney and NSW. We design against your site's planning controls, lodge the submission and manage council RFIs through to consent.",
        "url": "https://adadesign.com.au/services/development-applications",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/development-applications#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Development Applications",
            "item": "https://adadesign.com.au/services/development-applications"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/development-applications#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does a development application take in NSW?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on the project, the council and how complete the submission is. Design and documentation come first, then lodgement and assessment. RFIs can add time. Well-prepared drawings and reports, checked against the LEP and DCP, help keep assessment moving. We'll give you a realistic timeline once we've reviewed your site."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of a development application in Sydney?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cost depends on the size and complexity of the project, site constraints such as slope, bushfire or heritage overlays, and the consultant reports council requires. Each council also sets its own lodgement fees. After reviewing your site and brief, we'll outline what's involved so you know what to budget for."
            }
          },
          {
            "@type": "Question",
            "name": "How does council approval work, DA versus CC?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Development applications and construction certificates do different jobs. A DA is council's consent to carry out the development. A construction certificate (CC) follows, confirming your detailed plans comply with the BCA and the consent conditions. Some smaller projects suit a complying development certificate (CDC) instead."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A DA set usually includes a site analysis, floor plans, elevations, sections and shadow diagrams, drawn to suit council's controls. We coordinate the consultant reports lodgement requires. Construction documentation comes after consent, so your builder can price and build from detailed drawings."
            }
          }
        ]
      }
    ]
  },
  "complying-development-certificates": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/complying-development-certificates#service",
        "name": "Complying Development Certificate Design and Approval",
        "serviceType": "Complying development certificate (CDC) design and approval",
        "description": "Complying development certificate design and approval in NSW. We check site eligibility first, design to the code standards and prepare drawings your certifier can approve.",
        "url": "https://adadesign.com.au/services/complying-development-certificates",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/complying-development-certificates#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Complying Development Certificates",
            "item": "https://adadesign.com.au/services/complying-development-certificates"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/complying-development-certificates#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does a complying development certificate take in NSW?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Once a complete application reaches the certifier, a CDC is usually determined faster than a DA. The longer part is upfront work: site analysis, design, BASIX and consultant reports such as survey or bushfire assessment. Missing or non-compliant documents are a common cause of delay, so we check the package before it's lodged."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of a CDC design and approval?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cost depends on project size, site complexity and the reports required. A sloping or bushfire-prone lot needs more investigation than a flat one. Budget separately for certifier fees, council or state fees, BASIX and consultants such as surveyors and engineers. We scope your project and explain our fees before you commit."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need a DA or a complying development certificate?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A DA is assessed by council on merit and then needs a construction certificate. A complying development certificate is issued by council or a private certifier when your project meets every code standard, and it covers planning and construction approval together. Council DCPs don't apply to a CDC, but one breached standard sends you back to the DA pathway."
            }
          },
          {
            "@type": "Question",
            "name": "What drawings are included in a CDC application?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A typical set includes a site plan, floor plans, elevations, sections, a compliance table showing setbacks, height and landscaped area, and construction details. Survey, structural and BASIX reports are coordinated as needed. We confirm the exact list when we scope your project."
            }
          }
        ]
      }
    ]
  },
  "section-4-55-modifications": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/section-4-55-modifications#service",
        "name": "Section 4.55 Modifications",
        "serviceType": "Section 4.55 modification applications",
        "description": "Section 4.55 modification services across Sydney and NSW. We review your consent, document the changes, lodge the application and manage it with council through determination.",
        "url": "https://adadesign.com.au/services/section-4-55-modifications",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/section-4-55-modifications#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Section 4.55 Modifications",
            "item": "https://adadesign.com.au/services/section-4-55-modifications"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/section-4-55-modifications#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does a modification application take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on how big the change is and how your council is running. We need time to review your consent, prepare the drawings and lodge the application. Council then assesses it and may issue a request for information. Simple changes generally move faster than ones that touch setbacks, height or conditions."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of a 4.55 modification?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cost depends on the scope of changes, the number of drawings affected, the complexity of the site and whether specialist consultants need to update their reports. Council fees also apply and vary between councils. We can't give a fair figure without seeing your approved plans and consent, so send them through and we'll scope it with you."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need council approval to change an approved DA?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Council, as the consent authority in most cases, must approve a modification before you build the changes. Our Section 4.55 Modifications Services cover preparing the application and answering council's questions. Your construction certificate (CC) then needs to match the modified consent."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Typically, floor plans, elevations and sections showing the proposed changes, plus a site plan and any updated documents council needs. We also prepare the application itself, explaining what's changing compared with the approved consent. If you're heading to construction, we can extend this to full construction documentation."
            }
          }
        ]
      }
    ]
  },
  "building-information-certificates": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/building-information-certificates#service",
        "name": "Building Information Certificates (BIC)",
        "serviceType": "Building information certificate (BIC) applications",
        "description": "Guidance through the NSW Building Information Certificate process for property buyers, sellers and owners regularising unauthorised building works.",
        "url": "https://adadesign.com.au/services/building-information-certificates",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/building-information-certificates#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Building Information Certificates",
            "item": "https://adadesign.com.au/services/building-information-certificates"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/building-information-certificates#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does the building information certificate process take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on how much needs documenting, whether consultants are involved, and how quickly your council assesses the application. A single outbuilding is usually simpler than a house with several unapproved additions. After reviewing your site and the works, we'll outline the steps and give you a realistic sense of timing."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of building information certificate services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of building information certificate services depends on the size and number of buildings, how much needs documenting, whether consultants are required, and your council's fees, which vary between councils. We'll scope the work once we understand your property, so you know what's involved before you commit."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need a DA or CC as well as a BIC?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A BIC is issued by council and is a separate process from a development application or construction certificate. Whether you also need a DA or CC depends on the works and your council's requirements. We'll check this early, then guide you through the right application for your situation."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We document the existing building works and prepare the drawings and supporting information your council requires. Where the application needs it, we coordinate consultant input as well. You get a clear set of documents that shows what's on site, ready to support your application."
            }
          }
        ]
      }
    ]
  },
  "basix-certificates": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://adadesign.com.au/services/basix-certificates#service",
        "name": "BASIX Certificates",
        "serviceType": "BASIX certificate coordination",
        "description": "BASIX sustainability coordination for NSW residential projects, covering water efficiency, energy efficiency and thermal comfort commitments from early design.",
        "url": "https://adadesign.com.au/services/basix-certificates",
        "provider": {
          "@type": "Organization",
          "name": "ADA Design",
          "url": "https://adadesign.com.au/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://adadesign.com.au/services/basix-certificates#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://adadesign.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://adadesign.com.au/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "BASIX Certificates",
            "item": "https://adadesign.com.au/services/basix-certificates"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://adadesign.com.au/services/basix-certificates#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does a BASIX certificate take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on how settled your design is. BASIX runs against a reasonably resolved set of plans, so it usually follows concept and schematic design. Because we consider orientation, glazing and shading early, there are fewer changes to chase later. Assessor workload and council requests can also affect timing."
            }
          },
          {
            "@type": "Question",
            "name": "What affects the cost of BASIX certificate services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of BASIX certificate services depends on the size and type of dwelling, how many dwellings are on the site, and how much the design must change to meet the targets. A dual occupancy involves more work than a single home. Send us your site details and we'll explain what applies."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need BASIX for council approval (DA, CDC or CC)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. A BASIX certificate forms part of the documentation lodged for approval, so we include it in DA and CDC submissions. The commitments then carry into your construction drawings. Council LEP and DCP controls apply separately, so we check those alongside the sustainability targets before lodging."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in the drawings?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You get floor plans, elevations and construction sets, with the BASIX commitments for water, energy and thermal comfort shown on them. That covers items the certificate relies on, such as glazing, shading and services. The drawings match the certificate, so your certifier and builder work from the same information."
            }
          }
        ]
      }
    ]
  }
};

export function getServiceSchema(slug: string): object | undefined {
  return serviceSchemas[slug];
}
