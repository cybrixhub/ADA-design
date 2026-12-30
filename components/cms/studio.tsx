import CmsImage from "@/components/cms/CmsImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CmsLink, Heading, Rich, pad2 } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export function StudioHeader({ s }: { s: Data }) {
  return (
    <section className="pt-24 pb-0 md:pt-32 bg-bark overflow-hidden">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center pb-0">
            <div>
              <p className="label-text text-sand/40 mb-6">{s.eyebrow}</p>
              <h1 className="font-serif text-display-lg text-off-white leading-none">
                <Heading text={s.heading} />
              </h1>
            </div>
            <div className="flex items-center justify-center">
              <CmsImage
                src={s.stamp?.src}
                alt={s.stamp?.alt ?? ""}
                width={176}
                height={176}
                className="w-36 h-36 md:w-44 md:h-44 object-contain"
              />
            </div>
            <div className="md:pt-4">
              <p className="text-white/50 text-lg font-light leading-relaxed max-w-sm">
                {s.text}
              </p>
            </div>
          </div>

          {/* Full-bleed hero */}
          <div className="mt-16 -mx-6 md:-mx-12 lg:-mx-20">
            <div className="h-[50vh] md:h-[70vh] relative overflow-hidden">
              <CmsImage
                src={s.image?.src}
                alt={s.image?.alt ?? ""}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-bark/40" />
              <div className="absolute bottom-8 left-6 md:left-12 lg:left-20">
                <p className="label-text text-sand/60">{s.imageLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

export function StudioStory({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <p className="label-text text-stone mb-6">{s.eyebrow}</p>
              <div className="md:sticky md:top-32">
                <h2 className="font-serif text-display-md text-bark">
                  <Heading text={s.heading} />
                </h2>
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6 space-y-8 text-stone font-light text-lg leading-relaxed">
              {(s.paragraphs ?? []).map((p: string, i: number) => (
                <p key={i}><Rich text={p} /></p>
              ))}
              <div className="border-l-2 border-terracotta pl-5 py-1">
                <p className="font-serif text-xl text-bark leading-relaxed font-light">
                  {s.highlight}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

export function ServiceTiles({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-linen">
        <div className="container-wide">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-5 h-px bg-stone/40" />
            <p className="label-text text-stone">{s.eyebrow}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-sand/25">
            {(s.items ?? []).map((item: Data, i: number) => (
              <CmsLink
                key={i}
                href={item.href}
                className="block border-r border-b border-sand/25 p-6 md:p-8 bg-linen hover:bg-cream/60 transition-colors duration-300"
              >
                <p className="label-text text-sand text-[0.6rem] mb-6">
                  {pad2(i)}
                </p>
                <h3 className="font-serif text-2xl text-bark mb-4">{item.title}</h3>
                <p className="text-stone text-sm leading-relaxed font-light">{item.text}</p>
              </CmsLink>
            ))}
          </div>
        </div>
      </section>
  );
}

export function BuildingTypes({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10">
            <div>
              <p className="label-text text-stone mb-6">{s.eyebrow}</p>
              <h2 className="font-serif text-display-md text-bark [text-wrap:balance]">
                <Heading text={s.heading} />
              </h2>
            </div>
            <div className="pt-4">
              <p className="text-stone font-light text-lg leading-relaxed">
                {s.text}
              </p>
            </div>
          </div>

          <div className="border-t border-sand/25">
            {(s.items ?? []).map((type: string, i: number) => (
              <Link
                key={type}
                href={`/projects?category=${encodeURIComponent(type)}`}
                className="group flex items-center justify-between border-b border-sand/25 py-4 md:py-6 hover:bg-cream/40 transition-colors duration-300 -mx-6 md:-mx-8 px-6 md:px-8"
              >
                <div className="flex items-center gap-8">
                  <p className="label-text text-sand text-[0.65rem] shrink-0 w-8">
                    {pad2(i)}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl text-bark leading-tight">{type}</h3>
                </div>
                <ArrowRight
                  size={16}
                  className="text-terracotta opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
  );
}

export function Timeline({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p className="label-text text-stone mb-6">{s.eyebrow}</p>
              <h2 className="font-serif text-display-md text-bark">
                <Heading text={s.heading} />
              </h2>
            </div>

            <div className="space-y-0">
              {(s.items ?? []).map((item: Data, i: number) => (
                <div
                  key={i}
                  className={`flex gap-8 py-5 ${i < s.items.length - 1 ? "border-b border-linen" : ""}`}
                >
                  <p className="font-serif text-xl text-stone shrink-0 w-28">{item.title}</p>
                  <p className="text-bark font-light leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}

export function StudioCta({ s }: { s: Data }) {
  return (
    <section className="py-12 bg-bark">
        <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="font-serif text-2xl md:text-3xl text-off-white max-w-md [text-wrap:balance]">
            {s.heading}
          </h2>
          <div className="flex flex-col gap-4">
            <CmsLink href={s.buttonHref} className="btn-primary bg-bark border-0">
              {s.buttonLabel} <ArrowRight size={14} />
            </CmsLink>
            <CmsLink href={s.linkHref} className="label-text text-off-white/60 hover:text-off-white transition-colors text-center">
              {s.linkLabel}
            </CmsLink>
          </div>
        </div>
      </section>
  );
}

