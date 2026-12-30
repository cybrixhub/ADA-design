import { notFound, redirect } from "next/navigation";
import DocEditor from "@/components/dashboard/DocEditor";
import { hasRole, requirePage } from "@/lib/admin/auth";
import { getServiceLinks, toPost } from "@/lib/cms/content";
import { blogPostingSchema } from "@/lib/cms/post-schema";
import { getDoc, listDocs } from "@/lib/cms/service";
import { readHistory } from "@/lib/cms/store";
import type { Collection } from "@/lib/cms/types";
import { categories } from "@/lib/projects";

type Props = { searchParams: Promise<{ c?: string; id?: string; tab?: string }> };

export default async function EditPage({ searchParams }: Props) {
  const user = await requirePage();
  const { c, id, tab } = await searchParams;
  if (!c || !id || !["page", "post", "project", "set"].includes(c)) notFound();
  const collection = c as Collection;
  if (collection === "set" && id !== "testimonials" && !hasRole(user, id === "schemas" ? "super" : "admin")) redirect("/dashboard?denied=1");

  const [doc, history, projects, services, posts, schemas] = await Promise.all([
    getDoc(collection, id), readHistory(collection, id), listDocs("project"), getServiceLinks(), listDocs("post"), getDoc("set", "schemas"),
  ]);
  if (!doc) notFound();
  const postCategories = posts.map((p) => String(p.data.category ?? ""));
  const projectCategories = [...categories, ...projects.map((p) => String(p.data.category ?? ""))];

  return (
    <DocEditor
      key={`${collection}:${id}`}
      doc={doc}
      role={user.role}
      history={history}
      globals={schemas?.live?.schemas ?? []}
      autoSchema={collection === "post" ? JSON.stringify(blogPostingSchema(toPost(id, doc.data))) : null}
      startTab={id === "schemas" ? "schema" : tab === "seo" || tab === "schema" ? tab : "content"}
      options={{
        projects: projects.filter((p) => p.live).map((p) => ({ value: p.id, label: p.data.title })),
        services: services.map((s) => ({ value: s.slug, label: s.title })),
        posts: posts.map((p) => ({ value: p.id, label: p.data.title })),
        categories: [...new Set(collection === "post" ? postCategories : projectCategories)].filter(Boolean).sort(),
      }}
    />
  );
}
