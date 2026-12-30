import PageView, { viewMetadata } from "@/components/cms/PageView";
import { services } from "@/lib/services";

type PageProps = { params: Promise<{ slug: string }> };

// Only the services in lib/services.ts exist; PageView returns a 404 for other URLs.
export const revalidate = 600;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  return viewMetadata(`/services/${(await params).slug}`);
}

export default async function ServicePage({ params }: PageProps) {
  return <PageView path={`/services/${(await params).slug}`} />;
}
