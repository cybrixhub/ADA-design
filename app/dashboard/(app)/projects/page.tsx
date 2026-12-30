import DocList from "@/components/dashboard/DocList";
import PageTitle from "@/components/dashboard/PageTitle";
import { hasRole, requirePage } from "@/lib/admin/auth";
import { toRow } from "@/lib/cms/rows";
import { listDocs } from "@/lib/cms/service";

export default async function Page() {
  const user = await requirePage();
  const docs = await listDocs("project");
  return (
    <>
      <PageTitle title="Projects">The order here is the order on the website.</PageTitle>
      <DocList collection="project" create="Add project" sortable={hasRole(user, "admin")} empty="No projects yet." rows={docs.map((d) => toRow(d, d.data.category))} />
    </>
  );
}
