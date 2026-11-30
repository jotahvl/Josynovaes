"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, Waves, AirVent, PawPrint, RotateCcw } from "lucide-react";
import { PROPERTIES, type PropertyType } from "@/data/properties";
import { formatDateBR } from "@/data/site";
import { PropertyCard } from "./PropertyCard";

export interface InitialCatalogFilters {
  bairro?: string;
  tipo?: string;
  hospedes?: string;
  frenteMar?: string;
  checkin?: string;
  checkout?: string;
}

type SortOption = "recomendados" | "menor-preco" | "maior-capacidade";

/** Explorador completo do catalogo (/imoveis) com filtros praticos para portfolio de 6 a 15 imoveis. */
export function CatalogExplorer({ initial }: { initial: InitialCatalogFilters }) {
  const [neighborhood, setNeighborhood] = useState(initial.bairro || "todos");
  const [type, setType] = useState<string>(initial.tipo || "todos");
  const [minGuests, setMinGuests] = useState<number>(
    Number.parseInt(initial.hospedes || "1", 10) || 1
  );
  const [onlyBeachfront, setOnlyBeachfront] = useState(initial.frenteMar === "1");
  const [onlyPool, setOnlyPool] = useState(false);
  const [onlyPets, setOnlyPets] = useState(false);
  const [onlyAC, setOnlyAC] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("recomendados");

  const filtered = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (neighborhood !== "todos" && p.neighborhoodSlug !== neighborhood) return false;
      if (type !== "todos" && p.type !== (type as PropertyType)) return false;
      if (p.maxGuests < minGuests) return false;
      if (onlyBeachfront && !p.isBeachfront) return false;
      if (onlyPool && !p.hasPool) return false;
      if (onlyPets && !p.acceptsPets) return false;
      if (onlyAC && !p.hasAirConditioning) return false;
      return true;
    });

    if (sortBy === "menor-preco") {
      return [...list].sort((a, b) => a.nightlyRate - b.nightlyRate);
    }
    if (sortBy === "maior-capacidade") {
      return [...list].sort((a, b) => b.maxGuests - a.maxGuests);
    }
    return list;
  }, [neighborhood, type, minGuests, onlyBeachfront, onlyPool, onlyPets, onlyAC, sortBy]);

  const hasActiveFilters =
    neighborhood !== "todos" ||
    type !== "todos" ||
    minGuests > 1 ||
    onlyBeachfront ||
    onlyPool ||
    onlyPets ||
    onlyAC;

  function resetFilters() {
    setNeighborhood("todos");
    setType("todos");
    setMinGuests(1);
    setOnlyBeachfront(false);
    setOnlyPool(false);
    setOnlyPets(false);
    setOnlyAC(false);
    setSortBy("recomendados");
  }

  return (
    <div className="mx-auto max-w-[var(--container)] px-4 pb-20 pt-8 md:px-8 lg:px-12">
      {(initial.checkin || initial.checkout) && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-focus)]/40 bg-[var(--color-brand-cyan-soft)] px-4 py-3 text-sm text-[var(--color-ink)]">
          <span>
            <strong>Período pesquisado:</strong>{" "}
            {initial.checkin ? formatDateBR(initial.checkin) : "A definir"} até{" "}
            {initial.checkout ? formatDateBR(initial.checkout) : "A definir"}. Abra qualquer imóvel para simular o total exato e confirmar disponibilidade no WhatsApp.
          </span>
        </div>
      )}

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-rule)] pb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
            <SlidersHorizontal className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Filtrar imóveis em Praia Grande</span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] px-3 text-xs font-semibold text-[var(--color-accent)] hover:bg-[var(--color-paper-3)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar filtros
              </button>
            )}
            <span className="text-sm font-medium text-[var(--color-muted)] tabular-nums">
              {filtered.length} de {PROPERTIES.length} imóveis
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Bairro
            </span>
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              <option value="todos">Todos os bairros</option>
              <option value="aviacao">Aviação (2)</option>
              <option value="tupi">Tupi (1)</option>
              <option value="caicara">Caiçara (1)</option>
              <option value="guilhermina">Guilhermina (2)</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Tipo de imóvel
            </span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              <option value="todos">Todos os tipos</option>
              <option value="apartamento">Apartamentos</option>
              <option value="casa">Casa inteira</option>
              <option value="kitnet">Kitnets e Kitão</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Capacidade mínima
            </span>
            <select
              value={String(minGuests)}
              onChange={(e) => setMinGuests(Number(e.target.value))}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              <option value="1">Qualquer capacidade</option>
              <option value="4">Pelo menos 4 hóspedes</option>
              <option value="6">Pelo menos 6 hóspedes</option>
              <option value="8">Pelo menos 8 hóspedes</option>
              <option value="10">Até 10 hóspedes</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Ordenar por
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              <option value="recomendados">Recomendados</option>
              <option value="menor-preco">Menor diária</option>
              <option value="maior-capacidade">Maior capacidade</option>
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={onlyBeachfront}
            onClick={() => setOnlyBeachfront((v) => !v)}
            className={`btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-[var(--dur-micro)] ${
              onlyBeachfront
                ? "bg-[var(--color-field)] text-[var(--color-on-dark)]"
                : "border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)]"
            }`}
          >
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            Frente Mar / Pé na Areia
          </button>

          <button
            type="button"
            aria-pressed={onlyAC}
            onClick={() => setOnlyAC((v) => !v)}
            className={`btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-[var(--dur-micro)] ${
              onlyAC
                ? "bg-[var(--color-field)] text-[var(--color-on-dark)]"
                : "border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)]"
            }`}
          >
            <AirVent className="h-3.5 w-3.5" aria-hidden="true" />
            Com Ar-condicionado
          </button>

          <button
            type="button"
            aria-pressed={onlyPool}
            onClick={() => setOnlyPool((v) => !v)}
            className={`btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-[var(--dur-micro)] ${
              onlyPool
                ? "bg-[var(--color-field)] text-[var(--color-on-dark)]"
                : "border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)]"
            }`}
          >
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            Com Piscina Privativa
          </button>

          <button
            type="button"
            aria-pressed={onlyPets}
            onClick={() => setOnlyPets((v) => !v)}
            className={`btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-[var(--dur-micro)] ${
              onlyPets
                ? "bg-[var(--color-field)] text-[var(--color-on-dark)]"
                : "border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink-2)] hover:border-[var(--color-rule-2)]"
            }`}
          >
            <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
            Aceita Pet
          </button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((property, idx) => (
            <PropertyCard key={property.slug} property={property} priority={idx < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-8 text-center">
          <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
            Nenhum imóvel encontrado com essa combinação
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-2)]">
            Experimente remover um dos filtros ou clique abaixo para ver todo o portfólio em Praia Grande.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-11 cursor-pointer items-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
