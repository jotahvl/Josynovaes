import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, Calendar, Clock, KeyRound, MessageCircle, PawPrint, ShieldCheck, Zap } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_ITEMS, SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Regras da Casa, Check-in e Dúvidas Frequentes",
  description:
    "Confira horários de check-in e check-out, política de pets, cadastro de portaria (LGPD), enxoval e perguntas frequentes das locações em Praia Grande.",
};

const POLICY_CARDS = [
  {
    icon: Clock,
    title: "Check-in e Check-out",
    text: "Entrada padrão a partir das 14h e saída até às 11h. Fora da alta temporada e feriados, combinamos horários flexíveis sempre que não houver reserva no mesmo dia.",
  },
  {
    icon: Calendar,
    title: "Reserva, Sinal e Cancelamento",
    text: "Confirmamos sua data após sinal via PIX e contrato simples. Troca de datas gratuita com até 15 dias de antecedência (20 dias para a Casa no Caiçara).",
  },
  {
    icon: ShieldCheck,
    title: "Portaria e Cadastro (LGPD)",
    text: "Nos prédios, a portaria solicita nome e documento dos adultos hospedados e placa do veículo com 48h de antecedência exclusivamente para liberar o acesso.",
  },
  {
    icon: PawPrint,
    title: "Política para Pets e Silêncio",
    text: "A Casa Aconchego Caiçara recebe pets de pequeno/médio porte sem taxa extra. Apartamentos seguem o regimento do prédio. Lei do silêncio: 22h às 8h.",
  },
  {
    icon: BedDouble,
    title: "Roupas de Cama e Banho",
    text: "Todos os imóveis têm travesseiros com capa protetora. Por higiene, cada família leva seus lençóis, fronhas, cobertas leves e toalhas de banho e praia.",
  },
  {
    icon: Zap,
    title: "Voltagem e Garagem",
    text: "As tomadas em Praia Grande nos nossos imóveis são 110V (chuveiros e aparelhos de ar indicados como 220V). Todas as unidades têm pelo menos 1 vaga.",
  },
];

export default function RegrasPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Li as regras no site e queria confirmar um detalhe antes de reservar."
  );

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      <section className="border-b border-[var(--color-border-subtle)] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
            Transparência antes da viagem
          </p>
          <h1 className="mt-2 font-display text-[32px] font-semibold leading-[1.15] text-[var(--color-text-primary)] md:text-[42px]">
            Regras da Casa e Perguntas Frequentes
          </h1>
          <p className="mt-3 max-w-[65ch] text-base text-[var(--color-text-secondary)]">
            Tudo explicado sem letras miúdas para sua família chegar ao litoral sabendo exatamente
            como funcionam a portaria, horários, enxoval e cancelamento.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POLICY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-[900px]">
          <div className="mb-6 flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-[var(--color-brand-primary)]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text-primary)] md:text-3xl">
              Perguntas Frequentes
            </h2>
          </div>

          <FaqAccordion items={FAQ_ITEMS} />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark)] p-6 text-[#FDFBEC] md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Ficou com alguma dúvida específica?
            </h3>
            <p className="mt-1 text-sm text-[#FDFBEC]/85">
              Fale direto com {SITE.brandName} — respondemos rapidinho sobre carros grandes, berços,
              horários de chegada na madrugada ou feriados.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-[8px] bg-[var(--color-brand-sun-soft)] px-6 text-sm font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-brand-sun)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
            <Link
              href="/imoveis"
              className="inline-flex min-h-12 items-center rounded-[8px] border border-white/30 px-6 text-sm font-semibold text-white hover:bg-white/10"
            >
              Voltar aos imóveis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
