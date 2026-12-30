import PageView, { viewMetadata } from "@/components/cms/PageView";

export const dynamic = "force-dynamic";

export const generateMetadata = () => viewMetadata("/projects");

export default function Page() {
  return <PageView path="/projects" />;
}
