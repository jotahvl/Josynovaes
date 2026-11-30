import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyDetailClient } from "@/components/PropertyDetailClient";
import { PROPERTIES, getPropertyBySlug, getRelatedProperties } from "@/data/properties";

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: "Imóvel não encontrado" };
  }

  return {
    title: `${property.title} — ${property.neighborhood}, Praia Grande`,
    description: property.summary,
    openGraph: {
      title: `${property.title} | Jôsy Novaes`,
      description: property.shortSubtitle,
      images: [{ url: property.gallery[0].src, alt: property.gallery[0].alt }],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const related = getRelatedProperties(property.slug, 3);

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      <PropertyDetailClient property={property} />

      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] py-16 pb-28 lg:py-16 lg:pb-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
                Continue explorando
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--color-text-primary)] md:text-3xl">
                Outros imóveis da Jôsy em Praia Grande
              </h2>
            </div>

            <Link
              href="/imoveis"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-primary)] hover:underline"
            >
              <span>Ver todos os 6 imóveis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((item) => (
              <PropertyCard key={item.slug} property={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
