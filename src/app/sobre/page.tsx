import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, ShieldCheck, Sparkles, Users, X } from "lucide-react";
import { NEIGHBORHOODS, SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Sobre a Jôsy Novaes e a Reserva Direta",
  description:
    "Conheça como funciona a gestão direta de imóveis de temporada em Praia Grande — SP e compare com reservas por plataformas tradicionais.",
};

const COMPARISON_ROWS = [
  {
    topic: "Taxa de serviço de aplicativo (14% a 18%)",
    direct: "R$ 0 — você paga apenas diárias + limpeza",
    ota: "Cobrada do hóspede sobre todo o pacote",
    directWin: true,
  },
  {
    topic: "Conferência detalhada de camas e quartos",
    direct: "Mostramos cada quarto, cama e ar-condicionado",
    ota: "Muitas vezes genérico ou desatualizado",
    directWin: true,
  },
  {
    topic: "Dúvidas sobre vaga, portaria e horários",
    direct: "Conversa rápida direto no WhatsApp com quem administra",
    ota: "Chat bloqueado antes de fechar pagamento",
    directWin: true,
  },
  {
    topic: "Vistoria entre estadias",
    direct: "Conferência pessoal da equipe local em Praia Grande",
    ota: "Depende de terceiros sem vínculo direto",
    directWin: true,
  },
];

export default function SobrePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Li a página Sobre no site e gostaria de tirar uma dúvida sobre locação em Praia Grande."
  );

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      {/* Topo editorial */}
      <section className="border-b border-[var(--color-border-subtle)] bg-white py-12">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 md:px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
              Sobre a Anfitriã · Praia Grande (SP)
            </p>
            <h1 className="mt-2 font-display text-[32px] font-semibold leading-[1.15] text-[var(--color-text-primary)] md:text-[44px]">
              Hospitalidade direta para famílias curtirem o litoral com tranquilidade
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--color-text-secondary)]">
              A proposta da <strong>{SITE.brandName}</strong> nasceu de algo simples: quem viaja com
              filhos, pais ou grupo de amigos precisa chegar à praia sabendo exatamente o que vai
              encontrar — quantas camas existem de verdade, qual a distância real até a areia e com
              quem contar caso precise de apoio durante a estadia.
            </p>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--color-text-secondary)]">
              Por isso trabalhamos com um portfólio enxuto e cuidado de perto em Praia Grande, nos
              bairros <strong>Aviação</strong>, <strong>Tupi</strong>, <strong>Caiçara</strong> e{" "}
              <strong>Guilhermina</strong>, atendendo cada reserva de forma pessoal do primeiro oi até
              a entrega das chaves.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/imoveis"
                className="inline-flex min-h-12 items-center gap-2 rounded-[8px] bg-[var(--color-brand-primary)] px-6 text-sm font-semibold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                <span>Ver imóveis disponíveis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-[8px] bg-[var(--color-whatsapp)] px-6 text-sm font-semibold text-white hover:opacity-92"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] shadow-[var(--shadow-md)]">
            <img
              src="/images/demo/sala-2.webp"
              alt="Sala clara e acolhedora de apartamento de praia administrado por Jôsy Novaes"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pilares de Gestao */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-[var(--color-text-primary)]">
              Contrato claro e segurança
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Nada de negociações soltas sem registro: todas as reservas diretas contam com
              descritivo de datas, valores, regras de portaria e recibo simples para tranquilidade da
              sua família.
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-brand-sun-soft)] text-[var(--color-text-primary)]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-[var(--color-text-primary)]">
              Manutenção preventiva constante
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Higienização de ar-condicionado, conferência de eletrodomésticos, Wi-Fi e limpeza
              entre hóspedes fazem parte da rotina fixa antes de cada entrada.
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-[var(--color-text-primary)]">
              Orientação honesta de escolha
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Tem idoso que precisa de elevador? Vai levar um cachorro? Quer piscina privativa? A
              Jôsy ajuda você a escolher a unidade certa do nosso portfólio.
            </p>
          </div>
        </div>
      </section>

      {/* Comparativo Reserva Direta vs OTAs */}
      <section className="bg-[var(--color-bg-dark)] py-16 text-[#FDFBEC]">
        <div className="mx-auto max-w-[1000px] px-4 md:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
              Economia real
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
              Reserva Direta vs. Plataformas com comissão
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[16px] border border-white/15 bg-white text-[var(--color-text-primary)] shadow-[var(--shadow-lg)]">
            <div className="grid grid-cols-1 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-6 py-3 text-xs font-bold uppercase tracking-[0.06em] md:grid-cols-3">
              <span>Critério</span>
              <span className="text-[var(--color-brand-primary)]">Com a Jôsy Novaes</span>
              <span className="text-[var(--color-text-muted)]">Aplicativos tradicionais</span>
            </div>
            <div className="divide-y divide-[var(--color-border-subtle)]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.topic}
                  className="grid grid-cols-1 gap-2 px-6 py-4 text-sm md:grid-cols-3 md:items-center md:gap-4"
                >
                  <p className="font-semibold text-[var(--color-text-primary)]">{row.topic}</p>
                  <p className="flex items-start gap-2 font-medium text-[var(--color-success)]">
                    <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{row.direct}</span>
                  </p>
                  <p className="flex items-start gap-2 text-[var(--color-text-secondary)]">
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
      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)] md:text-3xl">
          Onde estão nossos imóveis em Praia Grande
        </h2>
        <p className="mt-2 max-w-[65ch] text-base text-[var(--color-text-secondary)]">
          Todos os imóveis ficam no trecho residencial e familiar entre a Guilhermina e o Caiçara,
          com calçadão renovado, ciclovia segura e acesso simples pela Rodovia Padre Manoel da
          Nóbrega.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {NEIGHBORHOODS.map((n) => (
            <div
              key={n.slug}
              className="flex flex-col justify-between rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[var(--color-text-primary)]">
                    {n.name}
                  </h3>
                  <span className="rounded-[8px] bg-[var(--color-brand-cyan-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-primary)]">
                    {n.propertyCountLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {n.description}
                </p>
                <p className="mt-2 text-xs font-semibold text-[var(--color-text-primary)]">
                  Indicado para: <span className="font-normal text-[var(--color-text-secondary)]">{n.idealFor}</span>
                </p>
              </div>
              <Link
                href={`/imoveis?bairro=${n.slug}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-primary)] hover:underline"
              >
                <span>Ver imóveis em {n.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
