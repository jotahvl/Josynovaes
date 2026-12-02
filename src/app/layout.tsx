import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jôsy Novaes | Apartamentos para Temporada em Praia Grande, SP",
    template: "%s | Jôsy Novaes",
  },
  description:
    "Aluguel de temporada na região de Praia Grande e litoral de São Paulo. Apartamentos completos perto do mar, com reserva direta e sem taxas de aplicativo.",
  keywords: [
    "aluguel de temporada Praia Grande",
    "apartamento Praia Grande",
    "aluguel de temporada litoral de São Paulo",
    "apartamento para temporada litoral paulista",
    "temporada região de Praia Grande",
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
    title: "Jôsy Novaes | Temporada em Praia Grande e Litoral de SP",
    description:
      "Apartamentos completos em Praia Grande e litoral de São Paulo. Reserva direta sem taxas.",
    url: "/",
    siteName: "Jôsy Novaes Temporada",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-share.jpg?v=3",
        secureUrl: `${SITE_URL}/images/og-share.jpg?v=3`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Orla e calçadão da Praia Grande com coqueiros e quiosques à beira-mar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jôsy Novaes | Temporada em Praia Grande e Litoral de SP",
    description:
      "Apartamentos completos em Praia Grande e litoral de São Paulo. Reserva direta sem taxas.",
    images: ["/images/og-share.jpg?v=3"],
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
