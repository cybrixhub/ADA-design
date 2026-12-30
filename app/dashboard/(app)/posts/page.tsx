import DocList from "@/components/dashboard/DocList";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { toRow } from "@/lib/cms/rows";
import { listDocs } from "@/lib/cms/service";

export default async function Page() {
  await requirePage();
  const docs = await listDocs("post");
  return (
    <>
      <PageTitle title="Blog">Published articles appear on /blog automatically, newest first.</PageTitle>
      <DocList collection="post" create="Write article" empty="No articles yet. Write the first one to start the blog." rows={docs.map((d) => toRow(d, d.data.category))} />
    </>
  );
}
