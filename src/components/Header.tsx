"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

const NAV_LINKS = [
  { href: "/imoveis", label: "Imóveis" },
  { href: "/sobre", label: "Sobre" },
  { href: "/regras", label: "Regras" },
  { href: "/contato", label: "Contato" },
];

/** Cabecalho fixo enxuto seguindo altura, contraste e limite de 4 links do DESIGN.md. */
export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Olá Jôsy! Vi o site e gostaria de consultar disponibilidade de imóveis em Praia Grande."
  );

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--color-border-subtle)] bg-[rgba(253,251,236,0.94)] backdrop-blur-md md:h-20">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
        <Link
          href="/"
          className="flex flex-col leading-tight transition-opacity hover:opacity-85"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-display text-xl font-semibold tracking-tight text-[var(--color-text-primary)] md:text-[22px]">
            {SITE.brandName}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
            Praia Grande · SP
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[var(--color-brand-primary)] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[var(--color-brand-cyan)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-[8px] bg-[var(--color-whatsapp)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition-opacity hover:opacity-92 md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 pb-4 pt-3 shadow-[var(--shadow-md)] md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-[8px] px-3 text-base font-semibold ${
                    active
                      ? "bg-[var(--color-brand-cyan-soft)] text-[var(--color-brand-primary)]"
                      : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--color-whatsapp)] px-6 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {SITE.whatsappDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
