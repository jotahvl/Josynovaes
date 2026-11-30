import Link from "next/link";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { NEIGHBORHOODS, SITE, buildWhatsAppUrl } from "@/data/site";

/** Rodape oficial em azul-marinho profundo (#012253) com 3 colunas no desktop. */
export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Gostaria de consultar disponibilidade e valores de locação em Praia Grande."
  );

  return (
    <footer className="bg-[var(--color-bg-dark)] text-[#FDFBEC]">
      <div className="mx-auto max-w-[1280px] px-4 py-16 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {SITE.brandName}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-sun-soft)]">
              Imóveis para Temporada · Praia Grande (SP)
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FDFBEC]/85">
              Casas, apartamentos e kitnets selecionados para famílias e grupos na Aviação,
              Tupi, Caiçara e Guilhermina — reserva direta sem taxas de plataforma.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
                Navegação
              </h2>
              <ul className="mt-3 space-y-3 text-sm">
                <li>
                  <Link href="/imoveis" className="text-[#FDFBEC]/90 hover:text-[var(--color-brand-sun-soft)]">
                    Todos os imóveis
                  </Link>
                </li>
                <li>
                  <Link href="/sobre" className="text-[#FDFBEC]/90 hover:text-[var(--color-brand-sun-soft)]">
                    Sobre a Jôsy
                  </Link>
                </li>
                <li>
                  <Link href="/regras" className="text-[#FDFBEC]/90 hover:text-[var(--color-brand-sun-soft)]">
                    Regras e FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="text-[#FDFBEC]/90 hover:text-[var(--color-brand-sun-soft)]">
                    Contato e Orçamento
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
                Bairros
              </h2>
              <ul className="mt-3 space-y-3 text-sm">
                {NEIGHBORHOODS.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`/imoveis?bairro=${n.slug}`}
                      className="text-[#FDFBEC]/90 hover:text-[var(--color-brand-sun-soft)]"
                    >
                      {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-brand-cyan-soft)]">
              Atendimento Direto
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-[#FDFBEC]/90">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[var(--color-brand-sun-soft)] hover:underline"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {SITE.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-brand-cyan-soft)]" aria-hidden="true" />
                <span>{SITE.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[var(--color-brand-cyan-soft)]" aria-hidden="true" />
                <span>{SITE.hours}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--color-brand-cyan-soft)]" aria-hidden="true" />
                <span>{SITE.city}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#FDFBEC]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.brandName} · Locação direta de temporada em Praia Grande — SP.</p>
          <p>
            Versão demonstrativa com fotos e valores ilustrativos para validação do catálogo oficial.
          </p>
        </div>
      </div>
    </footer>
  );
}
