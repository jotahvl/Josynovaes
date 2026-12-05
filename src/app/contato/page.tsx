import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactQuoteForm } from "@/components/ContactQuoteForm";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contato e Orçamento Direto",
  description:
    "Fale diretamente com a Jôsy Novaes pelo WhatsApp (11) 98732-2078 ou envie um pedido de orçamento para imóveis de temporada em Praia Grande, SP.",
};

const QUICK_TOPICS = [
  {
    label: "Consultar diárias de fim de semana",
    msg: "Olá Jôsy! Gostaria de consultar valores e disponibilidade para um fim de semana em Praia Grande.",
  },
  {
    label: "Feriados, Natal, Ano Novo ou Carnaval",
    msg: "Olá Jôsy! Gostaria de receber os pacotes disponíveis para feriado / temporada de verão.",
  },
  {
    label: "Apto pé na areia vista mar (Tupi)",
    msg: "Olá Jôsy! Tenho interesse no Apto Pé na Areia, Vista Mar na Tupi e queria ver datas livres.",
  },
];

export default function ContatoPage() {
  const directWhatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Vim pelo site e gostaria de falar sobre locação de temporada em Praia Grande."
  );

  return (
    <div className="bg-[var(--color-paper)]">
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container)] px-4 md:px-8 lg:px-12">
          <h1 className="font-display text-[length:var(--text-section)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--color-ink)]">
            Fale com a Jôsy Novaes
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-[var(--color-ink-2)]">
            Tire dúvidas sobre datas ou peça indicação do imóvel ideal.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--container)] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12">
          <div className="space-y-6">
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-field)] p-6 text-[var(--color-on-dark)]">
              <h2 className="font-display text-2xl font-medium text-[var(--color-on-dark)]">
                WhatsApp {SITE.whatsappDisplay}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-on-dark-muted)]">
                Atendimento direto para verificar disponibilidade em tempo real, tirar dúvidas sobre camas e vagas e receber o orçamento completo sem taxa de plataforma.
              </p>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nowrap mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-brand-sun-soft)] px-6 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-brand-sun)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6">
              <h3 className="font-display text-lg font-medium text-[var(--color-ink)]">
                Informações de Atendimento
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-ink-2)]">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>WhatsApp / Telefone: {SITE.whatsappDisplay}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>E-mail: {SITE.email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>{SITE.hours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>Aviação, Caiçara, Guilhermina e Tupi, {SITE.city}</span>
                </li>
              </ul>

              <div className="mt-6 border-t border-[var(--color-rule)] pt-4">
                <p className="text-xs font-medium text-[var(--color-muted)]">
                  Atalhos rápidos no WhatsApp
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {QUICK_TOPICS.map((t) => (
                    <a
                      key={t.label}
                      href={buildWhatsAppUrl(t.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-brand-cyan-soft)]"
                    >
                      <span>{t.label}</span>
                      <MessageCircle className="h-3.5 w-3.5 text-[var(--color-whatsapp)]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <ContactQuoteForm />
        </div>
      </section>
    </div>
  );
}
