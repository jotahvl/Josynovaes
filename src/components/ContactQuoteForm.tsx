"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { buildWhatsAppUrl, formatDateBR } from "@/data/site";

/** Formulario de orcamento direto (/contato) que gera mensagem pronta para o WhatsApp da Josy. */
export function ContactQuoteForm() {
  const [name, setName] = useState("");
  const [propertySlug, setPropertySlug] = useState(PROPERTIES[0].slug);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("4");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedProperty = PROPERTIES.find((p) => p.slug === propertySlug);

  function buildMessage() {
    const propertyLabel =
      propertySlug === "indefinido"
        ? "Ainda escolhendo o melhor imóvel"
        : `${selectedProperty?.title} (${selectedProperty?.neighborhood})`;
    const datesLabel =
      checkIn || checkOut
        ? `${checkIn ? formatDateBR(checkIn) : "A definir"} até ${
            checkOut ? formatDateBR(checkOut) : "A definir"
          }`
        : "Datas flexíveis / a definir";

    return [
      `Olá Jôsy! Gostaria de solicitar um orçamento de temporada em Praia Grande.`,
      name.trim() ? `• Nome: ${name.trim()}` : null,
      `• Imóvel: ${propertyLabel}`,
      `• Período: ${datesLabel}`,
      `• Hóspedes: ${guests}`,
      notes.trim() ? `• Observações: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const url = buildWhatsAppUrl(buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 md:p-8"
    >
      <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
        Solicite cotação personalizada
      </h2>
      <p className="mt-2 text-sm text-[var(--color-ink-2)]">
        Preencha os detalhes abaixo para abrir o WhatsApp com sua mensagem já organizada.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-xs font-medium text-[var(--color-muted)]">
            Seu nome
          </span>
          <input
            type="text"
            required
            placeholder="Ex.: Mariana Oliveira"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[var(--color-muted)]">
            Imóvel de interesse
          </span>
          <select
            value={propertySlug}
            onChange={(e) => setPropertySlug(e.target.value)}
            className="mt-2 h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
          >
            {PROPERTIES.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title} ({p.neighborhood}, até {p.maxGuests} pessoas)
              </option>
            ))}
            <option value="indefinido">Ainda não decidi, quero recomendação da Jôsy</option>
          </select>
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Check-in
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-2 h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Check-out
            </span>
            <input
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-2 h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              Hóspedes
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="mt-2 h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm font-medium text-[var(--color-ink)]"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={String(num)}>
                  {num} {num === 1 ? "pessoa" : "pessoas"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-medium text-[var(--color-muted)]">
            Observações (crianças, pet, vagas extras)
          </span>
          <textarea
            rows={3}
            placeholder="Conte quantas famílias vão, se há crianças pequenas ou alguma preferência."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-2 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] p-3 text-sm font-medium text-[var(--color-ink)]"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="btn-nowrap inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enviar pelo WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-nowrap inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-6 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]"
        >
          {copied ? <Check className="h-4 w-4 text-[var(--color-success)]" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? "Resumo copiado" : "Copiar resumo"}</span>
        </button>
      </div>
    </form>
  );
}
