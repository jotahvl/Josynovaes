"use client";

import { useEffect, useState } from "react";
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

/** Cabecalho editorial alinhado as bordas com navegacao enxuta e acao secundaria no WhatsApp. */
export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  function handleLogoClick() {
    setMobileOpen(false);
    if (pathname === "/" && typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    "Olá Jôsy! Vi o site e gostaria de consultar disponibilidade de imóveis em Praia Grande."
  );

  return (
    <header className="sticky top-0 z-40 h-[72px] border-b border-[var(--color-rule)] bg-[var(--color-header-bg)]">
      <div className="mx-auto flex h-full max-w-[var(--container)] items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
        <Link
          href="/"
          className="flex flex-col leading-tight transition-opacity duration-[var(--dur-micro)] hover:opacity-85"
          onClick={handleLogoClick}
        >
          <span className="font-display text-[22px] font-medium tracking-tight text-[var(--color-ink)] whitespace-nowrap">
            {SITE.brandName}
          </span>
          <span className="text-xs font-normal text-[var(--color-muted)] whitespace-nowrap">
            Praia Grande, SP
          </span>
        </Link>

        <div className="flex items-center gap-6 lg:gap-8">
          <nav className="hidden items-center gap-6 md:flex lg:gap-8" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium transition-colors duration-[var(--dur-micro)] ${
                    active
                      ? "text-[var(--color-accent)] after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:bg-[var(--color-accent)]"
                      : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[var(--color-ink)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-paper-3)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-[var(--color-rule)] bg-[var(--color-paper)] px-4 pb-4 pt-3 shadow-[var(--shadow-md)] md:hidden">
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
                  className={`flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-base font-medium ${
                    active
                      ? "bg-[var(--color-paper-3)] text-[var(--color-accent)]"
                      : "text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]"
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
              className="mt-2 flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-6 text-sm font-semibold text-[var(--color-ink)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--color-whatsapp)]" aria-hidden="true" />
              <span>WhatsApp {SITE.whatsappDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
