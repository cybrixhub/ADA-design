import CmsImage from "@/components/cms/CmsImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedFadeIn from "@/components/AnimatedFadeIn";
import AnimatedHeading from "@/components/AnimatedHeading";
import PostCard from "@/components/blog/PostCard";
import { Heading } from "@/components/cms/markup";
import type { BlogPost } from "@/lib/blog";
import type { Data } from "@/lib/cms/types";

export function BlogHero({ s }: { s: Data }) {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-bark relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-terracotta/10 blur-3xl pointer-events-none" />
        <div className="container-wide relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 md:items-end">
            <div className="md:col-span-6 lg:col-span-5">
              <AnimatedFadeIn>
                <div className="flex items-center gap-4 mb-6 md:mb-8">
                  <div className="w-5 h-px bg-sand/40" />
                  <p className="label-text text-sand/70">{s.eyebrow}</p>
                </div>
              </AnimatedFadeIn>
              <AnimatedHeading as="h1" delay={0.1} className="font-serif text-display-xl text-off-white mb-6 md:mb-8">
                <Heading text={s.heading} em="not-italic text-terracotta" />
              </AnimatedHeading>
              <AnimatedFadeIn delay={0.2}>
                <p className="text-cream/75 text-lg font-light leading-relaxed max-w-md">
                  {s.text}
                </p>
              </AnimatedFadeIn>
            </div>
            <AnimatedFadeIn delay={0.15} y={20} className="md:col-span-6 lg:col-start-7">
              <div className="relative aspect-[3/2] overflow-hidden">
                <CmsImage
                  src={s.image?.src}
                  alt={s.image?.alt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1440px) 620px, (min-width: 768px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </AnimatedFadeIn>
          </div>
        </div>
      </section>
  );
}

export function BlogList({ s, posts }: { s: Data; posts: BlogPost[] }) {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return featured ? (
        <>
          {/* ── FEATURED ARTICLE ── */}
          <section className="section-pad bg-off-white" aria-labelledby="featured-article">
            <div className="container-wide">
              <h2 id="featured-article" className="label-text text-stone mb-8">{s.featuredHeading}</h2>
              <AnimatedFadeIn>
                <PostCard post={featured} featured />
              </AnimatedFadeIn>
            </div>
          </section>

          {/* ── ARTICLE GRID ── */}
          {rest.length > 0 && (
            <section className="section-pad bg-cream" aria-labelledby="all-articles">
              <div className="container-wide">
                <h2 id="all-articles" className="font-serif text-display-md text-bark mb-10 md:mb-12">
                  <Heading text={s.gridHeading} />
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
                  {rest.map((post, i) => (
                    <AnimatedFadeIn key={post.slug} delay={(i % 3) * 0.08}>
                      <PostCard post={post} />
                    </AnimatedFadeIn>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        /* ── EMPTY STATE ── */
        <section className="py-20 md:py-28 bg-off-white">
          <div className="container-wide">
            <AnimatedFadeIn className="max-w-xl">
              <div className="w-10 h-px bg-terracotta mb-8" />
              <h2 className="font-serif text-display-md text-bark mb-5">{s.emptyHeading}</h2>
              <p className="text-bark/75 font-light text-lg leading-relaxed mb-10">
                {s.emptyText}
              </p>
              <Link href="/projects" className="btn-outline group">
                Browse projects
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedFadeIn>
          </div>
        </section>
      );
}
