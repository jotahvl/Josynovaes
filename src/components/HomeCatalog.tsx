"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

type QuickFilter = "todos" | "frente-mar" | "aviacao" | "caicara" | "guilhermina" | "tupi";

const PILLS: { id: QuickFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "frente-mar", label: "Pé na Areia" },
  { id: "aviacao", label: "Aviação" },
  { id: "caicara", label: "Caiçara" },
  { id: "guilhermina", label: "Guilhermina" },
  { id: "tupi", label: "Tupi" },
];

/** Vitrine da Home com filtro por estilo, seletor de bairro e contador transparente. */
export function HomeCatalog() {
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("todos");
  const [neighborhood, setNeighborhood] = useState<string>("todos");

  const filtered = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (quickFilter === "frente-mar" && !item.isBeachfront) return false;
      if (
        (quickFilter === "aviacao" ||
          quickFilter === "caicara" ||
          quickFilter === "guilhermina" ||
          quickFilter === "tupi") &&
        item.neighborhoodSlug !== quickFilter
      ) {
        return false;
      }
      if (neighborhood !== "todos" && item.neighborhoodSlug !== neighborhood) {
        return false;
      }
      return true;
    });
  }, [quickFilter, neighborhood]);

  return (
    <section id="imoveis" className="mx-auto max-w-[var(--container)] px-4 py-24 md:px-8 lg:px-12 lg:py-32">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
            Escolha seu imóvel na praia
          </h2>
          <p className="mt-3 max-w-[60ch] text-[length:var(--text-lead)] text-[var(--color-ink-2)]">
            Apartamentos completos a poucos passos da areia em Praia Grande.
          </p>
        </div>

        <Link
          href="/imoveis"
          className="inline-flex min-h-11 shrink-0 items-center self-start whitespace-nowrap text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-hover)] md:self-auto"
        >
          Ver catálogo completo
        </Link>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-b border-[var(--color-rule)] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filtrar imóveis por estilo"
        >
          {PILLS.map((pill) => {
            const active = quickFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={active}
                onClick={() => setQuickFilter(pill.id)}
                className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-[var(--dur-micro)] ${
                  active
                    ? "bg-[var(--color-field)] text-[var(--color-on-dark)]"
                    : "border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)] hover:text-[var(--color-ink)]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 lg:shrink-0 lg:flex-nowrap">
          <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[var(--color-ink-2)]">
            <span>Bairro:</span>
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              <option value="todos">Todos os bairros</option>
              <option value="aviacao">Aviação</option>
              <option value="caicara">Caiçara</option>
              <option value="guilhermina">Guilhermina</option>
              <option value="tupi">Tupi</option>
            </select>
          </label>

          <p className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--color-muted)] tabular-nums">
            Mostrando {filtered.length} de {PROPERTIES.length} imóveis
          </p>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((property, idx) => (
            <PropertyCard key={property.slug} property={property} priority={idx < 2} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-8 text-center">
          <p className="font-display text-xl font-medium text-[var(--color-ink)]">
            Nenhum imóvel combina esses dois filtros ao mesmo tempo
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-2)]">
            Limpe a seleção para visualizar todas as {PROPERTIES.length} opções disponíveis em Praia Grande.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuickFilter("todos");
              setNeighborhood("todos");
            }}
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
          >
            Mostrar todos os imóveis
          </button>
        </div>
      )}
    </section>
  );
}
