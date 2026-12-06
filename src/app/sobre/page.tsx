import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, X } from "lucide-react";
import { NEIGHBORHOODS, buildWhatsAppUrl } from "@/data/site";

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
    title: "Olhar detalhista antes do check-in",
    description:
      "Mesmo depois da limpeza pronta, se o apartamento ficou fechado alguns dias, eu vou pessoalmente no dia da chegada conferir cada detalhe: poeira, sofá, móveis e paredes. Não à toa, o elogio que mais recebo nas avaliações é “apartamento lindo e cheirozinho”.",
  },
  {
    title: "Transparência total (até por chamada de vídeo)",
    description:
      "Sei que a insegurança existe dos dois lados. Se você quiser ver o espaço antes de fechar, fazemos chamada de vídeo na hora — já abri a janela do apartamento na Tupi durante a ligação só para mostrar o mar e a vista da cozinha ao vivo. Tudo com contrato claro e recibo.",
  },
  {
    title: "Presença de verdade se houver imprevisto",
    description:
      "Em quase 4 anos, quase nunca tivemos problemas. Na única vez em que um chuveiro apresentou defeito elétrico com hóspedes no local, acionei na hora minha rede de confiança no próprio prédio para que a família não ficasse na mão nem por um dia.",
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
              “Eu não alugo só um imóvel — eu alugo um momento”
            </h1>
            <p className="mt-4 max-w-[54ch] text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-2)]">
              Imóveis de temporada em Praia Grande cuidados pessoalmente pela Jôsy Novaes, há quase 4 anos recebendo famílias sem taxas de aplicativo.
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

      {/* Historia da Josy */}
      <section className="bg-[var(--color-paper)] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-10 px-4 md:grid-cols-[260px_minmax(0,1fr)] md:px-8 lg:gap-14">
          <figure className="mx-auto w-full max-w-[260px] md:mx-0">
            <img
              src="/images/josy-novaes.webp"
              alt="Jôsy Novaes, anfitriã de imóveis de temporada em Praia Grande, sorrindo"
              width={768}
              height={1024}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-[var(--radius-lg)] border border-[var(--color-rule)] object-cover object-top"
            />
            <figcaption className="mt-2 text-xs text-[var(--color-muted)]">
              Jôsy Novaes · Anfitriã e Superhost há 4 anos em Praia Grande
            </figcaption>
          </figure>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
              Como tudo começou
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[var(--color-ink)] md:text-4xl">
              Prazer, eu sou a Jôsy
            </h2>
            <div className="mt-5 max-w-[60ch] space-y-4 text-base leading-relaxed text-[var(--color-ink-2)]">
              <p>
                Eu nunca planejei trabalhar com aluguel de temporada. Comprei meu primeiro imóvel em Praia Grande para curtir o fim de semana com a minha própria família e ter um lugar para descansar — a apenas 40 a 50 minutos de São Paulo.
              </p>
              <p>
                Um dia acabei alugando para uma pessoa, que gostou tanto que indicou para outra. Assim nasceu o meu trabalho, há quase 4 anos. Hoje, a maioria dos meus hóspedes vem por indicação ou volta pela segunda, terceira vez.
              </p>
              <p>
                Escolhi concentrar os imóveis nos bairros Aviação, Tupi, Guilhermina e Caiçara por serem próximos entre si, muito procurados e cercados de mercados, comércio, bares e opções de lazer para a família toda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares de Gestao */}
      <section className="border-t border-[var(--color-rule)] bg-[var(--color-paper-3)] py-16 md:py-24">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <div className="max-w-[60ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
              Bastidores da gestão
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[var(--color-ink)] md:text-4xl">
              Como eu cuido de cada estadia
            </h2>
            <p className="mt-3 text-base text-[var(--color-ink-2)]">
              Da conferência antes da sua chegada até o suporte durante a viagem, tudo é acompanhado de perto.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MANAGEMENT_PILLARS.map((pillar, i) => (
              <li
                key={pillar.title}
                className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 md:p-7"
              >
                <span className="font-display text-sm font-semibold text-[var(--color-accent)] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-[var(--color-ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {pillar.description}
                </p>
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

      {/* Frase-manifesto da Josy */}
      <section className="border-y border-[var(--color-rule)] bg-[var(--color-paper-2)] py-16 md:py-20">
        <div className="mx-auto max-w-[820px] px-4 text-center md:px-8">
          <blockquote className="font-display text-2xl font-medium leading-snug text-[var(--color-ink)] md:text-3xl">
            “Quando você viaja, você vem para descansar, se divertir e levar boas recordações. Por isso eu digo sempre: eu não alugo só um apartamento — eu alugo um momento em família ou com amigos que vai ficar na memória. Venham para cá, vocês serão recebidos da melhor forma possível.”
          </blockquote>
          <p className="mt-5 text-sm font-medium text-[var(--color-muted)]">
            Jôsy Novaes · Anfitriã e Superhost em Praia Grande
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nowrap inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent-hover)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Conversar no WhatsApp</span>
            </a>
            <Link
              href="/imoveis"
              className="btn-nowrap inline-flex min-h-12 items-center whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-6 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)]"
            >
              Ver imóveis disponíveis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
