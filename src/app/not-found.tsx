import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-medium text-[var(--color-ink)] md:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-base text-[var(--color-ink-2)]">
        O endereço pode ter mudado. Veja os 2 apartamentos disponíveis.
      </p>
      <Link
        href="/imoveis"
        className="btn-nowrap mt-6 inline-flex min-h-12 items-center whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
      >
        Ver imóveis disponíveis
      </Link>
    </section>
  );
}
