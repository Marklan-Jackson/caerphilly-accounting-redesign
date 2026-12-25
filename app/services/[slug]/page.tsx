import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { services } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.detail?.introduction ?? service.description,
    alternates: { canonical: `/services/${service.slug}/` },
    ...(service.detail ? {} : { robots: { index: false } }),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  if (service.detail) {
    return <ServiceDetailPage service={service} />;
  }

  return <PlaceholderPage title={service.title} />;
}
