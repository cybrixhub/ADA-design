import Image from "next/image";
import Link from "next/link";
import type { BlogBlock } from "@/lib/blog";
import type { RichText } from "@/lib/service-content";

const linkClass = "text-clay underline underline-offset-4 hover:text-bark transition-colors";

function Rich({ value }: { value: RichText }) {
  return (
    <>
      {value.map((part, i) => {
        if (typeof part === "string") return part;
        return part.href.startsWith("/") ? (
          <Link key={i} href={part.href} className={linkClass}>{part.text}</Link>
        ) : (
          <a key={i} href={part.href} className={linkClass}>{part.text}</a>
        );
      })}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p><Rich value={block.text} /></p>;
    case "heading":
      return <h2 className="font-serif text-display-md text-bark !mt-12 md:!mt-16">{block.text}</h2>;
    case "subheading":
      return <h3 className="font-serif text-xl md:text-2xl text-bark leading-snug !mt-10">{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={`pl-6 space-y-3 marker:text-terracotta ${block.ordered ? "list-decimal" : "list-disc"}`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-2"><Rich value={item} /></li>
          ))}
        </List>
      );
    }
    case "quote":
      return (
        <figure className="border-l-2 border-terracotta pl-6 !my-10">
          <blockquote className="font-serif text-xl md:text-2xl text-bark leading-relaxed">{block.text}</blockquote>
          {block.cite && <figcaption className="mt-4 text-base text-bark/70">— {block.cite}</figcaption>}
        </figure>
      );
    case "image":
      return (
        <figure className="!my-10 md:!my-12">
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(min-width: 1024px) 768px, 100vw"
            className="w-full h-auto bg-linen"
          />
          {block.caption && <figcaption className="mt-3 text-sm text-bark/70">{block.caption}</figcaption>}
        </figure>
      );
  }
}

/** Article body. The page's H1 is the title, so content headings start at H2. */
export default function PostContent({ content }: { content: BlogBlock[] }) {
  return (
    <div className="space-y-6 text-bark/80 font-light text-lg leading-relaxed break-words">
      {content.map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}
