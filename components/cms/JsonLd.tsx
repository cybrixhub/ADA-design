import { getGlobalSchemas } from "@/lib/cms/content";
import { parseSchema } from "@/lib/cms/schema";
import type { SchemaEntry } from "@/lib/cms/types";

/** Global schemas for this path, then the page's own. Invalid JSON is never output. */
export default async function JsonLd({ path, schemas = [] }: { path: string; schemas?: SchemaEntry[] }) {
  const blocks = [...(await getGlobalSchemas(path)), ...schemas].flatMap((e) => {
    const { value } = parseSchema(e.json);
    return value ? [JSON.stringify(value).replace(/</g, "\\u003c")] : [];
  });
  return (
    <>
      {blocks.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
    </>
  );
}
