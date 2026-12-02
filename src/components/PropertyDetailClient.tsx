"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BedDouble,
  BedSingle,
  Calendar,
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
  Waves,
} from "lucide-react";
import type { Property } from "@/data/properties";
import { SITE, buildWhatsAppUrl, formatBRL, formatDateBR } from "@/data/site";
import { hasBlockedConflict } from "@/lib/availability";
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

/** Simbolo Belo oficial do Airbnb em SVG vetorial. */
function AirbnbLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.001 18.275c-1.353-1.696-2.192-3.324-2.464-4.534-.223-.995.077-1.91.773-2.487.484-.401 1.074-.621 1.69-.621s1.206.22 1.69.621c.696.577.996 1.492.773 2.487-.272 1.21-1.111 2.838-2.462 4.534zm0-16.275c-1.454 0-2.617.878-3.462 2.611l-5.744 11.79c-.875 1.797-.74 3.553.36 4.702.671.7 1.613 1.085 2.652 1.085 1.563 0 3.314-.83 4.863-2.313a18.2 18.2 0 0 0 1.331 1.158 18.2 18.2 0 0 0 1.331-1.158c1.549 1.483 3.3 2.313 4.863 2.313 1.039 0 1.981-.385 2.652-1.085 1.1-1.149 1.235-2.905.36-4.702l-5.744-11.79c-.845-1.733-2.008-2.611-3.462-2.611zm7.768 18.023c-.409.427-.98.662-1.608.662-1.264 0-2.752-.75-4.101-2.067 1.335-1.73 2.186-3.438 2.478-4.741.337-1.503-.14-2.948-1.275-3.889-.778-.645-1.736-.986-2.762-.986s-1.984.341-2.762.986c-1.135.941-1.612 2.386-1.275 3.889.292 1.303 1.143 3.011 2.478 4.741-1.349 1.317-2.837 2.067-4.101 2.067-.628 0-1.199-.235-1.608-.662-.714-.746-.78-1.999-.166-3.26l5.744-11.79c.588-1.206 1.28-1.766 2.131-1.766s1.543.56 2.131 1.766l5.744 11.79c.614 1.261.548 2.514-.166 3.26z" />
    </svg>
  );
}

/* Hallmark · dropped onChange={(e) => setCheckIn(e.target.value)}, onChange={(e) => setCheckOut(e.target.value)} · substituido pelo calendario sincronizado DateRangeCalendar no painel de reserva com datas bloqueadas do Airbnb */
/** Pagina detalhada do imovel no padrao funcional completo com reserva direta via WhatsApp. */
export function PropertyDetailClient({ property }: PropertyDetailClientProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [adults, setAdults] = useState(Math.min(2, property.maxGuests));
  const [children, setChildren] = useState(0);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [blockedNights, setBlockedNights] = useState<string[]>([]);
  const [synced, setSynced] = useState(false);
  const [loadingAvailability, setLoadingAvailability] = useState(true);
  const dateBoxRef = useRef<HTMLDivElement>(null);

  const storageKey = `josy-saved-${property.slug}`;

  useEffect(() => {
    if (!calendarOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setCalendarOpen(false);
    }
    function handlePointerDown(e: MouseEvent) {
      if (dateBoxRef.current && !dateBoxRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [calendarOpen]);

  useEffect(() => {
    try {
      setSaved(window.localStorage.getItem(storageKey) === "1");
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }, [storageKey]);

  useEffect(() => {
    const controller = new AbortController();
    setLoadingAvailability(true);
    fetch(`/api/availability/${property.slug}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as { blockedNights?: string[]; synced?: boolean };
      })
      .then((data) => {
        if (!data || controller.signal.aborted) return;
        setBlockedNights(Array.isArray(data.blockedNights) ? data.blockedNights : []);
        setSynced(Boolean(data.synced));
      })
      .catch(() => {
        // Ignore network/abort errors; keep manual inquiry available
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingAvailability(false);
        }
      });

    return () => controller.abort();
  }, [property.slug]);

  const totalGuests = adults + children;
  const nights = useMemo(() => countNights(checkIn, checkOut), [checkIn, checkOut]);
  const blockedSet = useMemo(() => new Set(blockedNights), [blockedNights]);
  const hasDateConflict = Boolean(
    checkIn && checkOut && nights > 0 && hasBlockedConflict(checkIn, checkOut, blockedSet)
  );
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
    if (!url) return;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${property.title} | Jôsy Novaes`,
          text: property.shortSubtitle,
          url,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard) {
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
    `Olá Jôsy! Tenho uma dúvida sobre o imóvel *${property.title}* (${property.neighborhood}, Praia Grande).`
  );

  const airbnbReserveUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) {
      return property.airbnbUrl;
    }
    const params = new URLSearchParams({
      check_in: checkIn,
      check_out: checkOut,
      adults: String(adults),
    });
    if (children > 0) {
      params.set("children", String(children));
    }
    const separator = property.airbnbUrl.includes("?") ? "&" : "?";
    return `${property.airbnbUrl}${separator}${params.toString()}`;
  }, [property.airbnbUrl, checkIn, checkOut, nights, adults, children]);

  const ratingEntries = [
    { label: "Limpeza", score: property.ratingBreakdown.limpeza },
    { label: "Exatidão do anúncio", score: property.ratingBreakdown.exatidao },
    { label: "Check-in e entrada", score: property.ratingBreakdown.checkin },
    { label: "Comunicação", score: property.ratingBreakdown.comunicacao },
    { label: "Localização", score: property.ratingBreakdown.localizacao },
    { label: "Custo-benefício", score: property.ratingBreakdown.custoBeneficio },
  ];

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${property.lat},${property.lng}`;

  const quickSpecs = [
    `Até ${property.maxGuests} hóspedes`,
    property.bedrooms === 1 ? "1 quarto" : `${property.bedrooms} quartos`,
    `${property.beds} acomodações`,
    `${property.bathrooms} ${property.bathrooms === 1 ? "banheiro" : "banheiros"}`,
    `${property.parkingSpaces} ${property.parkingSpaces === 1 ? "vaga" : "vagas"}`,
    ...(property.areaSqm ? [`${property.areaSqm} m²`] : []),
  ];

  return (
    <div className="mx-auto max-w-[var(--container)] px-4 pb-28 pt-6 md:px-8 lg:px-12 lg:pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
        <Link href="/" className="hover:text-[var(--color-accent)]">
          Início
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/imoveis" className="hover:text-[var(--color-accent)]">
          Imóveis
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-[var(--color-ink)]">{property.title}</span>
      </nav>

      {/* Cabecalho do Imovel */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)] md:text-[42px]">
            {property.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[var(--color-ink-2)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              {property.distanceLabel}, {property.neighborhood} (Praia Grande, SP)
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-ink)] tabular-nums">
              {property.reviewCount > 0 ? (
                <>
                  <Star
                    className="h-4 w-4 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                    aria-hidden="true"
                  />
                  {property.rating.toFixed(2).replace(".", ",")}
                  <a href="#avaliacoes" className="ml-1 font-normal text-[var(--color-muted)] underline underline-offset-2">
                    ({property.reviewCount} {property.reviewCount === 1 ? "avaliação no Airbnb" : "avaliações no Airbnb"})
                  </a>
                </>
              ) : (
                <a href="#avaliacoes" className="font-medium text-[var(--color-accent)] underline underline-offset-2">
                  Anúncio recente · Anfitriã Superhost
                </a>
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]"
          >
            {copied ? <Check className="h-4 w-4 text-[var(--color-success)]" /> : <Share2 className="h-4 w-4" />}
            <span>{copied ? "Link copiado" : "Compartilhar"}</span>
          </button>

          <button
            type="button"
            onClick={toggleSave}
            aria-pressed={saved}
            className="btn-nowrap inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]"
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
          <section className="flex flex-col justify-between gap-4 border-b border-[var(--color-rule)] pb-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                {`${property.typeLabel} inteiro`}, anfitriã {SITE.brandName}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium text-[var(--color-ink-2)]">
                {quickSpecs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-start rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3 sm:self-auto">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-field)] font-display text-base font-medium text-[var(--color-on-dark)]">
                JN
              </div>
              <div className="text-xs leading-snug">
                <p className="font-semibold text-[var(--color-ink)]">Reserva Direta</p>
                <p className="text-[var(--color-muted)]">Gestão própria, R$ 0 taxa app</p>
              </div>
            </div>
          </section>

          {/* Destaques */}
          <section className="space-y-5 border-b border-[var(--color-rule)] pb-8">
            {property.highlights.map((hl) => (
              <div key={hl.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-brand-cyan-soft)] text-[var(--color-accent)]">
                  <AmenityIcon name={hl.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-semibold text-[var(--color-ink)]">
                    {hl.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-2)]">
                    {hl.description}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* Descricao Completa */}
          <section className="border-b border-[var(--color-rule)] pb-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
              Sobre este espaço
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-medium leading-relaxed text-[var(--color-ink)]">
              {property.summary}
            </p>
            <div className="mt-4 max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--color-ink-2)]">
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
                className="mt-3 cursor-pointer text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4"
              >
                {expandedDesc ? "Mostrar menos" : "Ler descrição completa"}
              </button>
            )}
          </section>

          {/* Onde voce vai dormir */}
          <section className="border-b border-[var(--color-rule)] pb-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
              Onde você vai dormir
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-2)]">
              Distribuição real das camas, cômodos e climatização para famílias e grupos.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {property.sleepingArrangements.map((room) => (
                <div
                  key={room.room}
                  className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[var(--color-accent)]">
                      {room.bedIcons.map((iconType, i) => {
                        const Icon = BED_ICON_MAP[iconType];
                        return <Icon key={`${room.room}-bed-${i}`} className="h-6 w-6" aria-hidden="true" />;
                      })}
                    </div>
                    <h3 className="mt-3 font-display text-base font-medium text-[var(--color-ink)]">
                      {room.room}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                      {room.bedsDescription}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--color-accent)]">
                      {room.climate}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[var(--color-rule)] pt-3 text-xs leading-relaxed text-[var(--color-ink-2)]">
                    {room.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* O que este lugar oferece */}
          <section className="border-b border-[var(--color-rule)] pb-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
              O que este lugar oferece
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-2)]">
              Lista transparente de tudo que funciona no imóvel, inclusive o que não está incluso.
            </p>
            <AmenitiesModal categories={property.amenities} />
          </section>

          {/* Calendario de Selecao de Datas */}
          <section id="calendario-datas" className="border-b border-[var(--color-rule)] pb-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
              {nights > 0
                ? `${nights} ${nights === 1 ? "noite" : "noites"} em ${property.neighborhood}`
                : `Escolha suas datas em ${property.neighborhood}`}
            </h2>
            <p className="mb-4 mt-1 text-sm text-[var(--color-ink-2)]">
              {checkIn && checkOut
                ? `${formatDateBR(checkIn)} até ${formatDateBR(checkOut)}: simulação automática atualizada no painel de cotação.`
                : "Clique na data de entrada e saída para simular o orçamento transparente direto com a Jôsy."}
            </p>

            <DateRangeCalendar
              checkIn={checkIn}
              checkOut={checkOut}
              minNights={property.minNights}
              blockedNights={blockedNights}
              synced={synced}
              loadingAvailability={loadingAvailability}
              onChangeRange={(nextIn, nextOut) => {
                setCheckIn(nextIn);
                setCheckOut(nextOut);
              }}
            />
          </section>

          {/* Avaliacoes */}
          <section id="avaliacoes" className="border-b border-[var(--color-rule)] pb-8">
            {property.reviewCount > 0 ? (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-brand-sun-soft)] px-3 py-1 font-display text-xl font-semibold text-[var(--color-ink)] tabular-nums">
                    <Star
                      className="h-5 w-5 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                      aria-hidden="true"
                    />
                    {property.rating.toFixed(2).replace(".", ",")}
                  </span>
                  <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                    {property.reviewCount}{" "}
                    {property.reviewCount === 1 ? "avaliação real no Airbnb" : "avaliações reais no Airbnb"}
                  </h2>
                </div>
                <p className="mt-2 text-xs text-[var(--color-muted)]">
                  Avaliações verificadas de hóspedes no Airbnb · Anfitriã Superhost há 4 anos.
                </p>

                {property.reviewCount >= 3 && (
                  <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {ratingEntries.map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-4 text-sm">
                        <span className="text-[var(--color-ink-2)]">{item.label}</span>
                        <div className="flex items-center gap-3">
                          <div className="h-1 w-28 overflow-hidden rounded-full bg-[var(--color-paper-3)]">
                            <div
                              className="h-full rounded-full bg-[var(--color-accent)]"
                              style={{ width: `${Math.min(100, (item.score / 5) * 100)}%` }}
                            />
                          </div>
                          <span className="w-8 text-right font-semibold text-[var(--color-ink)] tabular-nums">
                            {item.score.toFixed(1).replace(".", ",")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {property.reviews.map((rev) => (
                    <article
                      key={`${rev.author}-${rev.dateLabel}`}
                      className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[var(--color-ink)]">{rev.author}</p>
                          <p className="text-xs text-[var(--color-muted)]">
                            {rev.origin}, {rev.stayType}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink)] tabular-nums">
                          <Star
                            className="h-3.5 w-3.5 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                            aria-hidden="true"
                          />
                          {rev.rating.toFixed(1).replace(".", ",")}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-2)]">
                        “{rev.comment}”
                      </p>
                      <p className="mt-2 text-xs text-[var(--color-muted)]">{rev.dateLabel}</p>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div>
                <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                  Avaliações de hóspedes
                </h2>
                <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 text-sm leading-relaxed text-[var(--color-ink-2)]">
                  <p className="font-semibold text-[var(--color-ink)]">
                    Anúncio recente da Jôsy Novaes
                  </p>
                  <p className="mt-1">
                    Este apartamento ainda está recebendo suas primeiras avaliações individuais, sob a gestão da Jôsy Novaes, Superhost há 4 anos no Airbnb com nota média 4,97 em mais de 120 estadias em Praia Grande.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Onde voce vai estar */}
          <section className="border-b border-[var(--color-rule)] pb-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                  Onde você vai estar
                </h2>
                <p className="mt-1 text-sm text-[var(--color-ink-2)]">
                  Bairro {property.neighborhood}, Praia Grande, São Paulo (localização aproximada; endereço exato enviado após confirmação).
                </p>
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {property.nearbyPlaces.map((place) => (
                <div
                  key={place.name}
                  className="flex items-start justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3"
                >
                  <div>
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      {place.category}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                      {place.name}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[var(--radius-sm)] bg-[var(--color-paper-3)] px-3 py-1 text-xs font-medium text-[var(--color-ink)]">
                    {place.distance}
                  </span>
                </div>
              ))}
            </div>

            {/* Mapa interativo real incorporado via Google Maps com coordenadas do anuncio */}
            <div className="mt-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
              <iframe
                src={`https://maps.google.com/maps?q=${property.lat},${property.lng}&z=16&output=embed&hl=pt-BR`}
                title={`Mapa aproximado de ${property.title} em ${property.neighborhood}, Praia Grande`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 md:h-[420px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-rule)] bg-[var(--color-brand-cyan-soft)] px-4 py-3 text-xs font-semibold text-[var(--color-ink)]">
                <span className="inline-flex items-center gap-2">
                  <Waves className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  {property.neighborhood}, Praia Grande (SP) · {property.distanceLabel}
                </span>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-nowrap inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* O que voce deve saber */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                O que você deve saber
              </h2>
              <Link
                href="/regras"
                className="text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4"
              >
                Ver guia completo de regras e perguntas frequentes
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6">
                <h3 className="font-display text-base font-medium text-[var(--color-ink)]">
                  Regras da casa
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-2)]">
                  <li>
                    <strong className="text-[var(--color-ink)]">Check-in:</strong>{" "}
                    {property.houseRules.checkIn}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Check-out:</strong>{" "}
                    {property.houseRules.checkOut}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Silêncio:</strong>{" "}
                    {property.houseRules.quietHours}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Pets:</strong>{" "}
                    {property.houseRules.pets}
                  </li>
                </ul>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6">
                <h3 className="font-display text-base font-medium text-[var(--color-ink)]">
                  Estrutura e imóvel
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-2)]">
                  <li>
                    <strong className="text-[var(--color-ink)]">Enxoval:</strong>{" "}
                    {property.houseRules.linens}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Voltagem:</strong>{" "}
                    {property.houseRules.voltage}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Estacionamento:</strong>{" "}
                    {property.parkingNote}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Fumo:</strong>{" "}
                    {property.houseRules.smoking}
                  </li>
                </ul>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6">
                <h3 className="font-display text-base font-medium text-[var(--color-ink)]">
                  Portaria e cancelamento
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-2)]">
                  <li>
                    <strong className="text-[var(--color-ink)]">Cadastro:</strong>{" "}
                    {property.houseRules.condoNotes}
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink)]">Política:</strong>{" "}
                    {property.houseRules.cancellation}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Coluna Direita: Card Sticky de Cotacao */}
        <aside id="reserva-painel" className="lg:relative">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 shadow-[var(--shadow-sm)] lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="font-display text-2xl font-semibold text-[var(--color-ink)] tabular-nums">
                  {formatBRL(property.nightlyRate)}
                </span>
                <span className="text-sm text-[var(--color-ink-2)]"> / noite</span>
              </div>
              <span className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
                Estadia mín. {property.minNights} {property.minNights === 1 ? "diária" : "diárias"}
              </span>
            </div>

            <div
              ref={dateBoxRef}
              className="mt-5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-rule-2)]"
            >
              <div className="grid grid-cols-2 divide-x divide-[var(--color-rule)] border-b border-[var(--color-rule)]">
                <button
                  type="button"
                  onClick={() => setCalendarOpen((v) => !v)}
                  aria-expanded={calendarOpen}
                  className="flex cursor-pointer flex-col p-3 text-left transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]/50"
                >
                  <span className="text-xs font-medium text-[var(--color-muted)]">
                    Check-in
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-sm font-medium text-[var(--color-ink)] tabular-nums">
                    <span className={checkIn ? "" : "text-[var(--color-muted)]"}>
                      {checkIn ? formatDateBR(checkIn) : "Selecionar"}
                    </span>
                    <Calendar className="h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCalendarOpen((v) => !v)}
                  aria-expanded={calendarOpen}
                  className="flex cursor-pointer flex-col p-3 text-left transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]/50"
                >
                  <span className="text-xs font-medium text-[var(--color-muted)]">
                    Check-out
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-sm font-medium text-[var(--color-ink)] tabular-nums">
                    <span className={checkOut ? "" : "text-[var(--color-muted)]"}>
                      {checkOut ? formatDateBR(checkOut) : "Selecionar"}
                    </span>
                    <Calendar className="h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden="true" />
                  </span>
                </button>
              </div>

              {calendarOpen && (
                <div className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] p-3">
                  <DateRangeCalendar
                    compact
                    checkIn={checkIn}
                    checkOut={checkOut}
                    minNights={property.minNights}
                    blockedNights={blockedNights}
                    synced={synced}
                    loadingAvailability={loadingAvailability}
                    onClose={() => setCalendarOpen(false)}
                    onChangeRange={(nextIn, nextOut) => {
                      setCheckIn(nextIn);
                      setCheckOut(nextOut);
                      if (nextIn && nextOut) {
                        setCalendarOpen(false);
                      }
                    }}
                  />
                </div>
              )}

              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">Adultos</p>
                    <p className="text-xs text-[var(--color-muted)]">13 anos ou mais</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      disabled={adults <= 1}
                      aria-label="Diminuir adultos"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule-2)] text-[var(--color-ink)]"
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
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule-2)] text-[var(--color-ink)]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">Crianças</p>
                    <p className="text-xs text-[var(--color-muted)]">
                      Máximo total: {property.maxGuests} hóspedes
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      disabled={children <= 0}
                      aria-label="Diminuir crianças"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule-2)] text-[var(--color-ink)]"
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
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule-2)] text-[var(--color-ink)]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="border-t border-[var(--color-rule)] pt-2 text-xs text-[var(--color-muted)]">
                  {property.houseRules.pets}
                </p>
              </div>
            </div>

            {hasDateConflict && (
              <p className="mt-3 rounded-[var(--radius-sm)] bg-[var(--color-brand-sun-soft)] px-3 py-2 text-xs font-medium text-[var(--color-warning)]">
                Este período inclui datas já reservadas no Airbnb. Escolha outras datas no calendário.
              </p>
            )}

            {belowMinNights && (
              <p className="mt-3 rounded-[var(--radius-sm)] bg-[var(--color-brand-sun-soft)] px-3 py-2 text-xs font-medium text-[var(--color-warning)]">
                Atenção: estadia mínima padrão de {property.minNights} diárias (sujeito a consulta).
              </p>
            )}

            <div className="mt-5 space-y-3 text-sm">
              {nights > 0 ? (
                <>
                  <div className="flex justify-between text-[var(--color-ink-2)]">
                    <span>
                      {formatBRL(property.nightlyRate)} × {nights}{" "}
                      {nights === 1 ? "noite" : "noites"}
                    </span>
                    <span className="font-medium text-[var(--color-ink)] tabular-nums">
                      {formatBRL(staySubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[var(--color-ink-2)]">
                    <span>Taxa única de limpeza</span>
                    <span className="font-medium text-[var(--color-ink)] tabular-nums">
                      {formatBRL(property.cleaningFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-[var(--color-success)]">
                    <span>Taxa de serviço de aplicativo</span>
                    <span className="tabular-nums">R$ 0 (Reserva Direta)</span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--color-rule)] pt-3 text-base font-semibold text-[var(--color-ink)]">
                    <span>Total estimado</span>
                    <span className="tabular-nums">{formatBRL(estimatedTotal)}</span>
                  </div>
                </>
              ) : (
                <div className="rounded-[var(--radius-sm)] bg-[var(--color-paper)] p-3 text-xs leading-relaxed text-[var(--color-ink-2)]">
                  <p className="font-semibold text-[var(--color-ink)]">
                    Exemplo para {property.minNights} {property.minNights === 1 ? "diária" : "diárias"}:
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
                className="btn-nowrap flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-center text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)]"
              >
                Reservar no WhatsApp
              </a>

              <a
                href={questionsWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nowrap flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-6 text-center text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
                <span>Dúvidas no WhatsApp</span>
              </a>

              <a
                href={airbnbReserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nowrap flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-airbnb)] px-6 text-center text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-airbnb-hover)]"
              >
                <AirbnbLogo className="h-4 w-4 shrink-0" />
                <span>Reservar pelo Airbnb</span>
              </a>
            </div>

            <p className="mt-3 text-center text-xs text-[var(--color-muted)]">
              Atendimento direto com {SITE.brandName}: {SITE.whatsappDisplay}
            </p>
          </div>
        </aside>
      </div>

      {/* Barra Fixa Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3 shadow-[var(--shadow-md)] lg:hidden">
        <div>
          {nights > 0 ? (
            <>
              <p className="font-display text-lg font-semibold text-[var(--color-ink)] tabular-nums">
                {formatBRL(estimatedTotal)}
              </p>
              <p className="text-xs text-[var(--color-muted)] tabular-nums">
                Total ({nights} {nights === 1 ? "noite" : "noites"} + limpeza)
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-lg font-semibold text-[var(--color-ink)] tabular-nums">
                {formatBRL(property.nightlyRate)}
                <span className="font-sans text-xs font-normal text-[var(--color-ink-2)]">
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
          className="btn-nowrap inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)]"
        >
          Ver datas / Reservar
        </a>
      </div>
    </div>
  );
}
