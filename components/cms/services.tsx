import { ArrowRight } from "lucide-react";
import { CmsLink, Heading } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export function PageHero({ s }: { s: Data }) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-bark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta opacity-10 blur-3xl" />
        </div>
        <div className="container-wide relative">
          <p className="label-text text-sand/50 mb-6">{s.eyebrow}</p>
          <h1 className="font-serif text-display-xl text-off-white [text-wrap:balance] max-w-2xl mb-8">
            <Heading text={s.heading} em="text-terracotta not-italic" />
          </h1>
          <p className="text-white/60 font-light text-lg leading-relaxed max-w-xl">
            {s.text}
          </p>
        </div>
      </section>
  );
}

export function ServiceCards({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white !pb-0">
        <div className="container-wide">
          <p className="label-text text-stone mb-6">{s.eyebrow}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-sand/25">
            {(s.items ?? []).map((d: Data, i: number) => (
              <CmsLink
                key={i}
                href={d.href}
                className="group border-r border-b border-sand/25 p-8 flex flex-col gap-4 hover:bg-cream/60 transition-colors duration-300"
              >
                <span className="label-text text-terracotta text-[0.6rem]">{d.code}</span>
                <h3 className="font-serif text-xl text-bark">{d.title}</h3>
                <p className="text-stone font-light text-sm leading-relaxed flex-1">{d.text}</p>
                <span className="inline-flex items-center gap-2 label-text text-stone group-hover:text-terracotta transition-colors">
                  {s.linkLabel} <ArrowRight size={12} />
                </span>
              </CmsLink>
            ))}
          </div>
        </div>
      </section>
  );
}

export function ApprovalCards({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-16">
            <div>
              <p className="label-text text-stone mb-6">{s.eyebrow}</p>
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">
                <Heading text={s.heading} />
              </h2>
            </div>
            <p className="text-stone font-light text-lg leading-relaxed self-end">
              {s.text}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-sand/25">
            {(s.items ?? []).map((a: Data, i: number) => (
              <div key={i} className="border-r border-b border-sand/25 p-8 flex flex-col gap-4">
                <span className="label-text text-terracotta text-[0.6rem]">{a.code}</span>
                <h3 className="font-serif text-xl text-bark">{a.title}</h3>
                <p className="text-stone font-light text-sm leading-relaxed flex-1">{a.text}</p>
                <CmsLink
                  href={a.href}
                  className="inline-flex items-center gap-2 label-text text-stone hover:text-terracotta transition-colors"
                  aria-label={`${s.linkLabel} about ${a.title}`}
                >
                  {s.linkLabel} <ArrowRight size={12} />
                </CmsLink>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export function Delivery({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <p className="label-text text-sand/50 mb-6">{s.eyebrow}</p>
              <h2 className="font-serif text-display-md text-off-white [text-wrap:balance] mb-6">
                <Heading text={s.heading} />
              </h2>
              <p className="text-white/60 font-light leading-relaxed">
                {s.text}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10">
              {(s.items ?? []).map((c: string) => (
                <div key={c} className="bg-bark px-6 py-4 border border-white/10">
                  <p className="text-off-white/80 font-light text-sm">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export function TextCards({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-cream">
        <div className="container-wide">
          <p className="label-text text-stone mb-6">{s.eyebrow}</p>
          <h2 className="font-serif text-display-md text-bark mb-12 [text-wrap:balance]">
            <Heading text={s.heading} />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-sand/25">
            {(s.items ?? []).map((a: Data, i: number) => (
              <div key={i} className="border-r border-b border-sand/25 p-8">
                <h3 className="font-serif text-xl text-bark mb-4">{a.title}</h3>
                <p className="text-stone font-light leading-relaxed text-sm">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export function CenteredCta({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark text-center">
        <div className="container-wide max-w-2xl mx-auto">
          <p className="label-text text-sand/50 mb-6">{s.eyebrow}</p>
          <h2 className="font-serif text-display-lg text-off-white mb-6 [text-wrap:balance]">
            <Heading text={s.heading} />
          </h2>
          <p className="text-white/50 font-light leading-relaxed mb-8">
            {s.text}
          </p>
          <CmsLink href={s.buttonHref} className="btn-primary">
            {s.buttonLabel} <ArrowRight size={14} />
          </CmsLink>
        </div>
      </section>
  );
}

