import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RichText, ServiceContent } from "@/lib/service-content";

// Sections for service pages whose content comes from lib/service-content.ts.
// Styling mirrors the standard template in app/services/[slug]/page.tsx.

function Rich({ value }: { value: RichText }) {
  return (
    <>
      {value.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link
            key={i}
            href={part.href}
            className="text-terracotta underline underline-offset-4 hover:text-bark transition-colors"
          >
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}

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

export function ServiceDocHero({ content }: { content: ServiceContent }) {
  return (
    <>
      <h1 className="font-serif text-display-lg text-off-white [text-wrap:balance] max-w-3xl mb-6">
        {content.h1}
      </h1>
      <p className="font-serif text-2xl md:text-3xl text-terracotta [text-wrap:balance] max-w-2xl mb-8">
        {content.tagline}
      </p>
      <p className="text-white/60 font-light text-lg leading-relaxed max-w-xl mb-10">
        {content.intro}
      </p>
      <Link href="/contact" className="btn-primary bg-terracotta hover:bg-off-white hover:text-bark">
        {content.heroCta} <ArrowRight size={14} />
      </Link>
    </>
  );
}

export function ServiceDocBody({ content }: { content: ServiceContent }) {
  const { covers, handled, projectTypes, process, why, faqs } = content;
  return (
    <>
      {/* ── WHAT THE SERVICE COVERS ── */}
      <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">{covers.heading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 space-y-6 text-stone font-light text-lg leading-relaxed">
              {covers.paragraphs.map((p, i) => (
                <p key={i}><Rich value={p} /></p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SCOPE + PROJECT TYPES ── */}
      <section className="section-pad bg-bark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <h2 className="font-serif text-display-md text-off-white [text-wrap:balance] mb-8">{handled.heading}</h2>
              <ul className="grid grid-cols-1 gap-px bg-white/10">
                {handled.items.map((item) => (
                  <li key={item} className="bg-bark px-6 py-4 border border-white/10 text-off-white/80 font-light text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              {handled.notes.map((p, i) => (
                <p key={i} className="text-white/60 font-light leading-relaxed mt-6"><Rich value={p} /></p>
              ))}
            </div>
            <div>
              <h2 className="font-serif text-display-md text-off-white [text-wrap:balance] mb-8">{projectTypes.heading}</h2>
              <ul className="border-t border-white/10">
                {projectTypes.items.map((item) => (
                  <li key={item} className="border-b border-white/10 py-4 text-off-white/80 font-light leading-relaxed">
                    <Labelled text={item} />
                  </li>
                ))}
              </ul>
              {projectTypes.notes.map((p, i) => (
                <p key={i} className="text-white/60 font-light leading-relaxed mt-6"><Rich value={p} /></p>
              ))}
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 label-text text-off-white/60 hover:text-off-white transition-colors mt-8"
              >
                Browse our projects <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <h2 className="font-serif text-display-md text-bark mb-12 [text-wrap:balance]">{process.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-sand/25">
            {process.steps.map((s) => (
              <div key={s.title} className="border-r border-b border-sand/25 p-8">
                <h3 className="font-serif text-xl text-bark mb-4">{s.title}</h3>
                <p className="text-stone font-light leading-relaxed text-sm">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ADA ── */}
      <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">{why.heading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <ul className="border-t border-sand/25 mb-8">
                {why.items.map((item) => (
                  <li key={item} className="border-b border-sand/25 py-4 text-stone font-light leading-relaxed">
                    <Labelled text={item} />
                  </li>
                ))}
              </ul>
              {why.notes.map((p, i) => (
                <p key={i} className="text-stone font-light text-lg leading-relaxed"><Rich value={p} /></p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs (always visible; the FAQPage JSON-LD is built from the same data) ── */}
      <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-display-md text-bark">{content.faqHeading}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 border-t border-sand/25">
              {faqs.map((f) => (
                <div key={f.question} className="border-b border-sand/25 py-6">
                  <h3 className="font-serif text-xl text-bark mb-3">{f.question}</h3>
                  <p className="text-stone font-light leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceDocCta({ content }: { content: ServiceContent }) {
  const { finalCta } = content;
  return (
    <section className="section-pad bg-bark text-center">
      <div className="container-wide max-w-2xl mx-auto">
        <h2 className="font-serif text-display-lg text-off-white mb-6 [text-wrap:balance]">{finalCta.heading}</h2>
        <p className="text-white/50 font-light leading-relaxed mb-8">{finalCta.text}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact" className="btn-primary bg-terracotta hover:bg-off-white hover:text-bark">
            {finalCta.button} <ArrowRight size={14} />
          </Link>
          <a href="tel:0431231255" className="label-text text-off-white/60 hover:text-off-white transition-colors">
            {finalCta.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FaqJsonLd({ content }: { content: ServiceContent }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
