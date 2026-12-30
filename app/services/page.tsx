import PageView, { viewMetadata } from "@/components/cms/PageView";

// Publishing refreshes the page at once; the interval is for scheduled content.
export const revalidate = 600;

export const generateMetadata = () => viewMetadata("/services");

export default function Page() {
  return <PageView path="/services" />;
}
