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
    text: "Check-in padrão entre 17h e 18h (com self check-in com apoio do edifício na Tupi) e check-out entre 15h e 16h, conforme o anúncio. Confirme flexibilidade direto no WhatsApp.",
  },
  {
    icon: Calendar,
    title: "Reserva, Sinal e Cancelamento",
    text: "Confirmamos sua data após sinal via PIX e contrato simples. Troca de datas e regras de cancelamento são combinadas de forma transparente antes do pagamento.",
  },
  {
    icon: ShieldCheck,
    title: "Portaria e Cadastro (LGPD)",
    text: "Nos prédios, a portaria solicita nome e documento dos adultos hospedados e placa do veículo com 48h de antecedência exclusivamente para liberar o acesso.",
  },
  {
    icon: PawPrint,
    title: "Política para Pets e Silêncio",
    text: "Atualmente os condomínios não permitem animais de estimação de hóspedes. Lei do silêncio: 22h às 8h para boa convivência com os moradores.",
  },
  {
    icon: BedDouble,
    title: "Roupas de Cama e Banho",
    text: "Nos apartamentos inteiros (Aviação e Tupi), cada hóspede leva suas próprias roupas de cama e banho. Na Suíte Vista Mar, lençóis e toalhas já estão inclusos.",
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
    <div className="bg-[var(--color-paper)]">
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <h1 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
            Regras da Casa e Perguntas Frequentes
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-[var(--color-ink-2)]">
            Tudo explicado sem letras miúdas sobre portaria, horários, enxoval e cancelamento.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--container)] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POLICY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-medium text-[var(--color-ink)]">
                    {card.title}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-2)]">
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 max-w-[900px]">
          <div className="mb-6 flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-[var(--color-ink)] md:text-3xl">
              Perguntas Frequentes
            </h2>
          </div>

          <FaqAccordion items={FAQ_ITEMS} />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--color-field)] p-6 text-[var(--color-on-dark)] md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="font-display text-2xl font-medium text-[var(--color-on-dark)]">
              Ficou com alguma dúvida específica?
            </h3>
            <p className="mt-1 text-sm text-[var(--color-on-dark-muted)]">
              Fale direto com {SITE.brandName} para confirmar carros grandes, berços, horários de chegada na madrugada ou feriados.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nowrap inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-brand-sun-soft)] px-6 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-brand-sun)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
            <Link
              href="/imoveis"
              className="btn-nowrap inline-flex min-h-12 items-center whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-dark)] px-6 text-sm font-medium text-[var(--color-on-dark)] hover:bg-[var(--color-accent)]"
            >
              Voltar aos imóveis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
