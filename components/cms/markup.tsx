import { Fragment } from "react";
import Link from "next/link";

// Light text formatting used in CMS fields:
//   headings:   line breaks, and *text* for the accent colour
//   paragraphs: [text](/link)

export function Heading({ text, em = "text-terracotta" }: { text?: string; em?: string }) {
  const lines = (text ?? "").split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line.split(/(\*[^*]+\*)/).map((part, j) =>
            part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
              <em key={j} className={em}>{part.slice(1, -1)}</em>
            ) : (
              part
            ),
          )}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

/** Plain text with line breaks */
export function Lines({ text }: { text?: string }) {
  return <Heading text={(text ?? "").replace(/\*/g, "")} />;
}

export function CmsLink({ href, className, children, ...rest }: {
  href?: string; className?: string; children: React.ReactNode; "aria-label"?: string;
}) {
  const url = href || "/";
  if (url.startsWith("/")) return <Link href={url} className={className} {...rest}>{children}</Link>;
  const external = /^https?:/.test(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={url} className={className} {...external} {...rest}>{children}</a>;
}

export function Rich({
  text,
  linkClass = "text-terracotta underline underline-offset-4 hover:text-bark transition-colors",
}: { text?: string; linkClass?: string }) {
  return (
    <>
      {(text ?? "").split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (!m) return part;
        return m[2].startsWith("/") ? (
          <Link key={i} href={m[2]} className={linkClass}>{m[1]}</Link>
        ) : (
          <a key={i} href={m[2]} className={linkClass}>{m[1]}</a>
        );
      })}
    </>
  );
}

export const pad2 = (i: number) => String(i + 1).padStart(2, "0");
