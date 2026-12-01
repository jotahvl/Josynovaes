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
    idealFor: "Famílias que gostam de caminhar na orla com tudo por perto.",
    propertyCountLabel: "2 apartamentos",
    image: "/images/bairros/aviacao.webp",
    imageAlt:
      "Faixa de areia larga na praia com coqueiros no calçadão, rede de vôlei, quiosques e famílias caminhando em Praia Grande",
  },
  {
    slug: "tupi",
    name: "Tupi",
    headline: "Equilíbrio entre tranquilidade e comércio prático",
    description:
      "Faixa de areia ampla e agradável, mercados próximos e ruas bem iluminadas para sair com as crianças no fim da tarde.",
    idealFor: "Casais e famílias em busca de conforto perto de supermercados e restaurantes.",
    propertyCountLabel: "1 apartamento",
    image: "/images/bairros/tupi.webp",
    imageAlt:
      "Vista aérea de fim de tarde sobre o calçadão com coqueiros, faixa de areia ampla e prédios residenciais da orla",
  },
  {
    slug: "caicara",
    name: "Caiçara",
    headline: "Clima residencial e espaço para reunir o grupo",
    description:
      "Conhecido pelas casas amplas, feirinha de artesanato à noite e faixa de praia espaçosa mesmo em feriados prolongados.",
    idealFor: "Grupos maiores e famílias com crianças ou pet buscando quintal e privacidade.",
    propertyCountLabel: "1 casa com piscina",
    image: "/images/bairros/caicara.webp",
    imageAlt:
      "Ciclovia e calçadão da Praia do Caiçara em Praia Grande com coqueiros, ciclista e mar calmo sob céu azul",
  },
  {
    slug: "guilhermina",
    name: "Guilhermina",
    headline: "Coração turístico com feirinha e mar na porta",
    description:
      "Um dos trechos mais procurados da cidade, próximo ao boqueirão e à tradicional Praça da Guilhermina, ótimo para resolver tudo a pé.",
    idealFor: "Casais e pequenas famílias buscando praticidade e pé na areia.",
    propertyCountLabel: "2 kitnets",
    image: "/images/bairros/guilhermina.webp",
    imageAlt:
      "Mar verde-esmeralda com ondas suaves, faixa de areia movimentada e edifícios à beira-mar na região da Guilhermina",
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
    name: "Camila e Rodrigo Ferreira",
    origin: "Santo André, SP",
    propertyTitle: "Apartamento Brisa da Aviação",
    stayLabel: "Hospedagem de família, 5 diárias",
    quote:
      "Fomos com nossos dois filhos e meus pais. A divisão das camas era exatamente como estava explicada no site, atravessávamos a rua e já estávamos na areia. Falar direto com a Jôsy facilitou muito a chegada.",
  },
  {
    name: "Marcos Vinícius & Turma",
    origin: "Campinas, SP",
    propertyTitle: "Casa Aconchego Caiçara",
    stayLabel: "Grupo de 9 pessoas, feriado",
    quote:
      "A área da piscina e churrasqueira salvou o nosso feriado. Tudo limpo, ventiladores e ar-condicionado funcionando super bem, e fechamos sem nenhuma taxa escondida de aplicativo.",
  },
  {
    name: "Patricia Mendes",
    origin: "São Paulo, SP",
    propertyTitle: "Kitnet Frente Mar Guilhermina",
    stayLabel: "Casal com criança, fim de semana",
    quote:
      "Acordar olhando o mar pela janela e descer de chinelo para a praia não tem preço. Para quem viaja de carro com criança pequena, ter vaga no prédio fez toda a diferença.",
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
      "Após escolher as datas e o imóvel, você envia o pedido pelo WhatsApp (11) 98732-2078. Confirmamos a disponibilidade exata na hora e enviamos o contrato simples de temporada. A reserva é confirmada com sinal via PIX/transferência e o restante conforme combinado até a entrada.",
  },
  {
    question: "Há alguma taxa de serviço extra como nos aplicativos?",
    answer:
      "Não. Ao reservar direto com a Jôsy Novaes você paga apenas o valor transparente das diárias somado à taxa única de limpeza de saída, com zero comissão de plataforma.",
  },
  {
    question: "Preciso levar roupa de cama, toalhas e travesseiros?",
    answer:
      "Para higiene e conforto das famílias na praia, os imóveis contam com travesseiros com capa protetora, enquanto lençóis, fronhas e toalhas pessoais ficam por conta dos hóspedes (algumas unidades oferecem enxoval opcional mediante aviso prévio).",
  },
  {
    question: "Como funciona a autorização na portaria dos condomínios?",
    answer:
      "Seguindo as normas condominiais de Praia Grande e a LGPD, enviamos uma ficha simples 48h antes do check-in solicitando apenas nome completo e documento dos adultos hospedados e placa do veículo para liberar sua entrada sem demora.",
  },
  {
    question: "Aceitam animais de estimação (pets)?",
    answer:
      "A Casa Aconchego Caiçara aceita pets de pequeno e médio porte mediante aviso na reserva. Nos apartamentos, a permissão depende do regimento do condomínio e do porte do animal: consulte diretamente no card do imóvel ou pelo WhatsApp.",
  },
  {
    question: "Qual a distância real até a faixa de areia?",
    answer:
      "Todos os nossos 6 imóveis ficam entre 30 metros (frente-mar na Guilhermina) e 250 metros da praia (casa no Caiçara), entre 1 e 4 minutos de caminhada tranquila a pé.",
  },
];
