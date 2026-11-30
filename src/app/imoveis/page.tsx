import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExplorer, type InitialCatalogFilters } from "@/components/CatalogExplorer";

export const metadata: Metadata = {
  title: "Imóveis para Temporada em Praia Grande",
  description:
    "Explore apartamentos, casa com piscina e kitnets frente-mar na Aviação, Tupi, Caiçara e Guilhermina com reserva direta.",
};

function readParam(val: string | string[] | undefined): string | undefined {
  return Array.isArray(val) ? val[0] : val;
}

export default async function ImoveisPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const initial: InitialCatalogFilters = {
    bairro: readParam(sp.bairro),
    tipo: readParam(sp.tipo),
    hospedes: readParam(sp.hospedes),
    frenteMar: readParam(sp.frenteMar),
    checkin: readParam(sp.checkin),
    checkout: readParam(sp.checkout),
  };

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      <section className="border-b border-[var(--color-border-subtle)] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
            Catálogo Oficial · Praia Grande (SP)
          </p>
          <h1 className="mt-2 font-display text-[32px] font-semibold leading-[1.15] text-[var(--color-text-primary)] md:text-[42px]">
            Todos os imóveis para temporada
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-[var(--color-text-secondary)]">
            Clique em qualquer propriedade para conferir a galeria completa, camas por quarto, lista
            de comodidades, mapa aproximado e simulador de orçamento sem taxas extras.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1280px] px-4 py-12 text-sm text-[var(--color-text-muted)] md:px-8 lg:px-12">
            Carregando imóveis...
          </div>
        }
      >
        <CatalogExplorer initial={initial} />
      </Suspense>
    </div>
  );
}
