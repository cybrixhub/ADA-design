import Image from "next/image";
import Link from "next/link";
import type { BlogBlock, BlogText } from "@/lib/blog";

const linkClass = "text-clay underline underline-offset-4 hover:text-bark transition-colors";

function Rich({ value }: { value: BlogText }) {
  return (
    <>
      {value.map((part, i) => {
        if (typeof part === "string") return part;
        if ("bold" in part) return <strong key={i} className="font-medium text-bark">{part.text}</strong>;
        return part.href.startsWith("/") ? (
          <Link key={i} href={part.href} className={linkClass}>{part.text}</Link>
        ) : (
          <a key={i} href={part.href} className={linkClass}>{part.text}</a>
        );
      })}
    </>
  );
}

function Block({ block, label }: { block: BlogBlock; label?: string }) {
  switch (block.type) {
    case "paragraph":
      return <p><Rich value={block.text} /></p>;
    case "heading":
      return <h2 className="font-serif text-display-md text-bark !mt-12 md:!mt-16">{block.text}</h2>;
    case "subheading":
      return <h3 className="font-serif text-xl md:text-2xl text-bark leading-snug !mt-10">{block.text}</h3>;
    case "list":
      return block.ordered ? (
        <ol role="list" className="list-none border-t border-sand/40 !mt-8">
          {block.items.map((item, i) => (
            <li key={i} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr] border-b border-sand/40 py-5">
              <span className="font-serif text-xl md:text-2xl leading-snug text-clay">{i + 1}</span>
              <p><Rich value={item} /></p>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="pl-6 space-y-3 list-disc marker:text-terracotta">
          {block.items.map((item, i) => (
            <li key={i} className="pl-2"><Rich value={item} /></li>
          ))}
        </ul>
      );
    case "table":
      // Rows become stacked cards on phones. The roles keep it a table for
      // screen readers, which the changed display would otherwise remove.
      return (
        <table role="table" aria-label={label} className="block md:table w-full text-left text-base !my-8 md:!my-10 border-t-2 border-bark">
          <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
            <tr role="row">
              {block.columns.map((c) => (
                <th key={c} role="columnheader" scope="col" className="font-serif font-medium text-bark py-4 pr-6 border-b border-sand/60">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {block.rows.map((row, i) => (
              <tr key={i} role="row" className="block md:table-row py-5 border-b border-sand/60">
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} role="rowheader" scope="row" className="block md:table-cell align-top font-serif font-medium text-lg md:text-base text-clay md:py-5 md:pr-6 md:whitespace-nowrap">{cell}</th>
                  ) : (
                    <td key={j} role="cell" className="block md:table-cell align-top mt-3 md:py-5 md:pr-6">
                      <span aria-hidden="true" className="block md:hidden text-sm font-medium text-bark">{block.columns[j]}</span>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "faqs":
      return (
        <section>
          <h2 className="font-serif text-display-md text-bark !mt-12 md:!mt-16 mb-6">{block.heading}</h2>
          <div className="border-t border-sand/40">
            {block.items.map((f) => (
              <div key={f.question} className="border-b border-sand/40 py-6">
                <h3 className="font-serif text-xl text-bark leading-snug mb-3">{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      );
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
      {content.map((block, i) => {
        const heading = content.slice(0, i).findLast((b) => b.type === "heading");
        return <Block key={i} block={block} label={heading?.type === "heading" ? heading.text : undefined} />;
      })}
    </div>
  );
}
