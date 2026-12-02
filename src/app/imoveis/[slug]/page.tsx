import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    title: `${property.title}, ${property.neighborhood}, Praia Grande`,
    description: property.summary,
    alternates: {
      canonical: `/imoveis/${property.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Jôsy Novaes Temporada",
      url: `/imoveis/${property.slug}`,
      title: `${property.title} | Jôsy Novaes`,
      description: property.shortSubtitle,
      images: [
        {
          url: `/images/imoveis/${property.slug}/og.jpg`,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: property.gallery[0].alt,
        },
        {
          url: "/images/og-share.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "Orla e calçadão da Praia Grande com coqueiros e quiosques à beira-mar",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.title} | Jôsy Novaes`,
      description: property.shortSubtitle,
      images: [`/images/imoveis/${property.slug}/og.jpg`],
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
    <div className="bg-[var(--color-paper)]">
      <PropertyDetailClient property={property} />

      <section className="border-t border-[var(--color-rule)] bg-[var(--color-paper-3)] py-16 pb-28 lg:py-20 lg:pb-20">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)] md:text-3xl">
              Outros imóveis da Jôsy em Praia Grande
            </h2>

            <Link
              href="/imoveis"
              className="text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-hover)]"
            >
              Ver todos os imóveis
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
