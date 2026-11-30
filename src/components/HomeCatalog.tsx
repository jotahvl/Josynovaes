"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

type QuickFilter = "todos" | "frente-mar" | "apartamento" | "casa" | "kitnet";

const PILLS: { id: QuickFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "frente-mar", label: "Frente Mar" },
  { id: "apartamento", label: "Apartamentos" },
  { id: "casa", label: "Casa com Piscina" },
  { id: "kitnet", label: "Kitnets e Kitão" },
];

/** Vitrine da Home com pilulas rapidas, seletor de bairro e contador transparente. */
export function HomeCatalog() {
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("todos");
  const [neighborhood, setNeighborhood] = useState<string>("todos");

  const filtered = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (quickFilter === "frente-mar" && !item.isBeachfront) return false;
      if (
        (quickFilter === "apartamento" ||
          quickFilter === "casa" ||
          quickFilter === "kitnet") &&
        item.type !== quickFilter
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
    <section id="imoveis" className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
            Portfólio Jôsy Novaes · Praia Grande
          </p>
          <h2 className="mt-2 font-display text-[26px] font-semibold leading-[1.23] tracking-[-0.015em] text-[var(--color-text-primary)] md:text-[34px]">
            Escolha seu imóvel na praia
          </h2>
          <p className="mt-2 max-w-[65ch] text-base text-[var(--color-text-secondary)]">
            Apartamentos, casa com piscina e kitnets a poucos passos da areia nos bairros Aviação, Tupi, Caiçara e Guilhermina.
          </p>
        </div>

        <Link
          href="/imoveis"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-[8px] border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] md:self-auto"
        >
          <span>Abrir catálogo completo</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-b border-[var(--color-border-subtle)] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          role="group"
          aria-label="Filtrar imóveis por estilo"
        >
          {PILLS.map((pill) => {
            const active = quickFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setQuickFilter(pill.id)}
                className={`min-h-11 shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--color-brand-primary)] text-white"
                    : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 lg:shrink-0 lg:flex-nowrap">
          <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[var(--color-text-secondary)]">
            <span>Bairro:</span>
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="h-11 rounded-[8px] border border-[var(--color-border-strong)] bg-white px-3 text-sm font-semibold text-[var(--color-text-primary)]"
            >
              <option value="todos">Todos os bairros</option>
              <option value="aviacao">Aviação</option>
              <option value="tupi">Tupi</option>
              <option value="caicara">Caiçara</option>
              <option value="guilhermina">Guilhermina</option>
            </select>
          </label>

          <p className="shrink-0 whitespace-nowrap text-sm font-medium text-[var(--color-text-muted)] tabular-nums">
            Mostrando {filtered.length} de {PROPERTIES.length} imóveis disponíveis
          </p>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-8 text-center">
          <p className="font-display text-xl font-semibold text-[var(--color-text-primary)]">
            Nenhum imóvel combina esses dois filtros ao mesmo tempo
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Limpe a seleção para visualizar todas as 6 opções disponíveis em Praia Grande.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuickFilter("todos");
              setNeighborhood("todos");
            }}
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center rounded-[8px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-brand-primary-hover)]"
          >
            Mostrar todos os imóveis
          </button>
        </div>
      )}
    </section>
  );
}
