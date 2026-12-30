import DocList from "@/components/dashboard/DocList";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { toRow } from "@/lib/cms/rows";
import { listDocs } from "@/lib/cms/service";

export default async function Page() {
  await requirePage();
  const docs = (await listDocs("page")).filter((d) => !d.id.startsWith("/services/"));
  return (
    <>
      <PageTitle title="Pages">Every page of the website except services, projects and articles.</PageTitle>
      <DocList collection="page" create="Create page" empty="No pages yet." rows={docs.map((d) => toRow(d))} />
    </>
  );
}
