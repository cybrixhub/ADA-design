import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedFadeIn from "@/components/AnimatedFadeIn";
import AnimatedHeading from "@/components/AnimatedHeading";
import { absoluteUrl, pageOpenGraph, pageTwitter } from "@/lib/site";

const path = "/about/denis-nobel";
const title = "Denis Nobel, Principal Architect Sydney | ADA Design";
const description =
  "Denis Nobel leads ADA Design in Sydney. NSW Registered Architect No. 12432, B.Arch, LEED AP BD+C, CDT, with over 13 years of experience.";

export const metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: pageOpenGraph(path, title, description),
  twitter: pageTwitter(title, description),
};

const LINKEDIN_URL = "https://linkedin.com/company/ada-design-nsw";

const credentials: { name: string; detail?: string }[] = [
  { name: "Registered Architect NSW", detail: "No. 12432" },
  { name: "Bachelor of Architecture (5 years)" },
  {
    name: "LEED AP BD+C",
    detail:
      "LEED Accredited Professional in Building Design and Construction. Green Business Certification Inc. (GBCI), a US-based organisation specialising in sustainable building certification, administers this credential.",
  },
  {
    name: "Construction Documents Technologist (CDT)",
    detail: "Construction Specifications Institute, USA",
  },
  { name: "13+ years of professional experience in Australia and overseas" },
];

export default function DenisNobelPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-bark relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 md:items-center">
            <AnimatedFadeIn className="md:col-span-5" y={20}>
              <div className="relative aspect-[4/5] overflow-hidden bg-linen group">
                <Image
                  src="/team/denis-nobel-portrait-enhanced.jpg"
                  alt="Portrait of Denis Nobel, Principal Architect at ADA Design"
                  fill
                  priority
                  quality={90}
                  sizes="(min-width: 1440px) 510px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </AnimatedFadeIn>

            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <AnimatedFadeIn delay={0.15}>
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <div className="w-5 h-px bg-sand/40" />
                  <p className="label-text text-sand/70">ADA Design</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedHeading
                as="h1"
                delay={0.25}
                className="font-serif text-display-xl text-off-white mb-5"
              >
                About{" "}<br />
                <em className="not-italic text-terracotta">Denis Nobel</em>
              </AnimatedHeading>
              <AnimatedFadeIn delay={0.35}>
                <p className="font-serif text-xl md:text-2xl font-light text-cream mb-8">
                  Principal Architect
                </p>
                <div className="border-y border-white/10 py-5 mb-8 space-y-2">
                  <p className="text-cream/80 font-light">B.Arch, LEED AP BD+C, CDT</p>
                  <p className="text-cream font-medium">NSW Registered Architect No. 12432</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedFadeIn delay={0.45}>
                <p className="text-cream/75 text-base lg:text-lg font-light leading-relaxed max-w-xl mb-10">
                  Denis Nobel leads ADA Design in Sydney. He brings over 13 years of experience working with architectural practices in Australia and overseas to his work with homeowners, developers and builders across NSW.
                </p>
                <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-x-8 gap-y-6">
                  <Link href="/contact" className="btn-primary group !bg-clay hover:!bg-terracotta">
                    Discuss your project
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group label-text inline-flex items-center gap-2 py-2 !text-cream/80 hover:!text-off-white transition-colors duration-300"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROFESSIONAL EXPERTISE ── */}
      <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                Professional{" "}<br />
                <em className="text-terracotta">expertise</em>
              </AnimatedHeading>
            </div>
            <AnimatedFadeIn
              delay={0.1}
              className="md:col-span-7 md:col-start-6 space-y-6 text-bark/80 font-light text-lg leading-relaxed"
            >
              <p>
                Denis designs homes, duplexes and multi-dwelling developments, as well as commercial and industrial buildings. He works with clients to assess what their site can accommodate, explore design options and understand the planning approval pathways available to them.
              </p>
              <p>
                His background in construction documentation and Building Information Modelling (BIM) helps him coordinate the architectural and engineering drawings and resolve construction details early in the design process.
              </p>
            </AnimatedFadeIn>
          </div>
        </div>
      </section>

      {/* ── DESIGN PHILOSOPHY ── */}
      <section className="section-pad bg-linen">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                Design{" "}<br />
                <em className="text-terracotta">philosophy</em>
              </AnimatedHeading>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <AnimatedFadeIn delay={0.1}>
                <p className="font-serif text-xl md:text-2xl text-bark font-light leading-relaxed mb-8">
                  For Denis, designing a home starts with a conversation about everyday life. Where does the family gather? Which rooms need quiet? How might those needs change over time?
                </p>
              </AnimatedFadeIn>
              <AnimatedFadeIn delay={0.15}>
                <p className="text-bark/80 font-light text-lg leading-relaxed">
                  He considers those answers alongside the site’s orientation, slope and neighbouring buildings. These factors shape decisions about where to bring in winter sunlight, how to protect privacy and how living spaces open onto the garden.
                </p>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── A PERSONAL COMMITMENT ── */}
      <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-16 md:items-center">
            <div className="md:col-span-7 lg:col-span-6">
              <AnimatedHeading className="font-serif text-display-md text-bark mb-6 md:mb-8">
                A personal{" "}<br />
                <em className="text-terracotta">commitment</em>
              </AnimatedHeading>
              <AnimatedFadeIn delay={0.1}>
                <p className="text-bark/80 font-light text-lg leading-relaxed">
                  Clients work directly with Denis as their registered architect, from the first site assessment through design, documentation and the approvals process. He explains how each option affects the budget, the use of space and the way the building will be constructed.
                </p>
              </AnimatedFadeIn>
            </div>
            <AnimatedFadeIn delay={0.15} className="md:col-span-5 lg:col-span-4 lg:col-start-9">
              <div className="relative aspect-[4/5] max-w-sm md:max-w-none overflow-hidden bg-linen group">
                <Image
                  src="/team/denis-nobel-outdoors-enhanced.jpg"
                  alt="Denis Nobel outdoors in a dark suit jacket and white shirt"
                  fill
                  quality={90}
                  sizes="(min-width: 1440px) 390px, (min-width: 768px) 38vw, 384px"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </AnimatedFadeIn>
          </div>
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className="py-16 md:py-24 bg-bark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <AnimatedFadeIn>
            <figure className="max-w-5xl">
              <div className="w-10 h-px bg-terracotta mb-8 md:mb-10" />
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-[2.5rem] font-light text-cream leading-snug lg:leading-[1.3]">
                “I believe good architecture should make everyday life better. It should respond to its surroundings, reflect the people who use it and remain relevant for years to come.”
              </blockquote>
              <figcaption className="mt-8 md:mt-10 text-sand font-light">
                — Denis Nobel, Principal Architect
              </figcaption>
            </figure>
          </AnimatedFadeIn>
        </div>
      </section>

      {/* ── PROFESSIONAL CREDENTIALS ── */}
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                Professional{" "}<br />
                <em className="text-terracotta">credentials</em>
              </AnimatedHeading>
            </div>
            <ul className="md:col-span-8 border-t border-sand/40">
              {credentials.map((c, i) => (
                <li key={c.name}>
                  <AnimatedFadeIn
                    delay={i * 0.06}
                    y={16}
                    className="border-b border-sand/40 py-5 md:py-6 grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-10"
                  >
                    <p className={`font-serif text-lg md:text-xl text-bark ${c.detail ? "" : "lg:col-span-2"}`}>
                      {c.name}
                    </p>
                    {c.detail && (
                      <p className="text-bark/75 font-light leading-relaxed">{c.detail}</p>
                    )}
                  </AnimatedFadeIn>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── LINKEDIN + ENQUIRY ── */}
      <section className="bg-bark border-b border-white/10">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 py-10 md:py-16 md:pr-12 font-serif text-2xl lg:text-3xl font-light text-cream hover:text-terracotta transition-colors duration-300"
          >
            Connect on LinkedIn
            <ArrowUpRight size={24} strokeWidth={1.25} className="shrink-0 text-terracotta group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
          <Link
            href="/contact"
            className="group flex items-center justify-between gap-6 py-10 md:py-16 md:pl-12 font-serif text-2xl lg:text-3xl font-light text-cream hover:text-terracotta transition-colors duration-300"
          >
            Discuss your project
            <ArrowRight size={24} strokeWidth={1.25} className="shrink-0 text-terracotta group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </>
  );
}
