import Link from "next/link";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { NEIGHBORHOODS, SITE, buildWhatsAppUrl } from "@/data/site";

/** Rodape em azul-marinho profundo (#012253) no formato mast editorial com colophon. */
export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá Jôsy! Gostaria de consultar disponibilidade e valores de locação em Praia Grande."
  );

  return (
    <footer className="bg-[var(--color-field)] text-[var(--color-on-dark)]">
      <div className="mx-auto max-w-[var(--container)] px-4 py-16 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-rule-dark)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl font-medium text-[var(--color-on-dark)] md:text-4xl">
              {SITE.brandName}
            </p>
            <p className="mt-1 text-sm text-[var(--color-brand-sun-soft)]">
              {SITE.tagline}
            </p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-on-dark-muted)]">
            Casas, apartamentos e kitnets selecionados para famílias e grupos na Aviação,
            Tupi, Caiçara e Guilhermina, com reserva direta sem taxas de plataforma.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          <div>
            <h2 className="font-sans text-sm font-medium text-[var(--color-brand-sun-soft)]">
              Navegação
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <Link
                  href="/imoveis"
                  className="text-[var(--color-on-dark-muted)] transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-brand-sun-soft)]"
                >
                  Todos os imóveis
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="text-[var(--color-on-dark-muted)] transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-brand-sun-soft)]"
                >
                  Sobre a Jôsy
                </Link>
              </li>
              <li>
                <Link
                  href="/regras"
                  className="text-[var(--color-on-dark-muted)] transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-brand-sun-soft)]"
                >
                  Regras e dúvidas frequentes
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-[var(--color-on-dark-muted)] transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-brand-sun-soft)]"
                >
                  Contato e orçamento
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-medium text-[var(--color-brand-sun-soft)]">
              Bairros em Praia Grande
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {NEIGHBORHOODS.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/imoveis?bairro=${n.slug}`}
                    className="text-[var(--color-on-dark-muted)] transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-brand-sun-soft)]"
                  >
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-medium text-[var(--color-brand-sun-soft)]">
              Atendimento direto
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-[var(--color-on-dark-muted)]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[var(--color-brand-sun-soft)] hover:underline"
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

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-rule-dark)] pt-6 text-xs text-[var(--color-on-dark-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.brandName}, locação direta de temporada em Praia Grande (SP).
          </p>
          <p>
            Versão demonstrativa com fotos e tarifas ilustrativas para validação do catálogo oficial.
          </p>
        </div>
      </div>
    </footer>
  );
}
