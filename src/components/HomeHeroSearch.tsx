"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/** Barra de busca enxuta do Hero (4 controles simples + acao primaria). */
export function HomeHeroSearch() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("4");
  const [filterChoice, setFilterChoice] = useState("todos");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    if (guests && guests !== "1") params.set("hospedes", guests);

    if (filterChoice === "frente-mar") {
      params.set("frenteMar", "1");
    } else if (filterChoice !== "todos") {
      params.set("bairro", filterChoice);
    }

    const qs = params.toString();
    router.push(qs ? `/imoveis?${qs}` : "/imoveis");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 grid grid-cols-1 gap-3 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-lg)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_152px_192px_auto] lg:items-end lg:gap-3 lg:p-4"
    >
      <label className="flex flex-col gap-1 px-2 py-1 text-left">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          Check-in
        </span>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3 text-sm font-medium text-[var(--color-text-primary)]"
        />
      </label>

      <label className="flex flex-col gap-1 px-2 py-1 text-left">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          Check-out
        </span>
        <input
          type="date"
          value={checkOut}
          min={checkIn || undefined}
          onChange={(e) => setCheckOut(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3 text-sm font-medium text-[var(--color-text-primary)]"
        />
      </label>

      <label className="flex flex-col gap-1 px-2 py-1 text-left">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          Hóspedes
        </span>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3 text-sm font-medium text-[var(--color-text-primary)]"
        >
          <option value="2">2+ hóspedes</option>
          <option value="4">4+ hóspedes</option>
          <option value="6">6+ hóspedes</option>
          <option value="8">8+ hóspedes</option>
          <option value="10">Até 10 hóspedes</option>
        </select>
      </label>

      <label className="flex flex-col gap-1 px-2 py-1 text-left">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          Bairro ou Perfil
        </span>
        <select
          value={filterChoice}
          onChange={(e) => setFilterChoice(e.target.value)}
          className="h-11 w-full rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3 text-sm font-medium text-[var(--color-text-primary)]"
        >
          <option value="todos">Todos os bairros</option>
          <option value="frente-mar">Pé na Areia / Frente Mar</option>
          <option value="aviacao">Aviação</option>
          <option value="tupi">Tupi</option>
          <option value="caicara">Caiçara (Casa c/ Piscina)</option>
          <option value="guilhermina">Guilhermina</option>
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[var(--color-brand-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-primary-hover)] sm:col-span-2 lg:col-span-1"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span>Buscar imóveis</span>
      </button>
    </form>
  );
}
