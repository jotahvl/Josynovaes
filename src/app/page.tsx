import Link from "next/link";
import { MessageCircle } from "lucide-react";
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

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Vi os imóveis no site e gostaria de ajuda para escolher a melhor opção em Praia Grande."
  );

  return (
    <>
      {/* Hero Ledge: vídeo nativo da orla em loop contínuo com busca direta ancorada na base */}
      <section className="relative flex min-h-[calc(100svh-72px)] items-end overflow-hidden bg-[var(--color-field)] md:h-[min(calc(100dvh-72px),820px)]">
        <HeroVideoBackground
          desktopSrc="/videos/hero-praia-grande-desktop.mp4"
          mobileSrc="/videos/hero-praia-grande-mobile.mp4"
          desktopPosterSrc="/images/hero-poster-desktop.webp"
          mobilePosterSrc="/images/hero-poster-mobile.webp"
          posterAlt="Orla e mar de Praia Grande em vista aérea, Jôsy Novaes Temporada"
        />
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[var(--container)] px-4 pb-8 pt-16 md:px-8 md:pb-12 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="font-display text-[length:var(--text-display)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--color-on-dark)]">
              Praia Grande direto com quem cuida
            </h1>

            <p className="mt-3 max-w-[52ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-on-dark-muted)]">
              Apartamentos e suíte na Aviação e Tupi, com reserva direta.
            </p>
          </div>

          <HomeHeroSearch />
        </div>
      </section>

      {/* Vitrine editorial dos 6 imoveis */}
      <HomeCatalog />

      {/* Bloco de confianca em faixa azul-marinho com lista numerada (Rows) */}
      <section className="bg-[var(--color-field)] py-28 text-[var(--color-on-dark)] lg:py-36">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-on-dark)]">
                Por que reservar direto com a Jôsy
              </h2>
              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[var(--color-on-dark-muted)]">
                Sem robôs, sem tarifas ocultas de aplicativos e com toda a clareza de quartos, camas e distância real até a praia antes de fechar.
              </p>
            </div>

            <ol className="divide-y divide-[var(--color-rule-dark)] border-y border-[var(--color-rule-dark)] lg:col-span-8">
              {TRUST_PILLARS.map((pillar, index) => (
                <li
                  key={pillar.title}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[56px_minmax(0,1fr)] sm:items-baseline"
                >
                  <span className="font-display text-lg font-medium text-[var(--color-brand-sun-soft)] tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium leading-snug text-[var(--color-on-dark)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--color-on-dark-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Indice costeiro dos 2 bairros com fotografia da praia e leitura espacada */}
      <section className="mx-auto max-w-[var(--container)] px-4 py-24 md:px-8 lg:px-12 lg:py-36">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
              Dois bairros em Praia Grande
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-[var(--color-ink-2)]">
              Cada trecho da orla atende melhor um estilo de viagem em família, casal ou em grupo.
            </p>
          </div>

          <Link
            href="/sobre"
            className="inline-flex min-h-11 shrink-0 items-center self-start whitespace-nowrap text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-hover)] md:self-auto"
          >
            Entender como trabalhamos
          </Link>
        </div>

        <div className="mt-14 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] md:mt-16">
          {NEIGHBORHOODS.map((n) => (
            <Link
              key={n.slug}
              href={`/imoveis?bairro=${n.slug}`}
              className="group grid grid-cols-1 items-center gap-6 py-10 transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)] md:grid-cols-12 md:gap-10 md:px-6 md:py-12 lg:gap-12 lg:py-14"
            >
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-3)] md:col-span-5">
                <img
                  src={n.image}
                  alt={n.imageAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center md:col-span-7 md:py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.015em] text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] group-hover:text-[var(--color-accent)] md:text-3xl">
                    {n.name}
                  </h3>
                  <span className="text-sm font-medium text-[var(--color-muted)]">
                    {n.propertyCountLabel}
                  </span>
                </div>

                <p className="mt-4 text-base font-semibold leading-snug text-[var(--color-ink)] md:text-lg">
                  {n.headline}
                </p>

                <p className="mt-3 max-w-[56ch] text-base leading-[1.7] text-[var(--color-ink-2)]">
                  {n.description}
                </p>

                <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[var(--color-muted)]">
                  <span className="font-medium text-[var(--color-ink)]">Ideal para:</span>{" "}
                  {n.idealFor}
                </p>

                <div className="mt-6">
                  <span className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 transition-colors duration-[var(--dur-micro)] group-hover:text-[var(--color-accent-hover)]">
                    Ver opções do bairro
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Relatos reais do Airbnb em colunas tipograficas + fechamento com fotografia da orla */}
      <section className="bg-[var(--color-paper-3)] py-24 lg:py-32">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
                Estadias de famílias em Praia Grande
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm text-[var(--color-muted)]">
                Avaliações reais de hóspedes que já se hospedaram com a Jôsy Novaes (Superhost há 4 anos no Airbnb).
              </p>
            </div>

            <Link
              href="/regras"
              className="inline-flex min-h-11 shrink-0 items-center self-start whitespace-nowrap text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-hover)] md:self-auto"
            >
              Consultar regras e dúvidas frequentes
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {HOME_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between py-8 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <blockquote className="text-base leading-relaxed text-[var(--color-ink)]">
                  “{item.quote}”
                </blockquote>

                <div className="mt-6">
                  <p className="font-display text-base font-medium text-[var(--color-ink)]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    {item.origin}, {item.propertyTitle}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-3xl font-medium leading-tight text-[var(--color-ink)] md:text-4xl">
                Quer indicação rápida para sua data e grupo?
              </h3>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[var(--color-ink-2)]">
                Mande as datas e quantas pessoas vão viajar que indicamos o apartamento ou a suíte que melhor encaixa no seu roteiro.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Chamar no WhatsApp {SITE.whatsappDisplay}</span>
                </a>
                <Link
                  href="/contato"
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-6 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper)]"
                >
                  Enviar formulário
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <img
                src="/images/demo/praia-aerial.webp"
                alt="Vista aérea da faixa de areia e orla de Praia Grande"
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[var(--radius-md)] border border-[var(--color-rule)] object-cover"
              />
              <figcaption className="mt-2 text-xs text-[var(--color-muted)]">
                Orla de Praia Grande, entre a Aviação e a Praia da Tupi.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
