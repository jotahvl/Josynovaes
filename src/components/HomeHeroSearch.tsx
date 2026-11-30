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
      className="mt-6 grid grid-cols-1 gap-3 rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4 shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_152px_192px_auto] lg:items-end lg:gap-3 lg:p-4"
    >
      <label className="flex flex-col gap-1 px-1 text-left">
        <span className="text-xs font-medium text-[var(--color-muted)]">
          Check-in
        </span>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
        />
      </label>

      <label className="flex flex-col gap-1 px-1 text-left">
        <span className="text-xs font-medium text-[var(--color-muted)]">
          Check-out
        </span>
        <input
          type="date"
          value={checkOut}
          min={checkIn || undefined}
          onChange={(e) => setCheckOut(e.target.value)}
          className="h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
        />
      </label>

      <label className="flex flex-col gap-1 px-1 text-left">
        <span className="text-xs font-medium text-[var(--color-muted)]">
          Hóspedes
        </span>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
        >
          <option value="2">2+ hóspedes</option>
          <option value="4">4+ hóspedes</option>
          <option value="6">6+ hóspedes</option>
          <option value="8">8+ hóspedes</option>
          <option value="10">Até 10 hóspedes</option>
        </select>
      </label>

      <label className="flex flex-col gap-1 px-1 text-left">
        <span className="text-xs font-medium text-[var(--color-muted)]">
          Bairro ou perfil
        </span>
        <select
          value={filterChoice}
          onChange={(e) => setFilterChoice(e.target.value)}
          className="h-12 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
        >
          <option value="todos">Todos os bairros</option>
          <option value="frente-mar">Pé na areia / frente mar</option>
          <option value="aviacao">Aviação</option>
          <option value="tupi">Tupi</option>
          <option value="caicara">Caiçara (casa com piscina)</option>
          <option value="guilhermina">Guilhermina</option>
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)] sm:col-span-2 lg:col-span-1"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Buscar imóveis</span>
      </button>
    </form>
  );
}
