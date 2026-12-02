import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://josynovaes.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jôsy Novaes | Apartamentos para Temporada em Praia Grande, SP",
    template: "%s | Jôsy Novaes",
  },
  description:
    "Aluguel de temporada direto com Superhost em Praia Grande (Tupi e Aviação). Apartamentos completos pé na areia e a 1 quadra do mar, sem taxas de aplicativo.",
  keywords: [
    "aluguel de temporada Praia Grande",
    "apartamento Praia Grande",
    "apartamento pé na areia Tupi",
    "apartamento Aviação Praia Grande",
    "reserva direta Praia Grande",
    "Jôsy Novaes",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: "/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  openGraph: {
    title: "Jôsy Novaes | Apartamentos para Temporada em Praia Grande",
    description:
      "Apartamentos completos na Tupi (pé na areia) e na Aviação (2 quartos), com calendário atualizado e reserva direta sem taxas.",
    url: "/",
    siteName: "Jôsy Novaes Temporada",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Orla e calçadão da Praia Grande com coqueiros e quiosques à beira-mar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jôsy Novaes | Apartamentos para Temporada em Praia Grande",
    description:
      "Apartamentos completos na Tupi e Aviação com calendário atualizado e reserva direta sem taxas.",
    images: ["/images/og-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
