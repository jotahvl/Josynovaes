import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExplorer, type InitialCatalogFilters } from "@/components/CatalogExplorer";

export const metadata: Metadata = {
  title: "Imóveis para Temporada em Praia Grande e Litoral de SP",
  description:
    "Explore apartamentos completos para temporada na região de Praia Grande e litoral de São Paulo com reserva direta e sem taxas.",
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
    <div className="bg-[var(--color-paper)]">
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <h1 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
            Todos os imóveis para temporada
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-[var(--color-ink-2)]">
            Confira galeria, camas por quarto, comodidades e simulador de orçamento.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-[var(--container)] px-4 py-12 text-sm text-[var(--color-muted)] md:px-8 lg:px-12">
            Carregando imóveis...
          </div>
        }
      >
        <CatalogExplorer initial={initial} />
      </Suspense>
    </div>
  );
}
