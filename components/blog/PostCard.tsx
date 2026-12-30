import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatBlogDate, type BlogPost } from "@/lib/blog";

interface Props {
  post: BlogPost;
  /** Large two-column layout for the featured article */
  featured?: boolean;
}

// The title link is stretched over the whole card (after:inset-0), so the card
// is clickable while screen readers meet one link per article.
export default function PostCard({ post, featured = false }: Props) {
  return (
    <article
      className={`group relative h-full ${
        featured ? "grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12 md:items-center" : "flex flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-linen ${
          featured ? "aspect-[4/3] md:aspect-[3/2] md:col-span-7" : "aspect-[4/3] mb-6"
        }`}
      >
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes={
            featured
              ? "(min-width: 1440px) 740px, (min-width: 768px) 58vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className={featured ? "md:col-span-5" : "flex flex-col flex-1"}>
        <p className="label-text !leading-relaxed flex flex-wrap gap-x-4 gap-y-1 mb-4">
          <span className="text-clay">{post.category}</span>
          <time dateTime={post.publishedAt} className="text-bark/60">
            {formatBlogDate(post.publishedAt)}
          </time>
        </p>
        <h3
          className={`font-serif text-bark [text-wrap:balance] break-words mb-4 group-hover:text-clay transition-colors duration-300 ${
            featured ? "text-display-lg" : "text-xl md:text-2xl leading-snug"
          }`}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className={`text-bark/75 font-light leading-relaxed mb-6 ${featured ? "text-lg" : "flex-1"}`}>
          {post.excerpt}
        </p>
        <span
          aria-hidden="true"
          className="label-text inline-flex items-center gap-2 !text-bark group-hover:!text-clay transition-colors duration-300"
        >
          Read article
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
        </span>
      </div>
    </article>
  );
}
