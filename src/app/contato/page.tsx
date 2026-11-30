import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactQuoteForm } from "@/components/ContactQuoteForm";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contato e Orçamento Direto",
  description:
    "Fale diretamente com a Jôsy Novaes pelo WhatsApp (11) 98732-2078 ou envie um pedido de orçamento para imóveis de temporada em Praia Grande — SP.",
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
    label: "Casa com piscina e pet (Caiçara)",
    msg: "Olá Jôsy! Tenho interesse na Casa Aconchego Caiçara com piscina e queria ver datas livres.",
  },
];

export default function ContatoPage() {
  const directWhatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Vim pelo site e gostaria de falar sobre locação de temporada em Praia Grande."
  );

  return (
    <div className="bg-[var(--color-bg-canvas)]">
      <section className="border-b border-[var(--color-border-subtle)] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-primary)]">
            Atendimento Humano Direto
          </p>
          <h1 className="mt-2 font-display text-[32px] font-semibold leading-[1.15] text-[var(--color-text-primary)] md:text-[42px]">
            Fale com a Jôsy Novaes
          </h1>
          <p className="mt-3 max-w-[65ch] text-base text-[var(--color-text-secondary)]">
            Tire dúvidas sobre datas, valores para famílias, garagem ou peça uma indicação do
            imóvel ideal para o seu grupo em Praia Grande.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12">
          <div className="space-y-6">
            <div className="rounded-[16px] bg-[var(--color-bg-dark)] p-6 text-[#FDFBEC] shadow-[var(--shadow-md)]">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
                Canal Principal
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                WhatsApp {SITE.whatsappDisplay}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#FDFBEC]/85">
                Atendimento direto para verificar disponibilidade em tempo real, tirar dúvidas sobre
                camas/vagas e receber o orçamento completo sem taxa de plataforma.
              </p>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--color-brand-sun-soft)] px-6 text-sm font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-brand-sun)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Abrir conversa no WhatsApp</span>
              </a>
            </div>

            <div className="rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]">
              <h3 className="font-display text-lg font-semibold text-[var(--color-text-primary)]">
                Informações de Atendimento
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
                  <span>WhatsApp / Telefone: {SITE.whatsappDisplay}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
                  <span>E-mail: {SITE.email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
                  <span>{SITE.hours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true" />
                  <span>Aviação, Tupi, Caiçara e Guilhermina · {SITE.city}</span>
                </li>
              </ul>

              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                  Atalhos rápidos no WhatsApp
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {QUICK_TOPICS.map((t) => (
                    <a
                      key={t.label}
                      href={buildWhatsAppUrl(t.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-between rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 text-xs font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-brand-cyan-soft)]"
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
