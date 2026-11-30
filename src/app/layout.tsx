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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: {
    default: "Jôsy Novaes | Imóveis para Temporada em Praia Grande, SP",
    template: "%s | Jôsy Novaes Temporada",
  },
  description:
    "Casas, apartamentos e kitnets para temporada em Praia Grande (Aviação, Tupi, Caiçara e Guilhermina). Reserva direta sem taxas de aplicativo.",
  openGraph: {
    title: "Jôsy Novaes | Imóveis para Temporada em Praia Grande, SP",
    description:
      "Portfólio selecionado para famílias e grupos a poucos metros da praia, com atendimento direto via WhatsApp.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/demo/hero-balcony.webp",
        width: 1200,
        height: 630,
        alt: "Varanda luminosa de frente para o mar na Praia Grande",
      },
    ],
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
