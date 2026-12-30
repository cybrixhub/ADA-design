import DocList from "@/components/dashboard/DocList";
import PageTitle from "@/components/dashboard/PageTitle";
import { requirePage } from "@/lib/admin/auth";
import { toRow } from "@/lib/cms/rows";
import { listDocs } from "@/lib/cms/service";

export default async function Page() {
  await requirePage();
  const docs = (await listDocs("page")).filter((d) => d.id.startsWith("/services/"));
  return (
    <>
      <PageTitle title="Services">The seven ADA Design services. Each one has its own page, FAQs, SEO and schema.</PageTitle>
      <DocList collection="page" empty="No services found." rows={docs.map((d) => toRow(d))} />
    </>
  );
}
