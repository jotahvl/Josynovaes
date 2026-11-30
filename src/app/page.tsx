import Link from "next/link";
import { ArrowRight, Award, MessageCircle, ShieldCheck, Star, Users } from "lucide-react";
import { HeroVideoBackground } from "@/components/HeroVideoBackground";
import { HomeCatalog } from "@/components/HomeCatalog";
import { HomeHeroSearch } from "@/components/HomeHeroSearch";
import {
  HOME_TESTIMONIALS,
  NEIGHBORHOODS,
  SITE,
  TRUST_PILLARS,
  buildWhatsAppUrl,
} from "@/data/site";

function renderTrustIcon(icon: (typeof TRUST_PILLARS)[number]["icon"]) {
  if (icon === "percent") return <Award className="h-6 w-6" aria-hidden="true" />;
  if (icon === "shield") return <ShieldCheck className="h-6 w-6" aria-hidden="true" />;
  if (icon === "users") return <Users className="h-6 w-6" aria-hidden="true" />;
  return <MessageCircle className="h-6 w-6" aria-hidden="true" />;
}

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Vi os imóveis no site e gostaria de ajuda para escolher a melhor opção em Praia Grande."
  );

  return (
    <>
      {/* Hero da Home (560px - 600px desktop) */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-[var(--color-bg-dark)] md:h-[600px]">
        <HeroVideoBackground
          videoId="pvN7s75fi9k"
          posterSrc="/images/demo/hero-balcony.webp"
          posterAlt="Cenas de Praia Grande — Jôsy Novaes Temporada"
          startSeconds={6}
          endSeconds={100}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1, 34, 83, 0.25) 0%, rgba(1, 34, 83, 0.72) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-12 md:px-8 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-[8px] bg-[var(--color-brand-sun-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-text-primary)]">
              Reserva Direta · Praia Grande (SP)
            </span>

            <h1 className="mt-4 font-display text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-white md:text-[48px] md:leading-[1.125]">
              Sua temporada em Praia Grande direto com quem cuida
            </h1>

            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#FDFBEC]/95 md:text-lg">
              Casas, apartamentos e kitnets a poucos metros do mar na Aviação, Tupi, Caiçara e
              Guilhermina — conforto para famílias sem taxas de plataforma.
            </p>
          </div>

          <HomeHeroSearch />
        </div>
      </section>

      {/* Vitrine Filtravel dos 6 Imoveis */}
      <HomeCatalog />

      {/* Bloco "Por que reservar direto com a Josy" em #012253 */}
      <section className="bg-[var(--color-bg-dark)] py-16 text-[#FDFBEC] lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
              Transparência e acolhimento local
            </p>
            <h2 className="mt-2 font-display text-[28px] font-semibold leading-[1.2] text-white md:text-[36px]">
              Por que reservar direto com a Jôsy Novaes
            </h2>
            <p className="mt-3 text-base text-[#FDFBEC]/85">
              Sem robôs, sem tarifas ocultas de aplicativos e com toda a clareza de quartos, camas e
              distância real até a praia antes de fechar.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[12px] border border-white/15 bg-white/5 p-6 backdrop-blur-xs"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-brand-sun-soft)] text-[var(--color-text-primary)]">
                  {renderTrustIcon(pillar.icon)}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FDFBEC]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conheca os Bairros de Praia Grande */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
              Onde ficar na cidade
            </p>
            <h2 className="mt-2 font-display text-[26px] font-semibold leading-[1.23] text-[var(--color-text-primary)] md:text-[34px]">
              Conheça os bairros atendidos em Praia Grande
            </h2>
          </div>

          <Link
            href="/sobre"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-primary)] hover:underline"
          >
            <span>Entender como trabalhamos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NEIGHBORHOODS.map((n) => (
            <Link
              key={n.slug}
              href={`/imoveis?bairro=${n.slug}`}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-bg-subtle)]">
                <img
                  src={n.image}
                  alt={`Praia e ambiente típico do bairro ${n.name} em Praia Grande`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 left-3 rounded-[8px] bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]">
                  {n.propertyCountLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-primary)]">
                  {n.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--color-brand-primary)]">
                  {n.headline}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {n.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-brand-primary)]">
                  Ver opções no bairro
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Depoimentos e CTA Final */}
      <section className="bg-[var(--color-bg-subtle)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
                Avaliações reais de viagem
              </p>
              <h2 className="mt-2 font-display text-[26px] font-semibold leading-[1.23] text-[var(--color-text-primary)] md:text-[34px]">
                Famílias que já curtiram Praia Grande conosco
              </h2>
            </div>

            <Link
              href="/regras"
              className="text-sm font-semibold text-[var(--color-brand-primary)] underline underline-offset-4"
            >
              Tirar dúvidas sobre reserva e regras
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]"
              >
                <div>
                  <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[var(--color-brand-sun)] text-[var(--color-brand-sun)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
                  <p className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {item.origin} · {item.propertyTitle}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)] md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                Quer recomendação rápida para sua data e grupo?
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[var(--color-text-secondary)] md:text-base">
                Mande as datas e quantas pessoas vão viajar que indicamos o apartamento, kitnet ou
                casa que melhor encaixa no seu roteiro.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-[8px] bg-[var(--color-whatsapp)] px-6 text-sm font-semibold text-white hover:opacity-92"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chamar no WhatsApp {SITE.whatsappDisplay}</span>
              </a>
              <Link
                href="/contato"
                className="inline-flex min-h-12 items-center rounded-[8px] border border-[var(--color-border-strong)] bg-white px-6 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                Enviar formulário
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
