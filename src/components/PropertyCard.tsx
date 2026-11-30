import Link from "next/link";
import { ArrowRight, Bath, BedDouble, MapPin, Star, Users } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatBRL } from "@/data/site";

interface PropertyCardProps {
  property: Property;
}

/** Card padrao da vitrine seguindo exatamente a ordem de campos do DESIGN.md. */
export function PropertyCard({ property }: PropertyCardProps) {
  const cover = property.gallery[0];
  const badgeClasses =
    property.badge.variant === "cyan"
      ? "bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]"
      : "bg-[var(--color-brand-sun-soft)] text-[var(--color-text-primary)]";

  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-subtle)]">
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-3 top-3 rounded-[8px] px-3 py-1 text-xs font-semibold shadow-sm ${badgeClasses}`}
        >
          {property.badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
            {property.neighborhood} · {property.typeLabel}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-text-primary)] tabular-nums">
            <Star
              className="h-3.5 w-3.5 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
              aria-hidden="true"
            />
            {property.rating.toFixed(2).replace(".", ",")}
          </span>
        </div>

        <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.27] tracking-[-0.01em] text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-primary)]">
          {property.title}
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm font-medium text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
            Até {property.maxGuests} hóspedes
          </span>
          <span className="inline-flex items-center gap-2">
            <BedDouble className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {property.bedrooms === 1 ? "1 ambiente" : `${property.bedrooms} quartos`}
          </span>
          <span className="inline-flex items-center gap-2">
            <Bath className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {property.distanceLabel}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between border-t border-[var(--color-border-subtle)] pt-4">
            <div>
              <span className="block text-xs font-medium text-[var(--color-text-muted)]">
                A partir de
              </span>
              <span className="text-lg font-bold text-[var(--color-text-primary)] tabular-nums">
                {formatBRL(property.nightlyRate)}
              </span>
              <span className="text-sm font-normal text-[var(--color-text-secondary)]">
                {" "}
                / noite
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-brand-primary)] transition-transform group-hover:translate-x-0.5">
              Ver imóvel
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
