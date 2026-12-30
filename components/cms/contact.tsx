import { Heading, pad2 } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export function ContactHeader({ s }: { s: Data }) {
  return (
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-linen">
        <div className="container-wide">
          <p className="label-text text-stone mb-6">{s.eyebrow}</p>
          <h1 className="font-serif text-display-lg text-bark max-w-xl [text-wrap:balance]">
            <Heading text={s.heading} />
          </h1>
        </div>
      </section>
  );
}

export function ContactSteps({ s }: { s: Data }) {
  return (
      <section className="py-12 bg-bark">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {(s.items ?? []).map((step: Data, i: number) => (
              <div key={i} className="flex gap-6">
                <p className="label-text text-sand/30 shrink-0 mt-1">{pad2(i)}</p>
                <div>
                  <h3 className="font-serif text-2xl text-off-white mb-3">{step.title}</h3>
                  <p className="text-white/40 font-light text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
