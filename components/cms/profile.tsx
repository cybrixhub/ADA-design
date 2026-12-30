import CmsImage from "@/components/cms/CmsImage";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedFadeIn from "@/components/AnimatedFadeIn";
import AnimatedHeading from "@/components/AnimatedHeading";
import { CmsLink, Heading, Rich } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export function ProfileHero({ s }: { s: Data }) {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-bark relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 md:items-center">
            <AnimatedFadeIn className="md:col-span-5" y={20}>
              <div className="relative aspect-[4/5] overflow-hidden bg-linen group">
                <CmsImage
                  src={s.image?.src}
                  alt={s.image?.alt ?? ""}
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
                  <p className="label-text text-sand/70">{s.eyebrow}</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedHeading
                as="h1"
                delay={0.25}
                className="font-serif text-display-xl text-off-white mb-5"
              >
                <Heading text={s.heading} em="not-italic text-terracotta" />
              </AnimatedHeading>
              <AnimatedFadeIn delay={0.35}>
                <p className="font-serif text-xl md:text-2xl font-light text-cream mb-8">
                  {s.role}
                </p>
                <div className="border-y border-white/10 py-5 mb-8 space-y-2">
                  <p className="text-cream/80 font-light">{s.qualifications}</p>
                  <p className="text-cream font-medium">{s.registration}</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedFadeIn delay={0.45}>
                <p className="text-cream/75 text-base lg:text-lg font-light leading-relaxed max-w-xl mb-10">
                  {s.text}
                </p>
                <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-x-8 gap-y-6">
                  <CmsLink href={s.buttonHref} className="btn-primary group !bg-clay hover:!bg-terracotta">
                    {s.buttonLabel}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </CmsLink>
                  <CmsLink
                    href={s.linkHref}
                    className="group label-text inline-flex items-center gap-2 py-2 !text-cream/80 hover:!text-off-white transition-colors duration-300"
                  >
                    {s.linkLabel}
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </CmsLink>
                </div>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>
      </section>
  );
}

export function SplitText({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                <Heading text={s.heading} />
              </AnimatedHeading>
            </div>
            <AnimatedFadeIn
              delay={0.1}
              className="md:col-span-7 md:col-start-6 space-y-6 text-bark/80 font-light text-lg leading-relaxed"
            >
              {(s.paragraphs ?? []).map((p: string, i: number) => (
                <p key={i}><Rich text={p} /></p>
              ))}
            </AnimatedFadeIn>
          </div>
        </div>
      </section>
  );
}

export function SplitLead({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-linen">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                <Heading text={s.heading} />
              </AnimatedHeading>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <AnimatedFadeIn delay={0.1}>
                <p className="font-serif text-xl md:text-2xl text-bark font-light leading-relaxed mb-8">
                  {s.lead}
                </p>
              </AnimatedFadeIn>
              <AnimatedFadeIn delay={0.15}>
                <p className="text-bark/80 font-light text-lg leading-relaxed">
                  <Rich text={s.text} />
                </p>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>
      </section>
  );
}

export function TextImage({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-16 md:items-center">
            <div className="md:col-span-7 lg:col-span-6">
              <AnimatedHeading className="font-serif text-display-md text-bark mb-6 md:mb-8">
                <Heading text={s.heading} />
              </AnimatedHeading>
              <AnimatedFadeIn delay={0.1}>
                <p className="text-bark/80 font-light text-lg leading-relaxed">
                  <Rich text={s.text} />
                </p>
              </AnimatedFadeIn>
            </div>
            <AnimatedFadeIn delay={0.15} className="md:col-span-5 lg:col-span-4 lg:col-start-9">
              <div className="relative aspect-[4/5] max-w-sm md:max-w-none overflow-hidden bg-linen group">
                <CmsImage
                  src={s.image?.src}
                  alt={s.image?.alt ?? ""}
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
  );
}

export function Quote({ s }: { s: Data }) {
  return (
    <section className="py-16 md:py-24 bg-bark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <AnimatedFadeIn>
            <figure className="max-w-5xl">
              <div className="w-10 h-px bg-terracotta mb-8 md:mb-10" />
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-[2.5rem] font-light text-cream leading-snug lg:leading-[1.3]">
                {s.quote}
              </blockquote>
              <figcaption className="mt-8 md:mt-10 text-sand font-light">
                {s.cite}
              </figcaption>
            </figure>
          </AnimatedFadeIn>
        </div>
      </section>
  );
}

export function Credentials({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-16">
            <div className="md:col-span-4">
              <AnimatedHeading className="font-serif text-display-md text-bark">
                <Heading text={s.heading} />
              </AnimatedHeading>
            </div>
            <ul className="md:col-span-8 border-t border-sand/40">
              {(s.items ?? []).map((c: Data, i: number) => (
                <li key={i}>
                  <AnimatedFadeIn
                    delay={i * 0.06}
                    y={16}
                    className="border-b border-sand/40 py-5 md:py-6 grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-10"
                  >
                    <p className={`font-serif text-lg md:text-xl text-bark ${c.text ? "" : "lg:col-span-2"}`}>
                      {c.title}
                    </p>
                    {c.text && (
                      <p className="text-bark/75 font-light leading-relaxed">{c.text}</p>
                    )}
                  </AnimatedFadeIn>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  );
}

export function LinkPanels({ s }: { s: Data }) {
  return (
    <section className="bg-bark border-b border-white/10">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <CmsLink
            href={s.linkHref}
            className="group flex items-center justify-between gap-6 py-10 md:py-16 md:pr-12 font-serif text-2xl lg:text-3xl font-light text-cream hover:text-terracotta transition-colors duration-300"
          >
            {s.linkLabel}
            <ArrowUpRight size={24} strokeWidth={1.25} className="shrink-0 text-terracotta group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </CmsLink>
          <CmsLink
            href={s.buttonHref}
            className="group flex items-center justify-between gap-6 py-10 md:py-16 md:pl-12 font-serif text-2xl lg:text-3xl font-light text-cream hover:text-terracotta transition-colors duration-300"
          >
            {s.buttonLabel}
            <ArrowRight size={24} strokeWidth={1.25} className="shrink-0 text-terracotta group-hover:translate-x-1 transition-transform duration-300" />
          </CmsLink>
        </div>
      </section>
  );
}

