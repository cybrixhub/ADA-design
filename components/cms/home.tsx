import { ArrowRight } from "lucide-react";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedFadeIn from "@/components/AnimatedFadeIn";
import FloatingLeaves from "@/components/FloatingLeaves";
import AnimatedTree from "@/components/AnimatedTree";
import HeroSlideshow, { type HeroSlide } from "@/components/HeroSlideshow";
import { CmsLink, Heading, pad2 } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export function HomeHero({ s }: { s: Data }) {
  const slides: HeroSlide[] = (s.slides ?? []).filter((x: Data) => x.image?.src).map((x: Data) => ({ src: x.image.src, alt: x.image?.alt ?? "", label: x.label ?? "" }));
  return (
    <section className="relative bg-bark overflow-hidden pt-20 md:pt-0">

        {/* Image area — 4:3 on mobile, full-screen on desktop */}
        <div className="relative w-full aspect-[4/3] md:aspect-auto md:min-h-screen md:flex md:flex-col md:justify-end">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta opacity-20 blur-3xl" />
          </div>

          {/* Falling leaves — desktop only */}
          <FloatingLeaves count={10} className="z-[2] hidden md:block" />

          {/* Slideshow */}
          <div className="absolute inset-0 overflow-hidden">
            <HeroSlideshow slides={slides} interval={5000} />
            {/* Gradient overlay — desktop only so text stays readable */}
            <div
              className="hidden md:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 110% 100% at 0% 100%, rgba(47,32,24,0.95) 0%, rgba(47,32,24,0.75) 25%, rgba(47,32,24,0.4) 50%, rgba(47,32,24,0.1) 70%, transparent 85%)",
              }}
            />
          </div>

          {/* Tree — desktop only */}
          <AnimatedTree
            className="hidden md:block absolute bottom-0 -left-6 w-[380px] h-[760px] z-[2]"
            color="text-[#C9B99A]"
            opacity={0.45}
          />

          {/* Desktop hero content — overlaid on image */}
          <div className="hidden md:block relative container-wide pb-28 z-10">
            <div className="max-w-2xl">
              <AnimatedFadeIn delay={1.9}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-5 h-px bg-sand/30" />
                  <p className="label-text text-sand/60">{s.eyebrow}</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedHeading as="h1" delay={2.0} className="font-serif text-display-xl text-off-white mb-10 [text-wrap:balance] drop-shadow-[0_2px_20px_rgba(0,0,0,0.55)]">
                <Heading text={s.heading} em="not-italic text-terracotta" />
              </AnimatedHeading>
              <AnimatedFadeIn delay={2.3}>
                <p className="text-white/85 text-lg font-light leading-relaxed max-w-sm mb-12 drop-shadow-[0_1px_12px_rgba(0,0,0,0.7)]">
                  {s.text}
                </p>
                <CmsLink href={s.buttonHref} className="btn-primary group">
                  {s.buttonLabel}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </CmsLink>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>

        {/* Mobile hero content — below the image */}
        <div className="md:hidden px-6 py-10">
          <p className="label-text text-sand/60 mb-4">{s.eyebrow}</p>
          {/* Same text as the desktop H1 above; a <p> so the page has one H1. */}
          <p className="font-serif text-[2.25rem] leading-[1.1] text-off-white mb-5 [text-wrap:balance]">
            <Heading text={s.heading} em="not-italic text-terracotta" />
          </p>
          <p className="text-white/75 text-base font-light leading-relaxed mb-8">
            {s.text}
          </p>
          <CmsLink href={s.buttonHref} className="btn-primary group">
            {s.buttonLabel}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </CmsLink>
        </div>

      </section>
  );
}

export function ProcessSteps({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark relative overflow-hidden">
        {/* Terracotta bloom + falling leaves atmosphere */}
        <div className="absolute top-0 right-0 w-64 h-64 md:w-[28rem] md:h-[28rem] bg-terracotta/15 blur-3xl pointer-events-none" />
        <FloatingLeaves count={7} color="text-terracotta" className="opacity-60" />

        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10">
            <div className="md:col-span-5">
              <AnimatedFadeIn>
                <p className="label-text text-sand/60 mb-6">{s.eyebrow}</p>
              </AnimatedFadeIn>
              <AnimatedHeading className="font-serif text-display-md text-off-white [text-wrap:balance]">
                <Heading text={s.heading} />
              </AnimatedHeading>
            </div>
            <div className="md:col-span-6 md:col-start-7 pt-4">
              <p className="text-white/55 font-light text-lg leading-relaxed">
                {s.text}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-l border-white/10">
            {(s.items ?? []).map((step: Data, i: number) => (
              <AnimatedFadeIn key={i} delay={i * 0.1}>
                <div className="border-r border-b border-white/10 p-6 md:p-8 flex flex-col h-full">
                  <p className="label-text text-sand/70 text-[0.6rem] mb-4">{pad2(i)}</p>
                  <h3 className="font-serif text-xl md:text-2xl text-off-white mb-3">{step.title}</h3>
                  <p className="text-white/55 font-light text-sm leading-relaxed">{step.text}</p>
                </div>
              </AnimatedFadeIn>
            ))}
          </div>
        </div>
      </section>
  );
}

export function Values({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-off-white relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-48 md:w-72 h-64 md:h-96 pointer-events-none opacity-[0.14] text-bark"
          style={{ animation: "branchSway 10s ease-in-out infinite", transformOrigin: "100% 0%" }}
        >
          <svg viewBox="0 0 240 360" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="M220 0 Q180 40 160 80 Q140 120 130 165 Q120 210 122 255 Q124 300 130 345" strokeWidth="1.3"/>
            <path d="M160 80 Q130 70 104 66 Q78 62 56 64 Q34 66 16 76" strokeWidth="0.9"/>
            <path d="M130 165 Q104 162 80 164 Q56 166 36 174 Q16 182 4 196" strokeWidth="0.85"/>
            <path d="M122 255 Q100 258 78 266 Q56 274 38 288 Q20 302 10 320" strokeWidth="0.8"/>
            <path d="M160 80 Q186 68 208 52 Q230 36 238 12" strokeWidth="0.9"/>
            <path d="M130 165 Q154 154 176 138 Q198 122 210 100" strokeWidth="0.85"/>
          </svg>
        </div>
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-start">
            <div>
              <AnimatedFadeIn>
                <p className="label-text text-stone mb-8">{s.eyebrow}</p>
              </AnimatedFadeIn>
              <AnimatedHeading className="font-serif text-display-md text-bark mb-8 [text-wrap:balance]">
                <Heading text={s.heading} />
              </AnimatedHeading>
              <p className="text-stone font-light text-lg leading-relaxed max-w-md">
                {s.text}
              </p>
            </div>

            <div>
              <div className="space-y-0">
                {(s.items ?? []).map((v: Data, i: number) => (
                  <AnimatedFadeIn key={i} delay={i * 0.1}>
                    <div className="flex gap-8 border-t border-sand/20 py-5">
                      <p className="label-text text-sand pt-1 shrink-0">{pad2(i)}</p>
                      <div>
                        <h3 className="font-serif text-2xl text-bark mb-3">{v.title}</h3>
                        <p className="text-stone leading-relaxed font-light">{v.text}</p>
                      </div>
                    </div>
                  </AnimatedFadeIn>
                ))}
              </div>

              <AnimatedFadeIn delay={0.3} className="mt-8">
                <CmsLink href={s.buttonHref} className="btn-outline group">
                  {s.buttonLabel}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </CmsLink>
              </AnimatedFadeIn>
            </div>
          </div>
        </div>
      </section>
  );
}

export function HomeCta({ s }: { s: Data }) {
  return (
    <section className="section-pad bg-bark relative overflow-hidden">
        <FloatingLeaves count={7} color="text-terracotta" className="opacity-60" />

        <div
          className="absolute bottom-0 right-0 w-56 md:w-80 h-64 md:h-96 pointer-events-none opacity-[0.18] text-sand overflow-hidden"
          style={{ animation: "branchSway 11s ease-in-out infinite", transformOrigin: "100% 100%" }}
        >
          <svg viewBox="0 0 280 320" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="M280 320 Q260 295 248 270 Q236 245 228 218 Q220 191 218 164 Q216 137 220 110 Q224 83 232 56 Q240 29 248 4" strokeWidth="1.3"/>
            <path d="M228 218 Q200 202 174 190 Q148 178 126 160 Q104 142 90 118" strokeWidth="0.9"/>
            <path d="M218 164 Q192 152 168 140 Q144 128 124 112 Q104 96 94 74" strokeWidth="0.85"/>
            <path d="M220 110 Q196 100 174 90 Q152 80 134 64 Q116 48 110 26" strokeWidth="0.8"/>
          </svg>
        </div>
        <div className="container-wide text-center">
          <AnimatedFadeIn>
            <div className="flex items-center justify-center gap-6 mb-5">
              <div className="w-10 h-px bg-sand/20" />
              <p className="label-text text-sand/40">{s.eyebrow}</p>
              <div className="w-10 h-px bg-sand/20" />
            </div>
          </AnimatedFadeIn>
          <AnimatedHeading className="font-serif text-display-lg text-off-white mb-6 [text-wrap:balance]">
            <Heading text={s.heading} />
          </AnimatedHeading>
          <AnimatedFadeIn delay={0.2}>
            <p className="text-white/40 text-lg font-light max-w-md mx-auto mb-7 leading-relaxed">
              {s.text}
            </p>
            <CmsLink href={s.buttonHref} className="btn-primary">
              {s.buttonLabel} <ArrowRight size={14} />
            </CmsLink>
          </AnimatedFadeIn>
        </div>
      </section>
  );
}

