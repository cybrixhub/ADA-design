import PageView, { viewMetadata } from "@/components/cms/PageView";

type PageProps = { params: Promise<{ slug: string }> };

// Pages created in the dashboard. Anything else here returns a 404.
export const revalidate = 600;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: PageProps) {
  return viewMetadata(`/${(await params).slug}`);
}

export default async function CustomPage({ params }: PageProps) {
  return <PageView path={`/${(await params).slug}`} />;
}
