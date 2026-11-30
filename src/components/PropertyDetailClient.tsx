"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BedDouble,
  BedSingle,
  Check,
  ChevronRight,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  Sofa,
  Star,
} from "lucide-react";
import type { Property } from "@/data/properties";
import { SITE, buildWhatsAppUrl, formatBRL, formatDateBR } from "@/data/site";
import { AmenityIcon } from "./AmenityIcon";
import { AmenitiesModal } from "./AmenitiesModal";
import { DateRangeCalendar } from "./DateRangeCalendar";
import { PropertyGallery } from "./PropertyGallery";

interface PropertyDetailClientProps {
  property: Property;
}

const BED_ICON_MAP = {
  double: BedDouble,
  single: BedSingle,
  bunk: BedDouble,
  sofa: Sofa,
};

function countNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

/** Pagina detalhada do imovel no padrao funcional Airbnb com reserva direta via WhatsApp. */
export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(Math.min(2, property.maxGuests));
  const [children, setChildren] = useState(0);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);

  const storageKey = `josy-saved-${property.slug}`;

  useEffect(() => {
    try {
      setSaved(window.localStorage.getItem(storageKey) === "1");
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }, [storageKey]);

  const totalGuests = adults + children;
  const nights = useMemo(() => countNights(checkIn, checkOut), [checkIn, checkOut]);
  const belowMinNights = nights > 0 && nights < property.minNights;
  const staySubtotal = nights * property.nightlyRate;
  const estimatedTotal = nights > 0 ? staySubtotal + property.cleaningFee : 0;

  function toggleSave() {
    const next = !saved;
    setSaved(next);
    try {
      window.localStorage.setItem(storageKey, next ? "1" : "0");
    } catch {
      // Ignore storage errors
    }
  }

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  }

  const reserveWhatsAppUrl = useMemo(() => {
    const periodText =
      checkIn && checkOut && nights > 0
        ? `para o período de ${formatDateBR(checkIn)} a ${formatDateBR(checkOut)} (${nights} ${
            nights === 1 ? "diária" : "diárias"
          })`
        : "(datas a definir)";
    const totalText =
      nights > 0
        ? ` Simulação no site: ${formatBRL(estimatedTotal)} (diárias + limpeza, R$ 0 de taxa de plataforma).`
        : "";
    return buildWhatsAppUrl(
      `Olá Jôsy! Gostaria de consultar disponibilidade e reservar o imóvel *${property.title}* (${property.neighborhood}, Praia Grande) ${periodText} para ${totalGuests} ${
        totalGuests === 1 ? "hóspede" : "hóspedes"
      } (${adults} adultos, ${children} crianças).${totalText}`
    );
  }, [property.title, property.neighborhood, checkIn, checkOut, nights, totalGuests, adults, children, estimatedTotal]);

  const questionsWhatsAppUrl = buildWhatsAppUrl(
    `Olá Jôsy! Tenho uma dúvida sobre o imóvel *${property.title}* (${property.neighborhood} · Praia Grande).`
  );

  const ratingEntries = [
    { label: "Limpeza", score: property.ratingBreakdown.limpeza },
    { label: "Exatidão do anúncio", score: property.ratingBreakdown.exatidao },
    { label: "Check-in e entrada", score: property.ratingBreakdown.checkin },
    { label: "Comunicação", score: property.ratingBreakdown.comunicacao },
    { label: "Localização", score: property.ratingBreakdown.localizacao },
    { label: "Custo-benefício", score: property.ratingBreakdown.custoBeneficio },
  ];

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    property.mapQuery
  )}`;

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-28 pt-6 md:px-8 lg:px-12 lg:pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--color-text-muted)]">
        <Link href="/" className="hover:text-[var(--color-brand-primary)]">
          Início
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/imoveis" className="hover:text-[var(--color-brand-primary)]">
          Imóveis
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-[var(--color-text-primary)]">{property.title}</span>
      </nav>

      {/* Cabecalho do Imovel */}
      <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
            {property.neighborhood} · {property.typeLabel} · Praia Grande (SP)
          </p>
          <h1 className="mt-1 font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-text-primary)] md:text-[42px]">
            {property.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-text-primary)] tabular-nums">
              <Star
                className="h-4 w-4 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                aria-hidden="true"
              />
              {property.rating.toFixed(2).replace(".", ",")}
              <a href="#avaliacoes" className="ml-1 font-normal text-[var(--color-text-muted)] underline underline-offset-2">
                ({property.reviewCount} avaliações)
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
              {property.distanceLabel} ({property.neighborhood})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
          >
            {copied ? <Check className="h-4 w-4 text-[var(--color-success)]" /> : <Share2 className="h-4 w-4" />}
            <span>{copied ? "Link copiado!" : "Compartilhar"}</span>
          </button>

          <button
            type="button"
            onClick={toggleSave}
            aria-pressed={saved}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
          >
            <Heart
              className={`h-4 w-4 ${
                saved ? "fill-[var(--color-error)] text-[var(--color-error)]" : ""
              }`}
            />
            <span>{saved ? "Salvo" : "Salvar"}</span>
          </button>
        </div>
      </div>

      {/* Galeria em Mosaico */}
      <PropertyGallery photos={property.gallery} title={property.title} />

      {/* Conteudo 2 Colunas: Esquerda detalhada + Direita Card Sticky */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <div className="space-y-10">
          {/* Resumo rapido + Anfitria */}
          <section className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                {property.typeLabel} inteiro · Anfitriã {SITE.brandName}
              </h2>
              <p className="mt-2 text-[15px] font-medium text-[var(--color-text-secondary)]">
                Até {property.maxGuests} hóspedes ·{" "}
                {property.bedrooms === 1 ? "1 ambiente" : `${property.bedrooms} quartos`} ·{" "}
                {property.beds} camas · {property.bathrooms}{" "}
                {property.bathrooms === 1 ? "banheiro" : "banheiros"} · {property.parkingSpaces}{" "}
                {property.parkingSpaces === 1 ? "vaga" : "vagas"} ({property.areaSqm} m²)
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-start rounded-[12px] border border-[var(--color-border-subtle)] bg-white px-4 py-3 sm:self-auto">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-bg-dark)] font-display text-base font-semibold text-white">
                JN
              </div>
              <div className="text-xs leading-snug">
                <p className="font-semibold text-[var(--color-text-primary)]">Reserva Direta</p>
                <p className="text-[var(--color-text-muted)]">Gestão própria · R$ 0 taxa app</p>
              </div>
            </div>
          </section>

          {/* Destaques */}
          <section className="space-y-5 border-b border-[var(--color-border-subtle)] pb-8">
            {property.highlights.map((hl) => (
              <div key={hl.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]">
                  <AmenityIcon name={hl.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-[var(--color-text-primary)]">
                    {hl.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {hl.description}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* Descricao Completa */}
          <section className="border-b border-[var(--color-border-subtle)] pb-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
              Sobre este espaço
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-medium leading-relaxed text-[var(--color-text-primary)]">
              {property.summary}
            </p>
            <div className="mt-4 max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {(expandedDesc
                ? property.descriptionParagraphs
                : property.descriptionParagraphs.slice(0, 2)
              ).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {property.descriptionParagraphs.length > 2 && (
              <button
                type="button"
                onClick={() => setExpandedDesc((v) => !v)}
                className="mt-3 cursor-pointer text-sm font-semibold text-[var(--color-brand-primary)] underline underline-offset-4"
              >
                {expandedDesc ? "Mostrar menos" : "Ler descrição completa"}
              </button>
            )}
          </section>

          {/* Onde voce vai dormir */}
          <section className="border-b border-[var(--color-border-subtle)] pb-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
              Onde você vai dormir
            </h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Distribuição real das camas, cômodos e climatização para famílias e grupos.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {property.sleepingArrangements.map((room) => (
                <div
                  key={room.room}
                  className="flex flex-col justify-between rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[var(--color-brand-primary)]">
                      {room.bedIcons.map((iconType, i) => {
                        const Icon = BED_ICON_MAP[iconType];
                        return <Icon key={`${room.room}-bed-${i}`} className="h-6 w-6" aria-hidden="true" />;
                      })}
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold text-[var(--color-text-primary)]">
                      {room.room}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                      {room.bedsDescription}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--color-brand-primary)]">
                      {room.climate}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[var(--color-border-subtle)] pt-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {room.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* O que este lugar oferece */}
          <section className="border-b border-[var(--color-border-subtle)] pb-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
              O que este lugar oferece
            </h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Lista transparente de tudo que funciona no imóvel — inclusive o que não está incluso.
            </p>
            <AmenitiesModal categories={property.amenities} />
          </section>

          {/* Calendario de Selecao de Datas */}
          <section id="calendario-datas" className="border-b border-[var(--color-border-subtle)] pb-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
              {nights > 0
                ? `${nights} ${nights === 1 ? "noite" : "noites"} em ${property.neighborhood}`
                : `Escolha suas datas em ${property.neighborhood}`}
            </h2>
            <p className="mb-4 mt-1 text-sm text-[var(--color-text-secondary)]">
              {checkIn && checkOut
                ? `${formatDateBR(checkIn)} até ${formatDateBR(checkOut)} · Simulação automática atualizada no painel de cotação.`
                : "Clique na data de entrada e saída para simular o orçamento transparente direto com a Jôsy."}
            </p>

            <DateRangeCalendar
              checkIn={checkIn}
              checkOut={checkOut}
              minNights={property.minNights}
              onChangeRange={(nextIn, nextOut) => {
                setCheckIn(nextIn);
                setCheckOut(nextOut);
              }}
            />
          </section>

          {/* Avaliacoes */}
          <section id="avaliacoes" className="border-b border-[var(--color-border-subtle)] pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-brand-sun-soft)] px-3 py-1 font-display text-xl font-bold text-[var(--color-text-primary)] tabular-nums">
                <Star
                  className="h-5 w-5 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                  aria-hidden="true"
                />
                {property.rating.toFixed(2).replace(".", ",")}
              </span>
              <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                · {property.reviewCount} avaliações de hóspedes
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {ratingEntries.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[var(--color-text-secondary)]">{item.label}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-28 overflow-hidden rounded-full bg-[var(--color-bg-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--color-brand-primary)]"
                        style={{ width: `${Math.min(100, (item.score / 5) * 100)}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-semibold text-[var(--color-text-primary)] tabular-nums">
                      {item.score.toFixed(1).replace(".", ",")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {property.reviews.map((rev) => (
                <article
                  key={`${rev.author}-${rev.dateLabel}`}
                  className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[var(--color-text-primary)]">{rev.author}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {rev.origin} · {rev.stayType}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-text-primary)] tabular-nums">
                      <Star
                        className="h-3.5 w-3.5 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                        aria-hidden="true"
                      />
                      {rev.rating.toFixed(1).replace(".", ",")}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    “{rev.comment}”
                  </p>
                  <p className="mt-2 text-xs text-[var(--color-text-muted)]">{rev.dateLabel}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Onde voce vai estar */}
          <section className="border-b border-[var(--color-border-subtle)] pb-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                  Onde você vai estar
                </h2>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Bairro {property.neighborhood} · Praia Grande, São Paulo (endereço exato enviado após confirmação).
                </p>
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-primary)] hover:underline"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {property.nearbyPlaces.map((place) => (
                <div
                  key={place.name}
                  className="flex items-start justify-between gap-3 rounded-[8px] border border-[var(--color-border-subtle)] bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      {place.category}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                      {place.name}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[8px] bg-[var(--color-bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]">
                    {place.distance}
                  </span>
                </div>
              ))}
            </div>

            {/* Mapa Esquematico Litoraneo de Praia Grande */}
            <div className="mt-6 overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                  <span>Orla de Praia Grande · Linha Costeira</span>
                  <span className="rounded-[8px] bg-[var(--color-brand-sun-soft)] px-3 py-1 text-[var(--color-text-primary)]">
                    Rota até a praia: {property.distanceLabel}
                  </span>
                </div>

                {/* Quadras e bairros em ordem geografica da costa */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(["Guilhermina", "Aviação", "Tupi", "Caiçara"] as const).map((bairro) => {
                    const isCurrent = bairro === property.neighborhood;
                    return (
                      <div
                        key={bairro}
                        className={`rounded-[8px] border p-3 transition-colors ${
                          isCurrent
                            ? "border-[var(--color-bg-dark)] bg-[var(--color-bg-dark)] text-[#FDFBEC] shadow-[var(--shadow-sm)]"
                            : "border-[var(--color-border-subtle)] bg-white text-[var(--color-text-secondary)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold">{bairro}</span>
                          {isCurrent && (
                            <MapPin
                              className="h-4 w-4 shrink-0 text-[var(--color-brand-sun-soft)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p
                          className={`mt-1 text-[11px] font-medium ${
                            isCurrent
                              ? "text-[var(--color-brand-cyan-soft)]"
                              : "text-[var(--color-text-muted)]"
                          }`}
                        >
                          {isCurrent ? "Você está aqui" : "Bairro atendido"}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Rota ate a praia */}
                <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-[var(--color-brand-primary)]">
                  <span className="h-px flex-1 bg-[var(--color-border-strong)]/60" />
                  <span className="rounded-full border border-[var(--color-brand-cyan)]/50 bg-[var(--color-brand-cyan-soft)] px-3 py-1 text-[var(--color-brand-primary)]">
                    Av. Pres. Castelo Branco (Orla) · {property.distanceLabel}
                  </span>
                  <span className="h-px flex-1 bg-[var(--color-border-strong)]/60" />
                </div>
              </div>

              {/* Faixa de Areia e Mar */}
              <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                Faixa de Areia · Calçadão e Ciclovia
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--color-brand-cyan-soft)] px-4 py-3 text-xs font-semibold text-[var(--color-text-primary)]">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-brand-cyan)]" />
                  Oceano Atlântico · Praia Grande (SP)
                </span>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-[8px] bg-[var(--color-brand-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-brand-primary-hover)]"
                >
                  <span>Abrir região no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* O que voce deve saber */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                O que você deve saber
              </h2>
              <Link
                href="/regras"
                className="text-sm font-semibold text-[var(--color-brand-primary)] underline underline-offset-4"
              >
                Ver guia completo de regras e FAQ
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                  Regras da casa
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Check-in:</strong>{" "}
                    {property.houseRules.checkIn}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Check-out:</strong>{" "}
                    {property.houseRules.checkOut}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Silêncio:</strong>{" "}
                    {property.houseRules.quietHours}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Pets:</strong>{" "}
                    {property.houseRules.pets}
                  </li>
                </ul>
              </div>

              <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                  Estrutura e imóvel
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Enxoval:</strong>{" "}
                    {property.houseRules.linens}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Voltagem:</strong>{" "}
                    {property.houseRules.voltage}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Estacionamento:</strong>{" "}
                    {property.parkingNote}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Fumo:</strong>{" "}
                    {property.houseRules.smoking}
                  </li>
                </ul>
              </div>

              <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                  Portaria e cancelamento
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Cadastro:</strong>{" "}
                    {property.houseRules.condoNotes}
                  </li>
                  <li>
                    <strong className="text-[var(--color-text-primary)]">Política:</strong>{" "}
                    {property.houseRules.cancellation}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Coluna Direita: Card Sticky de Cotacao */}
        <aside id="reserva-painel" className="lg:relative">
          <div className="rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-lg)] lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-display text-2xl font-bold text-[var(--color-text-primary)] tabular-nums">
                  {formatBRL(property.nightlyRate)}
                </span>
                <span className="text-sm text-[var(--color-text-secondary)]"> / noite</span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-text-primary)] tabular-nums">
                <Star
                  className="h-4 w-4 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                  aria-hidden="true"
                />
                {property.rating.toFixed(2).replace(".", ",")}
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-[12px] border border-[var(--color-border-strong)]">
              <div className="grid grid-cols-2 divide-x divide-[var(--color-border-subtle)] border-b border-[var(--color-border-subtle)]">
                <label className="flex flex-col p-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                    Check-in
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="mt-1 bg-transparent text-sm font-semibold text-[var(--color-text-primary)] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col p-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                    Check-out
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || undefined}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="mt-1 bg-transparent text-sm font-semibold text-[var(--color-text-primary)] focus:outline-none"
                  />
                </label>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">Adultos</p>
                    <p className="text-xs text-[var(--color-text-muted)]">13 anos ou mais</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      disabled={adults <= 1}
                      aria-label="Diminuir adultos"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold tabular-nums">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((a) => (totalGuests < property.maxGuests ? a + 1 : a))}
                      disabled={totalGuests >= property.maxGuests}
                      aria-label="Aumentar adultos"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">Crianças</p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Máximo total: {property.maxGuests} hóspedes
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      disabled={children <= 0}
                      aria-label="Diminuir crianças"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold tabular-nums">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((c) => (totalGuests < property.maxGuests ? c + 1 : c))}
                      disabled={totalGuests >= property.maxGuests}
                      aria-label="Aumentar crianças"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="border-t border-[var(--color-border-subtle)] pt-2 text-xs text-[var(--color-text-muted)]">
                  {property.acceptsPets
                    ? "Aceita até 2 pets de pequeno/médio porte."
                    : "Condomínio não permite animais de estimação."}
                </p>
              </div>
            </div>

            {belowMinNights && (
              <p className="mt-3 rounded-[8px] bg-[var(--color-brand-sun-soft)]/70 px-3 py-2 text-xs font-semibold text-[var(--color-warning)]">
                Atenção: estadia mínima padrão de {property.minNights} diárias (sujeito a consulta).
              </p>
            )}

            <div className="mt-5 space-y-3 text-sm">
              {nights > 0 ? (
                <>
                  <div className="flex justify-between text-[var(--color-text-secondary)]">
                    <span>
                      {formatBRL(property.nightlyRate)} × {nights}{" "}
                      {nights === 1 ? "noite" : "noites"}
                    </span>
                    <span className="font-medium text-[var(--color-text-primary)] tabular-nums">
                      {formatBRL(staySubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--color-text-secondary)]">
                    <span>Taxa única de limpeza</span>
                    <span className="font-medium text-[var(--color-text-primary)] tabular-nums">
                      {formatBRL(property.cleaningFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-[var(--color-success)]">
                    <span>Taxa de serviço de aplicativo</span>
                    <span className="tabular-nums">R$ 0 (Reserva Direta)</span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--color-border-subtle)] pt-3 text-base font-bold text-[var(--color-text-primary)]">
                    <span>Total estimado</span>
                    <span className="tabular-nums">{formatBRL(estimatedTotal)}</span>
                  </div>
                </>
              ) : (
                <div className="rounded-[8px] bg-[var(--color-bg-canvas)] p-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  <p className="font-semibold text-[var(--color-text-primary)]">
                    Exemplo para {property.minNights} diárias:
                  </p>
                  <p className="mt-1 tabular-nums">
                    {formatBRL(property.nightlyRate * property.minNights)} +{" "}
                    {formatBRL(property.cleaningFee)} limpeza ={" "}
                    <strong>
                      {formatBRL(property.nightlyRate * property.minNights + property.cleaningFee)}
                    </strong>
                    .{" "}
                    <span className="font-semibold text-[var(--color-success)]">
                      R$ 0 de taxa de plataforma.
                    </span>
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-3">
              <a
                href={reserveWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center rounded-[8px] bg-[var(--color-brand-primary)] px-6 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-primary-hover)]"
              >
                Solicitar reserva no WhatsApp
              </a>

              <a
                href={questionsWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp)] px-6 text-center text-sm font-semibold text-white transition-opacity hover:opacity-92"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tirar dúvidas no WhatsApp</span>
              </a>
            </div>

            <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">
              Atendimento direto com {SITE.brandName} · {SITE.whatsappDisplay}
            </p>
          </div>
        </aside>
      </div>

      {/* Barra Fixa Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] bg-white/95 px-4 py-3 shadow-[var(--shadow-lg)] backdrop-blur-md lg:hidden">
        <div>
          {nights > 0 ? (
            <>
              <p className="font-display text-lg font-bold text-[var(--color-text-primary)] tabular-nums">
                {formatBRL(estimatedTotal)}
              </p>
              <p className="text-xs text-[var(--color-text-muted)] tabular-nums">
                Total ({nights} {nights === 1 ? "noite" : "noites"} + limpeza)
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-lg font-bold text-[var(--color-text-primary)] tabular-nums">
                {formatBRL(property.nightlyRate)}
                <span className="font-sans text-xs font-normal text-[var(--color-text-secondary)]">
                  {" "}
                  / noite
                </span>
              </p>
              <p className="text-xs font-medium text-[var(--color-success)]">Sem taxa de plataforma</p>
            </>
          )}
        </div>

        <a
          href="#reserva-painel"
          className="inline-flex min-h-12 items-center justify-center rounded-[8px] bg-[var(--color-brand-primary)] px-6 text-sm font-semibold text-white"
        >
          Ver datas / Reservar
        </a>
      </div>
    </div>
  );
}
