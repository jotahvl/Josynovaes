export const SITE = {
  brandName: "Jôsy Novaes",
  brandShort: "Jôsy Novaes",
  tagline: "Imóveis para Temporada em Praia Grande, SP",
  whatsappDisplay: "(11) 98732-2078",
  whatsappDigits: "5511987322078",
  email: "contato@josynovaes.com.br",
  instagramHandle: "@josynovaes.temporada",
  city: "Praia Grande, SP",
  hours: "Todos os dias, das 8h às 21h",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDateBR(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

export interface NeighborhoodInfo {
  slug: string;
  name: string;
  headline: string;
  description: string;
  idealFor: string;
  propertyCountLabel: string;
  image: string;
  imageAlt: string;
}

export const NEIGHBORHOODS: NeighborhoodInfo[] = [
  {
    slug: "aviacao",
    name: "Aviação",
    headline: "Orla movimentada e lazer para toda a família",
    description:
      "Bairro clássico de Praia Grande com calçadão largo, ciclovia, quiosques arborizados, padarias tradicionais e fácil acesso às avenidas principais.",
    idealFor: "Famílias e casais que gostam de caminhar na orla com tudo por perto.",
    propertyCountLabel: "1 apartamento · 2 quartos",
    image: "/images/bairros/aviacao.webp",
    imageAlt:
      "Faixa de areia larga na praia com coqueiros no calçadão, rede de vôlei, quiosques e famílias caminhando em Praia Grande",
  },
  {
    slug: "tupi",
    name: "Tupi",
    headline: "Equilíbrio entre tranquilidade e pé na areia",
    description:
      "Faixa de areia ampla e agradável, mercados próximos e ruas bem iluminadas para sair com as crianças no fim da tarde.",
    idealFor: "Famílias em busca de apartamento frente-mar perto de supermercados e restaurantes.",
    propertyCountLabel: "2 apartamentos · pé na areia",
    image: "/images/bairros/tupi.webp",
    imageAlt:
      "Vista aérea de fim de tarde sobre o calçadão com coqueiros, faixa de areia ampla e prédios residenciais da orla",
  },
  {
    slug: "guilhermina",
    name: "Guilhermina",
    headline: "Apartamentos amplos perto do mar em bairro estruturado",
    description:
      "Região tradicional e muito procurada em Praia Grande, com calçadão arborizado, quiosques, comércio variado e fácil acesso pela orla e Av. Kennedy.",
    idealFor: "Famílias e grupos que buscam apartamento espaçoso com 2 vagas e fácil acesso à praia.",
    propertyCountLabel: "2 imóveis · 2 quartos e kitão frente mar",
    image: "/images/bairros/guilhermina.webp",
    imageAlt:
      "Vista da orla e praia na Vila Guilhermina em Praia Grande com calçadão e faixa de areia",
  },
  {
    slug: "caicara",
    name: "Caiçara",
    headline: "Bairro residencial acolhedor com feirinha e sobrados para grupos",
    description:
      "Região tradicional de Praia Grande conhecida pela tranquilidade familiar, feirinha de artesanato, comércio completo e imóveis espaçosos.",
    idealFor: "Famílias e grupos maiores que buscam casa sobrado confortável para descansar juntos.",
    propertyCountLabel: "1 casa sobrado · 2 quartos",
    image: "/images/bairros/caicara.webp",
    imageAlt:
      "Orla da Vila Caiçara em Praia Grande com faixa de areia larga, calçadão e arborização",
  },
];

export interface TrustPillar {
  title: string;
  description: string;
  icon: "percent" | "shield" | "users" | "whatsapp";
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: "Tarifa direta sem comissão de plataforma",
    description:
      "Você negocia direto com quem administra os imóveis, sem pagar 14% a 18% de taxa de serviço de marketplaces.",
    icon: "percent",
  },
  {
    title: "Imóveis cuidados e vistoriados de perto",
    description:
      "Cada unidade passa por conferência antes da sua chegada: limpeza, climatização, colchões e cozinha equipada.",
    icon: "shield",
  },
  {
    title: "Configuração pensada para famílias",
    description:
      "Mostramos exatamente quantas camas de casal, solteiro ou beliche existem, sem surpresas na hora de dividir os quartos.",
    icon: "users",
  },
  {
    title: "Atendimento humano direto no WhatsApp",
    description:
      "Dúvidas sobre vaga de garagem, portaria, pets ou melhor época? A resposta é rápida e direto com a Jôsy.",
    icon: "whatsapp",
  },
];

export interface HomeTestimonial {
  name: string;
  origin: string;
  propertyTitle: string;
  stayLabel: string;
  quote: string;
}

export const HOME_TESTIMONIALS: HomeTestimonial[] = [
  {
    name: "Adriano",
    origin: "Avaliação 5,0 no Airbnb",
    propertyTitle: "Apartamento Pé na Areia na Tupi",
    stayLabel: "Novembro de 2026",
    quote:
      "Apartamento muito aconchegante, idêntico às fotos. Tudo perto, pé na areia. Ar-condicionado traz conforto e fica muito bom na hora de dormir. A anfitriã respondia muito rápido.",
  },
  {
    name: "André",
    origin: "Avaliação 5,0 no Airbnb",
    propertyTitle: "Apartamento 2 Quartos na Aviação",
    stayLabel: "Dezembro de 2025",
    quote: "Tudo ótimo, voltaremos mais vezes!",
  },
  {
    name: "Marcela",
    origin: "Avaliação 5,0 no Airbnb",
    propertyTitle: "Apartamento Pé na Areia na Tupi",
    stayLabel: "Novembro de 2026",
    quote:
      "Gostamos muito do espaço aconchegante e confortável da Jôsy. Tudo bastante prático e a localização é excelente. Desejamos voltar.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona a reserva direta e o sinal de garantia?",
    answer:
      "Após escolher as datas e o imóvel, você envia o pedido pelo WhatsApp (11) 98732-2078. Confirmamos a disponibilidade exata e enviamos o contrato simples de temporada: 50% no ato da reserva e a diferença até 5 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
  },
  {
    question: "Há alguma taxa de serviço extra ou taxa de limpeza?",
    answer:
      "Não. Ao reservar direto com a Jôsy Novaes você paga apenas o valor transparente das diárias, sem taxa de limpeza extra e com zero comissão de plataforma.",
  },
  {
    question: "Preciso levar roupa de cama, toalhas e travesseiros?",
    answer:
      "Sim. Nos nossos imóveis em Praia Grande (Aviação, Caiçara, Guilhermina e Tupi), cada família deve levar suas próprias roupas de cama, travesseiros pessoais e toalhas por questão de higiene.",
  },
  {
    question: "Como funciona a autorização na portaria dos condomínios?",
    answer:
      "Seguindo as normas condominiais de Praia Grande e a LGPD, nos prédios com portaria solicitamos nome completo e documento dos adultos hospedados e placa do veículo 48h antes do check-in para liberar o acesso. Nos edifícios sem portaria, a entrega das chaves é combinada diretamente.",
  },
  {
    question: "Aceitam animais de estimação (pets)?",
    answer:
      "Atualmente nossas unidades em Praia Grande não aceitam animais de estimação de hóspedes por norma dos condomínios.",
  },
  {
    question: "Qual a distância real até a faixa de areia?",
    answer:
      "Trabalhamos com opções pé na areia na Vila Tupi e na Guilhermina (~30 m), menos de 1 quadra na Guilhermina (~100 m), 2 quadras na Aviação (~200 m) e casa sobrado a 350 m da praia na Vila Caiçara.",
  },
];
