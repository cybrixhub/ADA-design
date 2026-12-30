import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedFadeIn from "@/components/AnimatedFadeIn";
import PostCard from "@/components/blog/PostCard";
import PostContent from "@/components/blog/PostContent";
import { formatBlogDate, getRelatedPosts, type BlogPost } from "@/lib/blog";
import JsonLd from "@/components/cms/JsonLd";
import { getPost, getPosts, redirectOrNotFound } from "@/lib/cms/content";
import { absoluteImage, withSeo } from "@/lib/cms/metadata";
import { blogPostingSchema } from "@/lib/cms/post-schema";
import { OG_SITE, absoluteUrl, pageTwitter } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

// Articles are built on first visit and refreshed when published.
export const revalidate = 600;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const title = post.seo?.title ?? `${post.title} | ADA Design`;
  const description = post.seo?.description ?? post.excerpt;
  const url = absoluteUrl(`/blog/${post.slug}`);
  return withSeo({
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...OG_SITE,
      type: "article",
      url,
      title,
      description,
      publishedTime: post.publishedAt,
      ...(post.updatedAt && { modifiedTime: post.updatedAt }),
      ...(post.author && { authors: [post.author] }),
      section: post.category,
      ...(post.tags?.length && { tags: post.tags }),
      images: [{ url: absoluteImage(post.image.src), alt: post.image.alt }],
    },
    twitter: pageTwitter(title, description),
  }, post.seo);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = (await getPost(slug)) ?? (await redirectOrNotFound(`/blog/${slug}`));
  const related = getRelatedPosts(post, await getPosts());
  const auto = post.autoSchema !== false ? [{ id: "article", json: JSON.stringify(blogPostingSchema(post)) }] : [];

  return (
    <>
      <JsonLd path={`/blog/${slug}`} schemas={[...auto, ...(post.schemas ?? [])]} />

      <article>
        {/* ── HEADER ── */}
        <header className="pt-28 md:pt-36 bg-bark">
          <div className="container-wide">
            <Link
              href="/blog"
              className="group label-text inline-flex items-center gap-2 py-2 mb-8 md:mb-10 !text-cream/70 hover:!text-off-white transition-colors"
            >
              <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>
            <p className="label-text !leading-relaxed flex flex-wrap gap-x-5 gap-y-1 mb-6">
              <span className="text-terracotta">{post.category}</span>
              <time dateTime={post.publishedAt} className="text-cream/70">
                {formatBlogDate(post.publishedAt)}
              </time>
            </p>
            <h1 className="font-serif text-display-xl text-off-white [text-wrap:balance] break-words max-w-4xl mb-6">
              {post.title}
            </h1>
            <p className="text-cream/75 text-lg font-light leading-relaxed max-w-2xl">{post.excerpt}</p>
            {(post.author || post.updatedAt) && (
              <p className="text-cream/70 text-sm font-light mt-6">
                {post.author && <>By {post.author}</>}
                {post.author && post.updatedAt && " · "}
                {post.updatedAt && (
                  <>
                    Updated <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time>
                  </>
                )}
              </p>
            )}
          </div>

          {/* Featured image, half over the dark header and half over the page */}
          <div className="mt-10 md:mt-14 bg-gradient-to-b from-bark from-50% to-off-white to-50%">
            <div className="container-wide">
              <div className="relative aspect-[4/3] md:aspect-[16/9] md:max-h-[75vh] w-full overflow-hidden bg-linen">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  priority
                  quality={85}
                  sizes="(min-width: 1440px) 1280px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <div className="bg-off-white py-12 md:py-16 lg:py-20">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto">
              <PostContent content={post.content} />
              {post.tags && post.tags.length > 0 && (
                <ul aria-label="Tags" className="flex flex-wrap gap-2 mt-12">
                  {post.tags.map((tag) => (
                    <li key={tag} className="text-sm text-bark/70 border border-sand/50 px-3 py-1">{tag}</li>
                  ))}
                </ul>
              )}
              <div className="mt-14 pt-8 border-t border-sand/40">
                <Link
                  href="/blog"
                  className="group label-text inline-flex items-center gap-2 py-2 !text-bark hover:!text-clay transition-colors"
                >
                  <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                  Back to Blog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* ── RELATED ARTICLES ── */}
      {related.length > 0 && (
        <section className="section-pad bg-cream" aria-labelledby="related-articles">
          <div className="container-wide">
            <h2 id="related-articles" className="font-serif text-display-md text-bark mb-10 md:mb-12">
              Related <em className="text-terracotta">articles</em>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {related.map((r, i) => (
                <AnimatedFadeIn key={r.slug} delay={i * 0.08}>
                  <PostCard post={r} />
                </AnimatedFadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="bg-bark border-b border-white/10">
        <div className="container-wide">
          <Link
            href="/contact"
            className="group flex items-center justify-between gap-6 py-12 md:py-16 font-serif text-2xl md:text-3xl font-light text-cream hover:text-terracotta transition-colors duration-300"
          >
            Discuss your project
            <ArrowRight size={28} strokeWidth={1.25} className="shrink-0 text-terracotta group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </>
  );
}
