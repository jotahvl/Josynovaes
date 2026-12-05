import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, X } from "lucide-react";
import { NEIGHBORHOODS, SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Sobre a Jôsy Novaes e a Reserva Direta",
  description:
    "Conheça como funciona a gestão direta de imóveis de temporada em Praia Grande, SP, e compare com reservas por plataformas tradicionais.",
};

const COMPARISON_ROWS = [
  {
    topic: "Taxa de serviço de aplicativo (14% a 18%)",
    direct: "R$ 0, você paga apenas o valor das diárias (sem taxa de limpeza)",
    ota: "Cobrada do hóspede sobre todo o pacote",
  },
  {
    topic: "Conferência detalhada de camas e quartos",
    direct: "Mostramos cada quarto, cama e ar-condicionado",
    ota: "Muitas vezes genérico ou desatualizado",
  },
  {
    topic: "Dúvidas sobre vaga, portaria e horários",
    direct: "Conversa rápida direto no WhatsApp com quem administra",
    ota: "Chat bloqueado antes de fechar pagamento",
  },
  {
    topic: "Vistoria entre estadias",
    direct: "Conferência pessoal da equipe local em Praia Grande",
    ota: "Depende de terceiros sem vínculo direto",
  },
];

const MANAGEMENT_PILLARS = [
  {
    title: "Contrato claro e segurança",
    description:
      "Nada de negociações soltas sem registro: todas as reservas diretas contam com descritivo de datas, valores, regras de portaria e recibo simples para tranquilidade da sua família.",
  },
  {
    title: "Manutenção preventiva constante",
    description:
      "Higienização de ar-condicionado, conferência de eletrodomésticos, Wi-Fi e limpeza entre hóspedes fazem parte da rotina fixa antes de cada entrada.",
  },
  {
    title: "Orientação honesta de escolha",
    description:
      "Precisa ficar pé na areia com a família na Tupi ou de apartamento amplo para até 8 pessoas na Aviação? A Jôsy (Superhost há 4 anos) indica a unidade certa.",
  },
];

export default function SobrePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Li a página Sobre no site e gostaria de tirar uma dúvida sobre locação em Praia Grande."
  );

  return (
    <div className="bg-[var(--color-paper)]">
      {/* Topo editorial */}
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] py-12 md:py-16">
        <div className="mx-auto grid max-w-[var(--container)] grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <h1 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
              Hospitalidade direta para famílias no litoral
            </h1>
            <p className="mt-4 max-w-[54ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-2)]">
              Apartamentos e casas em Praia Grande, sem taxas de aplicativo.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/imoveis"
                className="btn-nowrap inline-flex min-h-12 items-center whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)]"
              >
                Ver imóveis disponíveis
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nowrap inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-6 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <img
              src="/images/imoveis/apto-tupi-pe-na-areia/01.webp"
              alt="Sala clara e acolhedora de apartamento pé na areia administrado por Jôsy Novaes em Praia Grande"
              width={1280}
              height={960}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[var(--radius-lg)] border border-[var(--color-rule)] object-cover"
            />
            <figcaption className="mt-2 text-xs text-[var(--color-muted)]">
              Unidades nos bairros Aviação, Caiçara, Guilhermina e Tupi em Praia Grande, SP · Superhost no Airbnb.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Historia e Pilares de Gestao */}
      <section className="mx-auto max-w-[var(--container)] px-4 py-20 md:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-3xl font-medium text-[var(--color-ink)]">
              Como trabalhamos com cada reserva
            </h2>
            <p className="max-w-[55ch] text-base leading-relaxed text-[var(--color-ink-2)]">
              A proposta da <strong>{SITE.brandName}</strong> nasceu de algo simples: quem viaja com filhos, pais ou grupo de amigos precisa chegar à praia sabendo quantas camas existem de verdade, qual a distância até a areia e com quem contar durante a estadia.
            </p>
            <p className="max-w-[55ch] text-base leading-relaxed text-[var(--color-ink-2)]">
              Por isso cuidamos pessoalmente das unidades em Praia Grande, atendendo do primeiro contato até a entrega das chaves.
            </p>
          </div>

          <ol className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] lg:col-span-7">
            {MANAGEMENT_PILLARS.map((pillar, i) => (
              <li
                key={pillar.title}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[48px_minmax(0,1fr)] sm:items-baseline"
              >
                <span className="font-display text-base font-medium text-[var(--color-accent)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-2)]">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparativo Reserva Direta vs OTAs */}
      <section className="bg-[var(--color-field)] py-20 text-[var(--color-on-dark)] lg:py-24">
        <div className="mx-auto max-w-[1040px] px-4 md:px-8">
          <div>
            <h2 className="font-display text-3xl font-medium text-[var(--color-on-dark)] md:text-4xl">
              Reserva Direta vs. Plataformas com comissão
            </h2>
            <p className="mt-2 text-sm text-[var(--color-on-dark-muted)]">
              Transparência de custos e atendimento humano direto em Praia Grande.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-rule-dark)] bg-[var(--color-paper-2)] text-[var(--color-ink)]">
            <div className="grid grid-cols-1 border-b border-[var(--color-rule)] bg-[var(--color-paper-3)] px-6 py-3 text-xs font-semibold md:grid-cols-3">
              <span>Critério</span>
              <span className="text-[var(--color-accent)]">Com a Jôsy Novaes</span>
              <span className="text-[var(--color-muted)]">Aplicativos tradicionais</span>
            </div>
            <div className="divide-y divide-[var(--color-rule)]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.topic}
                  className="grid grid-cols-1 gap-2 px-6 py-4 text-sm md:grid-cols-3 md:items-center md:gap-4"
                >
                  <p className="font-semibold text-[var(--color-ink)]">{row.topic}</p>
                  <p className="flex items-start gap-2 font-medium text-[var(--color-success)]">
                    <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{row.direct}</span>
                  </p>
                  <p className="flex items-start gap-2 text-[var(--color-ink-2)]">
                    <X className="mt-1 h-4 w-4 shrink-0 text-[var(--color-error)]" aria-hidden="true" />
                    <span>{row.ota}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bairros atendidos */}
      <section className="mx-auto max-w-[var(--container)] px-4 py-20 md:px-8 lg:px-12">
        <h2 className="font-display text-3xl font-medium text-[var(--color-ink)]">
          Onde estão nossos imóveis em Praia Grande
        </h2>
        <p className="mt-2 max-w-[65ch] text-base text-[var(--color-ink-2)]">
          Nossos imóveis ficam nos bairros Aviação, Caiçara, Guilhermina e Tupi, perto da praia, com calçadão renovado, ciclovia segura e acesso simples pela Rodovia Padre Manoel da Nóbrega.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {NEIGHBORHOODS.map((n) => (
            <div
              key={n.slug}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
                    {n.name}
                  </h3>
                  <span className="rounded-[var(--radius-sm)] bg-[var(--color-brand-cyan-soft)] px-3 py-1 text-xs font-medium text-[var(--color-accent)]">
                    {n.propertyCountLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {n.description}
                </p>
                <p className="mt-2 text-xs font-semibold text-[var(--color-ink)]">
                  Indicado para: <span className="font-normal text-[var(--color-ink-2)]">{n.idealFor}</span>
                </p>
              </div>
              <Link
                href={`/imoveis?bairro=${n.slug}`}
                className="mt-4 inline-flex items-center text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-accent-hover)]"
              >
                Ver imóveis em {n.name}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
