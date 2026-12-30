import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CmsLink, Heading, Rich } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

/** Bolds a leading "Label:" without changing the text. */
function Labelled({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i === -1) return <>{text}</>;
  return (
    <>
      <strong className="font-medium">{text.slice(0, i + 1)}</strong>
      {text.slice(i + 1)}
    </>
  );
}

export function ServiceHero({ s }: { s: Data }) {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-bark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta opacity-10 blur-3xl" />
        </div>
        <div className="container-wide relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 label-text text-sand/50">
              <li>
                <Link href="/" className="hover:text-off-white transition-colors">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-off-white transition-colors">Services</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-sand/80" aria-current="page">{s.code}</li>
            </ol>
          </nav>
          <p className="label-text text-terracotta mb-6">{s.title}</p>
      <h1 className="font-serif text-display-lg text-off-white [text-wrap:balance] max-w-3xl mb-6">
        {s.heading}
      </h1>
      <p className="font-serif text-2xl md:text-3xl text-terracotta [text-wrap:balance] max-w-2xl mb-8">
        {s.tagline}
      </p>
      <p className="text-white/60 font-light text-lg leading-relaxed max-w-xl mb-10">
        {s.text}
      </p>
      <CmsLink href={s.buttonHref} className="btn-primary bg-terracotta hover:bg-off-white hover:text-bark">
        {s.buttonLabel} <ArrowRight size={14} />
      </CmsLink>
        </div>
      </section>
  );
}

export function ServiceCovers({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">{s.heading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 space-y-6 text-stone font-light text-lg leading-relaxed">
              {(s.paragraphs ?? []).map((p: string, i: number) => (
                <p key={i}><Rich text={p} /></p>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export function ServiceScope({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <h2 className="font-serif text-display-md text-off-white [text-wrap:balance] mb-8">{s.heading}</h2>
              <ul className="grid grid-cols-1 gap-px bg-white/10">
                {(s.items ?? []).map((item: string) => (
                  <li key={item} className="bg-bark px-6 py-4 border border-white/10 text-off-white/80 font-light text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              {(s.notes ?? []).map((p: string, i: number) => (
                <p key={i} className="text-white/60 font-light leading-relaxed mt-6"><Rich text={p} /></p>
              ))}
            </div>
            <div>
              <h2 className="font-serif text-display-md text-off-white [text-wrap:balance] mb-8">{s.typesHeading}</h2>
              <ul className="border-t border-white/10">
                {(s.types ?? []).map((item: string) => (
                  <li key={item} className="border-b border-white/10 py-4 text-off-white/80 font-light leading-relaxed">
                    <Labelled text={item} />
                  </li>
                ))}
              </ul>
              {(s.typesNotes ?? []).map((p: string, i: number) => (
                <p key={i} className="text-white/60 font-light leading-relaxed mt-6"><Rich text={p} /></p>
              ))}
              <CmsLink
                href={s.linkHref}
                className="inline-flex items-center gap-2 label-text text-off-white/60 hover:text-off-white transition-colors mt-8"
              >
                {s.linkLabel} <ArrowRight size={12} />
              </CmsLink>
            </div>
          </div>
        </div>
      </section>
  );
}

export function ServiceProcess({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-cream">
        <div className="container-wide">
          <h2 className="font-serif text-display-md text-bark mb-12 [text-wrap:balance]">{s.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-sand/25">
            {(s.items ?? []).map((step: Data, i: number) => (
              <div key={i} className="border-r border-b border-sand/25 p-8">
                <h3 className="font-serif text-xl text-bark mb-4">{step.title}</h3>
                <p className="text-stone font-light leading-relaxed text-sm">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}

export function ServiceWhy({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">{s.heading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <ul className="border-t border-sand/25 mb-8">
                {(s.items ?? []).map((item: string) => (
                  <li key={item} className="border-b border-sand/25 py-4 text-stone font-light leading-relaxed">
                    <Labelled text={item} />
                  </li>
                ))}
              </ul>
              {(s.notes ?? []).map((p: string, i: number) => (
                <p key={i} className="text-stone font-light text-lg leading-relaxed"><Rich text={p} /></p>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export function Faqs({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark">{s.heading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 border-t border-sand/25">
              {(s.items ?? []).map((f: Data, i: number) => (
                <div key={i} className="border-b border-sand/25 py-6">
                  <h3 className="font-serif text-xl text-bark mb-3">{f.question}</h3>
                  <p className="text-stone font-light leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export function RelatedServices({ s, related }: { s: Data; related: { slug: string; code: string; title: string }[] }) {
  if (related.length === 0) return null;
  return (
    <section className="section-pad bg-off-white">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="label-text text-stone mb-6">{s.eyebrow}</p>
                <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">
                  <Heading text={s.heading} />
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 label-text text-stone hover:text-bark transition-colors"
              >
                <ArrowLeft size={12} /> All services
              </Link>
            </div>
            <div className="border-t border-sand/25">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group flex items-center justify-between gap-6 border-b border-sand/25 py-5 md:py-6 hover:bg-cream/40 transition-colors duration-300 -mx-6 md:-mx-8 px-6 md:px-8"
                >
                  <div className="flex items-center gap-6 md:gap-8 min-w-0">
                    <p className="label-text text-terracotta text-[0.6rem] shrink-0 w-14">{r.code}</p>
                    <h3 className="font-serif text-xl md:text-2xl text-bark leading-tight">{r.title}</h3>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-terracotta shrink-0 md:opacity-0 md:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
  );
}

export function ServiceCta({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark text-center">
      <div className="container-wide max-w-2xl mx-auto">
        <h2 className="font-serif text-display-lg text-off-white mb-6 [text-wrap:balance]">{s.heading}</h2>
        <p className="text-white/50 font-light leading-relaxed mb-8">{s.text}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <CmsLink href={s.buttonHref} className="btn-primary bg-terracotta hover:bg-off-white hover:text-bark">
            {s.buttonLabel} <ArrowRight size={14} />
          </CmsLink>
          <a href={s.phoneHref} className="label-text text-off-white/60 hover:text-off-white transition-colors">
            {s.phoneLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

