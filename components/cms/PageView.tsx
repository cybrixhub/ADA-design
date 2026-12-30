import type { Metadata } from "next";
import JsonLd from "@/components/cms/JsonLd";
import { Sections } from "@/components/cms/registry";
import { getPage, redirectOrNotFound } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/cms/metadata";

/** Renders a website page from its published dashboard version or the default content */
export default async function PageView({ path }: { path: string }) {
  const page = (await getPage(path)) ?? (await redirectOrNotFound(path));
  const content = (
    <>
      <JsonLd path={path} schemas={page.schemas} />
      <Sections sections={page.sections ?? []} />
    </>
  );
  return path.startsWith("/services") ? <main className="min-h-screen bg-off-white">{content}</main> : content;
}

export async function viewMetadata(path: string): Promise<Metadata> {
  const page = await getPage(path);
  return page ? pageMetadata(path, page) : {};
}
