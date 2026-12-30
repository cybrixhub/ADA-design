import PageView, { viewMetadata } from "@/components/cms/PageView";

export const dynamic = "force-dynamic";

export const generateMetadata = () => viewMetadata("/");

export default function Page() {
  return <PageView path="/" />;
}
