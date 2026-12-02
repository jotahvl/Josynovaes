import Link from "next/link";
import { Bath, BedDouble, MapPin, Users } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatBRL } from "@/data/site";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

/** Card padrao da vitrine editorial com leitura imediata para familias e grupos. */
export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const cover = property.gallery[0];
  const badgeClasses =
    property.badge.variant === "cyan"
      ? "bg-[var(--color-brand-cyan-soft)] text-[var(--color-accent)]"
      : "bg-[var(--color-brand-sun-soft)] text-[var(--color-ink)]";

  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] transition-colors duration-[var(--dur-short)] hover:border-[var(--color-rule-2)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-paper-3)]">
        <img
          src={cover.src}
          alt={cover.alt}
          width={800}
          height={600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover"
        />
        <span
          className={`absolute left-3 top-3 rounded-[var(--radius-sm)] px-3 py-1 text-xs font-medium ${badgeClasses}`}
        >
          {property.badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[var(--color-muted)]">
            {property.neighborhood}, {property.typeLabel}
          </p>
          <span className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
            {property.areaSqm
              ? `${property.areaSqm} m²`
              : property.reviewCount > 0
                ? `★ ${property.rating.toFixed(2).replace(".", ",")} (${property.reviewCount})`
                : "Novo no site"}
          </span>
        </div>

        <h3 className="mt-2 font-display text-[22px] font-medium leading-[1.27] tracking-[-0.01em] text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] group-hover:text-[var(--color-accent)]">
          {property.title}
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm font-medium text-[var(--color-ink-2)]">
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            Até {property.maxGuests} hóspedes
          </span>
          <span className="inline-flex items-center gap-2">
            <BedDouble className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            {property.type === "suite"
              ? "1 suíte privativa"
              : property.bedrooms === 1
                ? "1 quarto"
                : `${property.bedrooms} quartos`}
          </span>
          <span className="inline-flex items-center gap-2">
            <Bath className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            {property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            {property.distanceLabel}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between border-t border-[var(--color-rule)] pt-4">
            <div>
              <span className="block text-xs font-normal text-[var(--color-muted)]">
                A partir de
              </span>
              <span className="text-lg font-semibold text-[var(--color-ink)] tabular-nums">
                {formatBRL(property.nightlyRate)}
              </span>
              <span className="text-sm font-normal text-[var(--color-ink-2)]">
                {" "}
                / noite
              </span>
            </div>

            <span className="text-sm font-medium text-[var(--color-accent)] underline underline-offset-4">
              Ver detalhes
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
