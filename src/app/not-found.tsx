import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded-[8px] bg-[var(--color-brand-cyan-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
        Página não encontrada
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold text-[var(--color-text-primary)] md:text-4xl">
        Não encontramos esse imóvel ou endereço
      </h1>
      <p className="mt-3 text-base text-[var(--color-text-secondary)]">
        O link pode ter mudado ou digitado incorretamente. Volte à vitrine para ver todos os 6
        imóveis disponíveis em Praia Grande.
      </p>
      <Link
        href="/imoveis"
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-[8px] bg-[var(--color-brand-primary)] px-6 text-sm font-semibold text-white hover:bg-[var(--color-brand-primary-hover)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Ver imóveis disponíveis</span>
      </Link>
    </section>
  );
}
