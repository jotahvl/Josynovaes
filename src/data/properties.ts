export type PropertyType = "apartamento" | "casa" | "kitnet";
export type NeighborhoodName = "Aviação" | "Tupi" | "Caiçara" | "Guilhermina";

export type IconKey =
  | "wifi"
  | "airVent"
  | "wind"
  | "tv"
  | "utensils"
  | "car"
  | "waves"
  | "umbrella"
  | "shield"
  | "sparkles"
  | "bedDouble"
  | "bedSingle"
  | "sofa"
  | "bath"
  | "flame"
  | "shirt"
  | "coffee"
  | "refrigerator"
  | "microwave"
  | "lock"
  | "key"
  | "paw"
  | "home"
  | "building"
  | "zap"
  | "award"
  | "mapPin";

export interface PropertyHighlight {
  icon: IconKey;
  title: string;
  description: string;
}

export interface SleepingRoom {
  room: string;
  bedsDescription: string;
  climate: string;
  details: string;
  bedIcons: ("double" | "single" | "bunk" | "sofa")[];
}

export interface AmenityItem {
  label: string;
  icon: IconKey;
  available: boolean;
  note?: string;
}

export interface AmenityCategory {
  category: string;
  items: AmenityItem[];
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  roomLabel: string;
  caption: string;
}

export interface NearbyPlace {
  name: string;
  distance: string;
  category: string;
}

export interface PropertyReview {
  author: string;
  origin: string;
  dateLabel: string;
  rating: number;
  stayType: string;
  comment: string;
}

export interface Property {
  slug: string;
  title: string;
  shortSubtitle: string;
  type: PropertyType;
  typeLabel: string;
  neighborhood: NeighborhoodName;
  neighborhoodSlug: string;
  badge: {
    label: string;
    variant: "cyan" | "sun";
  };
  distanceToBeachMeters: number;
  distanceLabel: string;
  isBeachfront: boolean;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  parkingSpaces: number;
  parkingNote: string;
  areaSqm: number;
  nightlyRate: number;
  cleaningFee: number;
  minNights: number;
  rating: number;
  reviewCount: number;
  ratingBreakdown: {
    limpeza: number;
    exatidao: number;
    checkin: number;
    comunicacao: number;
    localizacao: number;
    custoBeneficio: number;
  };
  acceptsPets: boolean;
  hasAirConditioning: boolean;
  hasPool: boolean;
  summary: string;
  descriptionParagraphs: string[];
  highlights: PropertyHighlight[];
  sleepingArrangements: SleepingRoom[];
  amenities: AmenityCategory[];
  gallery: GalleryPhoto[];
  nearbyPlaces: NearbyPlace[];
  mapQuery: string;
  houseRules: {
    checkIn: string;
    checkOut: string;
    quietHours: string;
    pets: string;
    smoking: string;
    linens: string;
    voltage: string;
    condoNotes: string;
    cancellation: string;
  };
  reviews: PropertyReview[];
}

export const PROPERTIES: Property[] = [
  {
    slug: "apto-aviacao-vista-mar",
    title: "Apartamento Brisa da Aviação",
    shortSubtitle: "Sacada com brisa do mar e sala ampla para até 6 pessoas a 120m da areia",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Pé na Areia", variant: "cyan" },
    distanceToBeachMeters: 120,
    distanceLabel: "120m da praia",
    isBeachfront: true,
    maxGuests: 6,
    bedrooms: 2,
    beds: 4,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga coberta e demarcada no térreo",
    areaSqm: 78,
    nightlyRate: 420,
    cleaningFee: 160,
    minNights: 2,
    rating: 4.94,
    reviewCount: 34,
    ratingBreakdown: {
      limpeza: 4.97,
      exatidao: 4.95,
      checkin: 4.96,
      comunicacao: 5.0,
      localizacao: 4.98,
      custoBeneficio: 4.91,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    summary:
      "A 120 metros da areia da Praia da Aviação, com 2 quartos (1 suíte), ar-condicionado, cozinha completa e sacada gourmet para curtir o fim de tarde em família.",
    descriptionParagraphs: [
      "Pensado para famílias que querem chegar, estacionar o carro na vaga coberta e resolver toda a semana a pé. O Apartamento Brisa da Aviação fica em rua tranquila a apenas uma quadra da orla da Aviação, com acesso rápido aos quiosques e à ciclovia.",
      "A sala em dois ambientes integra sofá retrátil confortável, mesa de jantar para 6 lugares e acesso direto à varanda. Os dois quartos contam com ar-condicionado split silencioso, cortina blackout e armários espaçosos para acomodar malas sem aperto.",
      "Na cozinha você encontra fogão 4 bocas com forno, geladeira duplex frost free, micro-ondas, airfryer, liquidificador e todos os utensílios para café da manhã em família ou jantar prático após a praia.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "A 2 minutos a pé da Praia da Aviação",
        description: "Atravesse apenas uma rua para pisar na areia e acessar quiosques e ciclovia.",
      },
      {
        icon: "airVent",
        title: "Climatização completa nos dois quartos",
        description: "Ar-condicionado split na suíte e no quarto de solteiro, além de ventilador de teto na sala.",
      },
      {
        icon: "car",
        title: "Vaga demarcada e portaria 24h",
        description: "Prédio com elevador social/serviço, ducha lava-pés na entrada e portaria presencial.",
      },
      {
        icon: "award",
        title: "Reserva direta sem taxas de aplicativo",
        description: "Atendimento pessoal com a Jôsy Novaes antes e durante toda a sua estadia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Suíte Casal)",
        bedsDescription: "1 cama de casal queen",
        climate: "Ar-condicionado split + cortina blackout",
        details: "Armário embutido, banheiro privativo e tomada próxima à cabeceira.",
        bedIcons: ["double"],
      },
      {
        room: "Quarto 2 (Família)",
        bedsDescription: "1 beliche + 1 cama de solteiro auxiliar",
        climate: "Ar-condicionado split + janela com tela",
        details: "Acomoda confortavelmente 3 pessoas entre adultos ou crianças.",
        bedIcons: ["bunk", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "1 sofá-cama retrátil de casal",
        climate: "Ventilador de teto + porta-balcão para sacada",
        details: "Espaço extra prático para o 6º hóspede com cortina na varanda.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Conforto",
        items: [
          { label: "Ar-condicionado nos 2 quartos", icon: "airVent", available: true },
          { label: "Ventilador de teto na sala", icon: "wind", available: true },
          { label: "Sacada envidraçada com churrasqueira portátil", icon: "flame", available: true },
          { label: "Prédio com elevador", icon: "building", available: true },
        ],
      },
      {
        category: "Entretenimento e Conectividade",
        items: [
          { label: "Wi-Fi fibra 300 Mbps", icon: "wifi", available: true },
          { label: "Smart TV 50\" na sala (YouTube / Netflix login próprio)", icon: "tv", available: true },
          { label: "Mesa para notebook e refeições", icon: "utensils", available: true },
        ],
      },
      {
        category: "Cozinha e Lavanderia",
        items: [
          { label: "Geladeira duplex e fogão com forno", icon: "refrigerator", available: true },
          { label: "Micro-ondas, cafeteira e airfryer", icon: "microwave", available: true },
          { label: "Panelas, louças e talheres para 8 pessoas", icon: "coffee", available: true },
          { label: "Máquina de lavar roupas e varal retrátil", icon: "shirt", available: true },
        ],
      },
      {
        category: "Praia e Estacionamento",
        items: [
          { label: "2 cadeiras de praia e 1 guarda-sol disponíveis", icon: "umbrella", available: true },
          { label: "1 vaga de garagem coberta e demarcada", icon: "car", available: true },
          { label: "Ducha externa no condomínio para voltar da praia", icon: "waves", available: true },
        ],
      },
      {
        category: "Não incluso neste imóvel",
        items: [
          {
            label: "Piscina no condomínio",
            icon: "waves",
            available: false,
            note: "Veja a Casa Aconchego Caiçara se desejar piscina privativa.",
          },
          {
            label: "Roupas de cama e banho inclusas por padrão",
            icon: "bedDouble",
            available: false,
            note: "Traga seu jogo de lençóis e toalhas; travesseiros com capa são fornecidos.",
          },
          {
            label: "Permissão para pets",
            icon: "paw",
            available: false,
            note: "Condomínio não autoriza animais para hóspedes de temporada.",
          },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/sala-2.webp",
        alt: "Sala iluminada com sofá amplo e acesso à varanda no Apartamento Brisa da Aviação",
        roomLabel: "Sala e Estar",
        caption: "Sala ampla iluminada pela luz natural da manhã",
      },
      {
        src: "/images/demo/hero-balcony.webp",
        alt: "Sacada vista mar com área de descanso",
        roomLabel: "Sacada",
        caption: "Brisa do oceano e espaço perfeito para o café da manhã",
      },
      {
        src: "/images/demo/quarto-2.jpg",
        alt: "Suíte principal com cama de casal e roupas limpas",
        roomLabel: "Suíte Casal",
        caption: "Quarto 1 com cama queen, ar-condicionado split e blackout",
      },
      {
        src: "/images/demo/cozinha-1.webp",
        alt: "Cozinha equipada com bancada, armários e eletrodomésticos",
        roomLabel: "Cozinha",
        caption: "Cozinha americana completa com geladeira duplex e airfryer",
      },
      {
        src: "/images/demo/banheiro-1.webp",
        alt: "Banheiro moderno com box blindex e iluminação clara",
        roomLabel: "Banheiro Social",
        caption: "Banheiros com box de vidro e chuveiro quente",
      },
      {
        src: "/images/demo/quarto-3.jpg",
        alt: "Segundo quarto amplo e arejado",
        roomLabel: "Quarto Família",
        caption: "Segundo dormitório arejado com ótima circulação",
      },
    ],
    nearbyPlaces: [
      { name: "Faixa de areia — Praia da Aviação", distance: "120 m (2 min a pé)", category: "Praia" },
      { name: "Padaria e Confeitaria Aviação", distance: "190 m (3 min a pé)", category: "Padaria" },
      { name: "Supermercado Extra / Pão de Açúcar região", distance: "550 m (7 min a pé)", category: "Mercado" },
      { name: "Farmácia Drogasil Av. Presidente Kennedy", distance: "420 m (5 min a pé)", category: "Farmácia" },
    ],
    mapQuery: "Praia da Aviacao, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h (flexível fora da alta temporada mediante combinado)",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h (Lei do Silêncio e regimento interno do condomínio)",
      pets: "Não permitidos neste condomínio",
      smoking: "Proibido fumar dentro do apartamento (permitido apenas na sacada com portas fechadas)",
      linens: "Travesseiros com protetor inclusos; levar lençóis, fronhas e toalhas pessoais",
      voltage: "Tomadas 110V (chuveiros 220V)",
      condoNotes: "Envio obrigatório de nome e documento dos hóspedes e placa do carro 48h antes para portaria.",
      cancellation: "Reagendamento sem custo com até 15 dias de antecedência; consulte condições para feriados.",
    },
    reviews: [
      {
        author: "Camila Ferreira",
        origin: "Santo André — SP",
        dateLabel: "Novembro de 2026",
        rating: 5,
        stayType: "Família com 2 crianças",
        comment:
          "Apartamento muito limpo, tudo funcionando e pertinho da praia mesmo. Não precisamos tirar o carro da garagem nenhum dia.",
      },
      {
        author: "Eduardo Lemos",
        origin: "São Bernardo do Campo — SP",
        dateLabel: "Outubro de 2026",
        rating: 5,
        stayType: "Grupo de 5 pessoas",
        comment:
          "O ar-condicionado nos dois quartos salvou nos dias quentes e o Wi-Fi aguentou super bem para trabalharmos na sexta.",
      },
      {
        author: "Tatiana Rocha",
        origin: "Jundiaí — SP",
        dateLabel: "Setembro de 2026",
        rating: 4.9,
        stayType: "Casal e pais idosos",
        comment:
          "O elevador e o acesso fácil no térreo ajudaram muito meus pais. A Jôsy responde rápido no WhatsApp qualquer dúvida.",
      },
    ],
  },
  {
    slug: "apto-aviacao-familia",
    title: "Apartamento Solar da Aviação",
    shortSubtitle: "Planta espaçosa para até 8 hóspedes em prédio com portaria e garagem na Aviação",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Destaque", variant: "sun" },
    distanceToBeachMeters: 180,
    distanceLabel: "180m da praia",
    isBeachfront: false,
    maxGuests: 8,
    bedrooms: 2,
    beds: 5,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga coletiva suficiente no condomínio (portaria 24h)",
    areaSqm: 86,
    nightlyRate: 480,
    cleaningFee: 180,
    minNights: 2,
    rating: 4.91,
    reviewCount: 28,
    ratingBreakdown: {
      limpeza: 4.92,
      exatidao: 4.93,
      checkin: 4.95,
      comunicacao: 4.98,
      localizacao: 4.9,
      custoBeneficio: 4.89,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    summary:
      "Apartamento amplo de 86 m² na Aviação pensado para receber até 8 pessoas com conforto, mesa grande para refeições, cozinha equipada e 3 minutos a pé do mar.",
    descriptionParagraphs: [
      "Se você viaja com família grande ou duas famílias juntas, espaço faz toda a diferença. O Apartamento Solar da Aviação entrega 86 m² bem distribuídos, sala generosa e dois dormitórios grandes que fogem da sensação de aperto.",
      "A cozinha conta com bancada passa-pratos integrada à sala de jantar, facilitando preparar o almoço enquanto todos conversam e descansam da praia. Há área de serviço ventilada com tanque e máquina de lavar.",
      "Localizado a 180 metros da praia e próximo ao centro comercial da Aviação, com fácil acesso a supermercados, sorveterias e feira noturna.",
    ],
    highlights: [
      {
        icon: "home",
        title: "Espaço real para até 8 hóspedes",
        description: "Planta de 86 m² com 5 camas bem distribuídas e dois banheiros completos.",
      },
      {
        icon: "utensils",
        title: "Cozinha equipada para refeições em grupo",
        description: "Geladeira grande, cooktop, forno, sanduicheira, cafeteira e panelas grandes.",
      },
      {
        icon: "airVent",
        title: "Ar-condicionado + ventiladores",
        description: "Quartos climatizados e excelente ventilação cruzada de praia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Suíte Família)",
        bedsDescription: "1 cama de casal + 1 cama de solteiro",
        climate: "Ar-condicionado split + ventilador de teto",
        details: "Ideal para casal com filho pequeno, com banheiro privativo ao lado.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Quarto 2 (Dormitório Amplo)",
        bedsDescription: "1 beliche + 1 cama de solteiro + bicama",
        climate: "Ar-condicionado portátil / ventilação reforçada",
        details: "Acomoda até 4 jovens ou crianças com colchões D33 confortáveis.",
        bedIcons: ["bunk", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "1 sofá-cama de casal",
        climate: "Ventilador de teto + sacada lateral",
        details: "Permite completar 8 hóspedes mantendo circulação livre.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Conforto",
        items: [
          { label: "Ar-condicionado na suíte e climatizador no 2º quarto", icon: "airVent", available: true },
          { label: "Ventiladores de teto em todos os cômodos", icon: "wind", available: true },
          { label: "Elevador social e de serviço", icon: "building", available: true },
        ],
      },
      {
        category: "Cozinha e Lavanderia",
        items: [
          { label: "Cozinha completa com forno e freezer espaçoso", icon: "refrigerator", available: true },
          { label: "Micro-ondas, liquidificador e sanduicheira", icon: "microwave", available: true },
          { label: "Máquina de lavar roupas 11 kg", icon: "shirt", available: true },
        ],
      },
      {
        category: "Entretenimento e Praia",
        items: [
          { label: "Wi-Fi fibra 300 Mbps", icon: "wifi", available: true },
          { label: "Smart TV 43\" com canais abertos e apps", icon: "tv", available: true },
          { label: "1 vaga de garagem no condomínio", icon: "car", available: true },
          { label: "Chuveirão na área comum para retorno da praia", icon: "waves", available: true },
        ],
      },
      {
        category: "Não incluso",
        items: [
          { label: "Piscina", icon: "waves", available: false },
          { label: "Enxoval de cama e banho", icon: "bedDouble", available: false, note: "Levar lençóis e toalhas." },
          { label: "Animais de estimação", icon: "paw", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/sala-6.jpg",
        alt: "Sala moderna com sofá espaçoso e ar-condicionado split no Apartamento Solar da Aviação",
        roomLabel: "Sala e Climatização",
        caption: "Sala moderna com ar-condicionado split para reunir família e amigos",
      },
      {
        src: "/images/demo/quarto-1.jpg",
        alt: "Quarto de casal espaçoso",
        roomLabel: "Suíte Casal",
        caption: "Suíte com cama de casal, solteiro auxiliar e ar-condicionado",
      },
      {
        src: "/images/demo/cozinha-2.webp",
        alt: "Cozinha planejada com armários e área de jantar",
        roomLabel: "Cozinha",
        caption: "Cozinha prática e completa para preparar refeições em grupo",
      },
      {
        src: "/images/demo/quarto-4.webp",
        alt: "Segundo quarto confortável e iluminado",
        roomLabel: "Quarto 2",
        caption: "Segundo quarto amplo pronto para famílias",
      },
      {
        src: "/images/demo/praia-areia.jpg",
        alt: "Faixa de areia limpa próxima ao imóvel",
        roomLabel: "Praia da Aviação",
        caption: "A apenas 180 metros da faixa de areia",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Aviação (Quiosques)", distance: "180 m (3 min a pé)", category: "Praia" },
      { name: "Avenida Presidente Kennedy (Comércio)", distance: "220 m (3 min a pé)", category: "Comércio" },
      { name: "Supermercado Atacadão / Assaí região", distance: "1,4 km (4 min de carro)", category: "Mercado" },
      { name: "Padaria e Pizzaria local", distance: "250 m (4 min a pé)", category: "Alimentação" },
    ],
    mapQuery: "Vila Aviacao, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h",
      pets: "Não aceita pets por regra condominial",
      smoking: "Proibido fumar nas dependências internas",
      linens: "Levar roupas de cama e banho; travesseiros disponíveis",
      voltage: "110V padrão (chuveiros 220V)",
      condoNotes: "Uso obrigatório de pulseira/identificação do prédio se solicitado pela portaria em alta temporada.",
      cancellation: "Cancelamento ou troca de datas gratuita até 15 dias antes da entrada.",
    },
    reviews: [
      {
        author: "Juliana Prado",
        origin: "Sorocaba — SP",
        dateLabel: "Outubro de 2026",
        rating: 5,
        stayType: "8 pessoas (2 famílias)",
        comment:
          "Coube todo mundo com sobra e a cozinha tem tudo mesmo. O valor direto ficou bem melhor que os anúncios parecidos que vimos fora.",
      },
      {
        author: "Ricardo Alencar",
        origin: "Mogi das Cruzes — SP",
        dateLabel: "Setembro de 2026",
        rating: 4.9,
        stayType: "Família com adolescentes",
        comment:
          "Muito próximo de mercado e farmácia. Prédio organizado, porteiros educados e entrada sem burocracia.",
      },
    ],
  },
  {
    slug: "apto-tupi-varanda",
    title: "Apartamento Conforto Tupi",
    shortSubtitle: "Varanda ventilada, prédio tranquilo e excelente localização a 150m da Praia da Tupi",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Tupi",
    neighborhoodSlug: "tupi",
    badge: { label: "Novo no Site", variant: "sun" },
    distanceToBeachMeters: 150,
    distanceLabel: "150m da praia",
    isBeachfront: false,
    maxGuests: 6,
    bedrooms: 2,
    beds: 4,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga coberta com portão automatizado",
    areaSqm: 72,
    nightlyRate: 390,
    cleaningFee: 150,
    minNights: 2,
    rating: 4.95,
    reviewCount: 19,
    ratingBreakdown: {
      limpeza: 4.98,
      exatidao: 4.96,
      checkin: 4.94,
      comunicacao: 5.0,
      localizacao: 4.95,
      custoBeneficio: 4.94,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    summary:
      "Na tradicional Praia da Tupi, apartamento recém-revisado para até 6 hóspedes com ar-condicionado, varanda gostosa para descansar à noite e comércio completo na esquina.",
    descriptionParagraphs: [
      "A Praia da Tupi é uma das queridinhas de quem busca sossego sem abrir mão de facilidade. Este apartamento fica a 150 metros do calçadão, em um prédio familiar bem cuidado e silencioso à noite.",
      "Com dois quartos bem iluminados, dois banheiros e cozinha funcional equipada com forno elétrico e cafeteira, oferece um ótimo equilíbrio entre tarifa justa e conforto real para casais ou famílias de até 6 pessoas.",
      "Ao voltar da praia, é só aproveitar a ducha do térreo antes de subir de elevador — e à noite você está a poucos minutos a pé da feirinha da Tupi.",
    ],
    highlights: [
      {
        icon: "mapPin",
        title: "Ponto estratégico na Vila Tupi",
        description: "A 150m do mar e perto de padaria, açougue, mercado e farmácia aberta até tarde.",
      },
      {
        icon: "sparkles",
        title: "Cuidado impecável na limpeza",
        description: "Nota 4,98 em limpeza e organização segundo hóspedes recentes.",
      },
      {
        icon: "wifi",
        title: "Wi-Fi estável + mesa de apoio",
        description: "Ótimo para quem precisa responder trabalho remoto pela manhã antes de ir à praia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Suíte Casal)",
        bedsDescription: "1 cama de casal padrão",
        climate: "Ar-condicionado split + janela antirruído",
        details: "Banheiro privativo integrado e armário amplo.",
        bedIcons: ["double"],
      },
      {
        room: "Quarto 2 (Solteiro)",
        bedsDescription: "2 camas de solteiro + 1 colchão auxiliar",
        climate: "Ventilador de teto potente + cortina blecaute",
        details: "Espaçoso e ventilado, com fácil circulação entre as camas.",
        bedIcons: ["single", "single"],
      },
      {
        room: "Sala",
        bedsDescription: "1 sofá-cama confortável",
        climate: "Ventilador de teto + porta de vidro para varanda",
        details: "Acomoda o 6º hóspede com conforto.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Estrutura",
        items: [
          { label: "Ar-condicionado split na suíte", icon: "airVent", available: true },
          { label: "Ventiladores de teto nos 2 quartos e sala", icon: "wind", available: true },
          { label: "Varanda mobiliada com rede ou cadeiras", icon: "umbrella", available: true },
          { label: "Elevador e acessibilidade no hall", icon: "building", available: true },
        ],
      },
      {
        category: "Cozinha Completa",
        items: [
          { label: "Geladeira duplex, fogão 4 bocas e micro-ondas", icon: "refrigerator", available: true },
          { label: "Cafeteira elétrica e utensílios completos", icon: "coffee", available: true },
          { label: "Área de serviço com tanque e máquina de lavar", icon: "shirt", available: true },
        ],
      },
      {
        category: "Conectividade e Garagem",
        items: [
          { label: "Wi-Fi fibra 250 Mbps", icon: "wifi", available: true },
          { label: "Smart TV 43\" na sala", icon: "tv", available: true },
          { label: "1 vaga de garagem coberta", icon: "car", available: true },
        ],
      },
      {
        category: "Não incluso",
        items: [
          { label: "Piscina", icon: "waves", available: false },
          { label: "Roupas de cama e banho", icon: "bedDouble", available: false },
          { label: "Animais de estimação", icon: "paw", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/cozinha-3.webp",
        alt: "Sala de jantar e cozinha luminosas no Apartamento Conforto Tupi",
        roomLabel: "Cozinha e Jantar",
        caption: "Ambiente claro, integrado e completo para refeições em família",
      },
      {
        src: "/images/demo/quarto-4.webp",
        alt: "Suíte moderna iluminada com ar-condicionado",
        roomLabel: "Suíte e Estar",
        caption: "Ambiente confortável com ar-condicionado split e boa iluminação",
      },
      {
        src: "/images/demo/quarto-5.webp",
        alt: "Dormitório acolhedor com cama de casal",
        roomLabel: "Suíte Casal",
        caption: "Suíte silenciosa com ar-condicionado e banheiro privativo",
      },
      {
        src: "/images/demo/quarto-6.jpg",
        alt: "Segundo quarto moderno e limpo",
        roomLabel: "Quarto 2",
        caption: "Quarto de solteiro arejado para crianças ou amigos",
      },
      {
        src: "/images/demo/praia-aerial.webp",
        alt: "Vista costeira de praia e orla ensolarada",
        roomLabel: "Praia da Tupi",
        caption: "Orla arborizada da Tupi a apenas 150 metros",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Tupi (Calçadão e Ciclovia)", distance: "150 m (2 min a pé)", category: "Praia" },
      { name: "Supermercado Tupi / Padaria", distance: "240 m (3 min a pé)", category: "Mercado" },
      { name: "Feirinha de Artesanato da Tupi", distance: "450 m (6 min a pé)", category: "Lazer" },
      { name: "Farmácia e Caixas Eletrônicos", distance: "300 m (4 min a pé)", category: "Serviços" },
    ],
    mapQuery: "Vila Tupi, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h",
      pets: "Não permitidos",
      smoking: "Proibido fumar dentro do apartamento",
      linens: "Levar lençóis, fronhas e toalhas pessoais",
      voltage: "110V (chuveiros 220V)",
      condoNotes: "Proibido estender toalhas ou roupas na mureta da varanda virada para a rua (regra do condomínio).",
      cancellation: "Cancelamento ou remarcação flexível com aviso prévio de 15 dias.",
    },
    reviews: [
      {
        author: "Fernanda Teles",
        origin: "Osasco — SP",
        dateLabel: "Novembro de 2026",
        rating: 5,
        stayType: "Casal + 2 filhos",
        comment:
          "Tudo super limpo e cheiroso quando chegamos. A Tupi é bem familiar e o apartamento tem um silêncio ótimo para dormir.",
      },
      {
        author: "Gustavo Nogueira",
        origin: "Campinas — SP",
        dateLabel: "Agosto de 2026",
        rating: 4.9,
        stayType: "Família de 5 pessoas",
        comment:
          "Prédio seguro, portaria atenciosa e 2 minutinhos da areia. Já deixamos contato salvo para voltar no verão.",
      },
    ],
  },
  {
    slug: "casa-caicara-piscina",
    title: "Casa Aconchego Caiçara",
    shortSubtitle: "Casa inteira térrea com piscina privativa, churrasqueira, 3 quartos e 2 vagas (aceita pet)",
    type: "casa",
    typeLabel: "Casa",
    neighborhood: "Caiçara",
    neighborhoodSlug: "caicara",
    badge: { label: "Para Grupos · Pet", variant: "sun" },
    distanceToBeachMeters: 250,
    distanceLabel: "250m da praia",
    isBeachfront: false,
    maxGuests: 10,
    bedrooms: 3,
    beds: 7,
    bathrooms: 3,
    parkingSpaces: 2,
    parkingNote: "2 vagas internas privativas em garagem fechada",
    areaSqm: 165,
    nightlyRate: 690,
    cleaningFee: 240,
    minNights: 2,
    rating: 4.96,
    reviewCount: 41,
    ratingBreakdown: {
      limpeza: 4.95,
      exatidao: 4.97,
      checkin: 4.96,
      comunicacao: 5.0,
      localizacao: 4.92,
      custoBeneficio: 4.96,
    },
    acceptsPets: true,
    hasAirConditioning: true,
    hasPool: true,
    summary:
      "Casa independente para até 10 pessoas no Vila Caiçara, com piscina privativa, área gourmet com churrasqueira coberta, 3 quartos (2 com ar-condicionado), 2 vagas e quintal fechado para pets.",
    descriptionParagraphs: [
      "Ideal para reunir toda a família sem depender de regras de condomínio nem dividir elevador. A Casa Aconchego Caiçara oferece quintal privativo murado, piscina com deck ensolarado e área gourmet coberta perfeita para churrascos de fim de tarde.",
      "São 3 dormitórios amplos (sendo 1 suíte), sala de estar confortável e 3 banheiros completos (incluindo banheiro externo de apoio à piscina para ninguém precisar entrar molhado em casa).",
      "Fica em rua residencial tranquila do Caiçara, a cerca de 4 minutos caminhando até a praia e a poucos passos da famosa feirinha noturna e de bons restaurantes do bairro.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Piscina privativa + churrasqueira coberta",
        description: "Área de lazer exclusiva do seu grupo, com mesa externa para 10 pessoas e banheiro na área externa.",
      },
      {
        icon: "paw",
        title: "Pet-friendly com quintal fechado",
        description: "Seu cachorro de pequeno ou médio porte pode acompanhar a família com segurança.",
      },
      {
        icon: "car",
        title: "2 vagas internas em garagem privativa",
        description: "Portão seguro e espaço fácil para até 2 carros médios/grandes.",
      },
      {
        icon: "airVent",
        title: "Conforto térmico para 10 hóspedes",
        description: "Ar-condicionado split em 2 quartos e ventiladores de teto no 3º dormitório e sala.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Suíte Principal)",
        bedsDescription: "1 cama de casal queen + 1 cama auxiliar solteiro",
        climate: "Ar-condicionado split 12.000 BTUs",
        details: "Banheiro privativo completo, armário e porta com vista para área externa.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Quarto 2 (Dormitório Grupo)",
        bedsDescription: "2 beliches (4 lugares)",
        climate: "Ar-condicionado split + janela ampla",
        details: "Perfeito para crianças, jovens ou amigos — colchões novos e firmes.",
        bedIcons: ["bunk", "bunk"],
      },
      {
        room: "Quarto 3 (Casal / Apoio)",
        bedsDescription: "1 cama de casal + 1 cama de solteiro",
        climate: "Ventilador de teto potente + tela mosquiteiro",
        details: "Quarto térreo silencioso, ótimo para avós ou casais.",
        bedIcons: ["double", "single"],
      },
    ],
    amenities: [
      {
        category: "Área de Lazer Privativa",
        items: [
          { label: "Piscina exclusiva com iluminação noturna", icon: "waves", available: true },
          { label: "Churrasqueira a carvão coberta + pia de apoio", icon: "flame", available: true },
          { label: "Freezer horizontal extra para bebidas", icon: "refrigerator", available: true },
          { label: "Banheiro completo na área externa", icon: "bath", available: true },
        ],
      },
      {
        category: "Climatização e Família",
        items: [
          { label: "Ar-condicionado split em 2 quartos", icon: "airVent", available: true },
          { label: "Ventiladores no 3º quarto, sala e área gourmet", icon: "wind", available: true },
          { label: "Aceita pets (pequeno/médio porte, mediante aviso)", icon: "paw", available: true },
          { label: "2 vagas fechadas de garagem", icon: "car", available: true },
        ],
      },
      {
        category: "Cozinha, Wi-Fi e Segurança",
        items: [
          { label: "Wi-Fi fibra 400 Mbps cobrindo casa e área da piscina", icon: "wifi", available: true },
          { label: "Smart TV 55\" na sala + caixa de som Bluetooth ambiente", icon: "tv", available: true },
          { label: "Cozinha grande completa para 10 pessoas + máquina de lavar", icon: "utensils", available: true },
          { label: "Cerca elétrica e monitoramento externo na rua", icon: "lock", available: true },
        ],
      },
      {
        category: "Não incluso",
        items: [
          { label: "Festas/eventos com som alto para convidados externos", icon: "shield", available: false, note: "Permitido apenas para hóspedes da reserva." },
          { label: "Roupas de cama e banho", icon: "bedDouble", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/casa-piscina-1.webp",
        alt: "Casa de praia com piscina ampla e área de descanso ensolarada",
        roomLabel: "Área da Piscina",
        caption: "Piscina privativa cercada por área de sol e privacidade",
      },
      {
        src: "/images/demo/casa-varanda.webp",
        alt: "Área externa gourmet e varanda sombreada",
        roomLabel: "Varanda Gourmet",
        caption: "Varanda coberta perfeita para churrasco e refeições juntos",
      },
      {
        src: "/images/demo/sala-4.jpg",
        alt: "Sala ampla da casa para até 10 pessoas",
        roomLabel: "Sala de Estar",
        caption: "Sala espaçosa integrada com fácil acesso ao quintal",
      },
      {
        src: "/images/demo/quarto-2.jpg",
        alt: "Suíte principal confortável com cama de casal",
        roomLabel: "Suíte 1",
        caption: "Suíte principal climatizada com cama queen",
      },
      {
        src: "/images/demo/cozinha-4.webp",
        alt: "Cozinha espaçosa e equipada",
        roomLabel: "Cozinha",
        caption: "Cozinha completa preparada para grupos grandes",
      },
      {
        src: "/images/demo/casa-piscina-2.webp",
        alt: "Detalhe da área externa de lazer da casa",
        roomLabel: "Quintal",
        caption: "Espaço livre para crianças e seu pet brincarem com segurança",
      },
    ],
    nearbyPlaces: [
      { name: "Praia do Caiçara (faixa ampla de areia)", distance: "250 m (4 min a pé)", category: "Praia" },
      { name: "Praça e Feirinha do Caiçara", distance: "450 m (6 min a pé)", category: "Lazer" },
      { name: "Supermercado Extra Caiçara", distance: "600 m (2 min de carro)", category: "Mercado" },
      { name: "Açougue, Padaria e Farmácia", distance: "350 m (4 min a pé)", category: "Comércio" },
    ],
    mapQuery: "Vila Caicara, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h (entrega de chaves combinada direto com a equipe local)",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h (proibido som automotivo ou caixas de som em volume alto a qualquer hora)",
      pets: "Aceita até 2 pets de pequeno/médio porte sem custo adicional (avise ao reservar)",
      smoking: "Permitido apenas nas áreas externas descobertas",
      linens: "Levar jogos de cama e banho; travesseiros com capas limpas fornecidos",
      voltage: "110V (chuveiros e aparelhos de ar em 220V)",
      condoNotes: "Imóvel independente — exclusivo do grupo reservado (não permitido receber visitantes além do limite de 10 pessoas).",
      cancellation: "Troca de data gratuita até 20 dias antes; consulte pacotes de Natal/Ano Novo/Carnaval.",
    },
    reviews: [
      {
        author: "Marcos Vinícius",
        origin: "Campinas — SP",
        dateLabel: "Novembro de 2026",
        rating: 5,
        stayType: "Grupo de 9 familiares",
        comment:
          "Melhor escolha para irmos todos juntos com nosso cachorro. A casa é térrea, segura, piscina limpa e churrasqueira espaçosa.",
      },
      {
        author: "Simone & Família",
        origin: "Ribeirão Pires — SP",
        dateLabel: "Outubro de 2026",
        rating: 5,
        stayType: "10 hóspedes",
        comment:
          "Fica bem perto da praia e da praça do Caiçara. Ter um freezer só para bebidas na área da churrasqueira facilitou demais!",
      },
    ],
  },
  {
    slug: "kitao-guilhermina-orla",
    title: "Kitão Amplo Guilhermina",
    shortSubtitle: "Espaço versátil e bem dividido a 100m da areia para até 4 hóspedes com vaga de garagem",
    type: "kitnet",
    typeLabel: "Kitão",
    neighborhood: "Guilhermina",
    neighborhoodSlug: "guilhermina",
    badge: { label: "Custo-Benefício", variant: "cyan" },
    distanceToBeachMeters: 100,
    distanceLabel: "100m da praia",
    isBeachfront: false,
    maxGuests: 4,
    bedrooms: 1,
    beds: 3,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "1 vaga coletiva no prédio (portaria diurna/noturna)",
    areaSqm: 44,
    nightlyRate: 260,
    cleaningFee: 110,
    minNights: 2,
    rating: 4.89,
    reviewCount: 25,
    ratingBreakdown: {
      limpeza: 4.94,
      exatidao: 4.92,
      checkin: 4.9,
      comunicacao: 4.98,
      localizacao: 4.96,
      custoBeneficio: 4.97,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    summary:
      "Kitão super bem aproveitado (44 m²) na Guilhermina com divisória aconchegante, cozinha separada, ar-condicionado e garagem a 100 metros do mar.",
    descriptionParagraphs: [
      "Muito maior que uma kitnet convencional, o Kitão Amplo Guilhermina tem 44 m² com cozinha separada por balcão, garantindo mais privacidade e praticidade para casais ou famílias pequenas com até 4 pessoas.",
      "Está situado em um dos bairros mais valorizados de Praia Grande: você sai a pé para a praia em menos de 2 minutos e tem mercados, pizzarias e a Praça da Guilhermina a poucos quarteirões.",
      "Conta com ar-condicionado split silencioso, Wi-Fi rápido, Smart TV e enxoval de cozinha novinho — excelente custo-benefício para finais de semana ou temporadas mais longas.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "100 metros da Praia da Guilhermina",
        description: "Região plana, arborizada e muito movimentada para caminhar dia e noite.",
      },
      {
        icon: "utensils",
        title: "Cozinha independente bem equipada",
        description: "Fogão, geladeira frost free, micro-ondas e balcão para 4 refeições.",
      },
      {
        icon: "car",
        title: "Garagem no prédio + elevador",
        description: "Conforto essencial especialmente para quem viaja com bagagem de praia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Ambiente Dormitório / Estar",
        bedsDescription: "1 cama de casal + 1 beliche",
        climate: "Ar-condicionado split + ventilador de teto + cortina blackout",
        details: "Layout amplo sem aperto, com armário e tomadas ao lado das camas.",
        bedIcons: ["double", "bunk"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Praticidade",
        items: [
          { label: "Ar-condicionado split + ventilador de teto", icon: "airVent", available: true },
          { label: "Prédio com elevador e portaria", icon: "building", available: true },
          { label: "1 vaga de garagem no condomínio", icon: "car", available: true },
        ],
      },
      {
        category: "Cozinha e Conectividade",
        items: [
          { label: "Cozinha separada com geladeira, fogão e micro-ondas", icon: "refrigerator", available: true },
          { label: "Wi-Fi fibra 200 Mbps", icon: "wifi", available: true },
          { label: "Smart TV 40\" giratória", icon: "tv", available: true },
        ],
      },
      {
        category: "Não incluso",
        items: [
          { label: "Máquina de lavar roupas", icon: "shirt", available: false, note: "Possui tanque e varal de apartamento." },
          { label: "Roupas de cama e banho", icon: "bedDouble", available: false },
          { label: "Pets", icon: "paw", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/sala-5.jpg",
        alt: "Ambiente amplo e aconchegante do Kitão Guilhermina",
        roomLabel: "Ambiente Principal",
        caption: "44 m² bem iluminados com divisória prática",
      },
      {
        src: "/images/demo/quarto-3.jpg",
        alt: "Área de dormir confortável",
        roomLabel: "Dormitório",
        caption: "Cama de casal e beliche com ar-condicionado",
      },
      {
        src: "/images/demo/cozinha-1.webp",
        alt: "Cozinha independente equipada",
        roomLabel: "Cozinha",
        caption: "Cozinha completa separada do espaço de descanso",
      },
      {
        src: "/images/demo/banheiro-1.webp",
        alt: "Banheiro limpo e moderno",
        roomLabel: "Banheiro",
        caption: "Banheiro amplo com box de vidro",
      },
      {
        src: "/images/demo/praia-areia.jpg",
        alt: "Praia da Guilhermina próxima ao imóvel",
        roomLabel: "Orla Guilhermina",
        caption: "A apenas 100 metros da areia",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Guilhermina", distance: "100 m (2 min a pé)", category: "Praia" },
      { name: "Praça e Feirinha da Guilhermina", distance: "500 m (6 min a pé)", category: "Lazer" },
      { name: "Supermercado Extra / Pão de Açúcar", distance: "400 m (5 min a pé)", category: "Mercado" },
      { name: "Boqueirão (Av. Costa e Silva)", distance: "1,1 km (4 min de carro)", category: "Comércio" },
    ],
    mapQuery: "Guilhermina, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h",
      pets: "Não permitidos pelo condomínio",
      smoking: "Proibido fumar no imóvel",
      linens: "Levar jogo de lençol, fronha e toalhas pessoais",
      voltage: "110V (chuveiro 220V)",
      condoNotes: "Vaga rotativa suficiente; chegar com placa do carro previamente informada na portaria.",
      cancellation: "Remarcação sem custo com aviso mínimo de 15 dias.",
    },
    reviews: [
      {
        author: "Beatriz Salles",
        origin: "Guarulhos — SP",
        dateLabel: "Outubro de 2026",
        rating: 5,
        stayType: "Casal + 1 criança",
        comment:
          "Melhor localização possível pelo valor. Super perto de tudo e bem maior do que parecia nas fotos.",
      },
      {
        author: "Leonardo Costa",
        origin: "São Paulo — SP",
        dateLabel: "Setembro de 2026",
        rating: 4.9,
        stayType: "Casal",
        comment:
          "Limpeza excelente e Wi-Fi funcionou perfeitamente. A Jôsy tirou todas as nossas dúvidas rapidinho.",
      },
    ],
  },
  {
    slug: "kitnet-guilhermina-frente-mar",
    title: "Kitnet Frente Mar Guilhermina",
    shortSubtitle: "De frente para o mar na Guilhermina: atravesse o calçadão e pise na areia (até 4 hóspedes)",
    type: "kitnet",
    typeLabel: "Kitnet Frente Mar",
    neighborhood: "Guilhermina",
    neighborhoodSlug: "guilhermina",
    badge: { label: "Frente Mar", variant: "cyan" },
    distanceToBeachMeters: 30,
    distanceLabel: "30m · Frente Mar",
    isBeachfront: true,
    maxGuests: 4,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "1 vaga coletiva no condomínio frente-mar",
    areaSqm: 38,
    nightlyRate: 310,
    cleaningFee: 110,
    minNights: 2,
    rating: 4.97,
    reviewCount: 47,
    ratingBreakdown: {
      limpeza: 4.98,
      exatidao: 4.96,
      checkin: 4.97,
      comunicacao: 5.0,
      localizacao: 5.0,
      custoBeneficio: 4.95,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    summary:
      "Localização pé na areia de verdade na Avenida Presidente Castelo Branco, na Guilhermina. Vista para o mar, ar-condicionado e estrutura prática para casais ou famílias pequenas.",
    descriptionParagraphs: [
      "Quer abrir a janela de manhã, ouvir o som do mar e descer direto para a areia? Nossa Kitnet Frente Mar Guilhermina fica na avenida da orla, sem precisar caminhar quarteirões carregando cadeira e guarda-sol.",
      "O espaço de 38 m² foi planejado para otimizar o conforto de até 4 pessoas, com cama de casal confortável, sofá-cama de casal firme, ar-condicionado split, Smart TV e cozinha compacta com tudo que você precisa para estadias curtas ou feriados.",
      "O condomínio possui elevador, portaria 24h e chuveiro na entrada para voltar da praia tranquilo.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Localização nota 5,0 — Frente Mar",
        description: "Apenas a avenida da orla separa o prédio da areia da Praia da Guilhermina.",
      },
      {
        icon: "airVent",
        title: "Ar-condicionado + vista iluminada",
        description: "Janelão amplo com brisa marinha durante o dia e quarto geladinho à noite.",
      },
      {
        icon: "umbrella",
        title: "Praticidade total para fim de semana",
        description: "Duas cadeiras de praia inclusas e comércio da Guilhermina a poucos minutos a pé.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Ambiente Integrado Vista Mar",
        bedsDescription: "1 cama de casal + 1 sofá-cama de casal",
        climate: "Ar-condicionado split + ventilador de teto",
        details: "Acomoda com praticidade um casal ou casal com até 2 crianças.",
        bedIcons: ["double", "sofa"],
      },
    ],
    amenities: [
      {
        category: "Vista e Localização",
        items: [
          { label: "Prédio frente ao mar na Av. Castelo Branco", icon: "waves", available: true },
          { label: "2 cadeiras de praia inclusas", icon: "umbrella", available: true },
          { label: "Portaria 24 horas e elevador", icon: "building", available: true },
          { label: "1 vaga de garagem no condomínio", icon: "car", available: true },
        ],
      },
      {
        category: "Conforto e Cozinha",
        items: [
          { label: "Ar-condicionado split e ventilador de teto", icon: "airVent", available: true },
          { label: "Wi-Fi fibra 250 Mbps + Smart TV", icon: "wifi", available: true },
          { label: "Geladeira, cooktop 2 bocas, micro-ondas e cafeteira", icon: "microwave", available: true },
        ],
      },
      {
        category: "Não incluso",
        items: [
          { label: "Forno convencional / máquina de lavar", icon: "shirt", available: false },
          { label: "Roupas de cama e banho", icon: "bedDouble", available: false },
          { label: "Animais de estimação", icon: "paw", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/demo/vista-janela.jpg",
        alt: "Janela luminosa voltada para a orla e mar azul",
        roomLabel: "Vista da Janela",
        caption: "Acorde olhando a brisa e a luz da orla da Guilhermina",
      },
      {
        src: "/images/demo/mar-sol.jpg",
        alt: "Mar azul e faixa de areia em frente ao condomínio",
        roomLabel: "Frente ao Mar",
        caption: "Basta atravessar o calçadão para aproveitar a praia",
      },
      {
        src: "/images/demo/sala-6.jpg",
        alt: "Espaço interno moderno e integrado da kitnet",
        roomLabel: "Ambiente Integrado",
        caption: "Ambiente limpo, moderno e confortável para até 4 hóspedes",
      },
      {
        src: "/images/demo/cozinha-2.webp",
        alt: "Cozinha prática bem equipada",
        roomLabel: "Cozinha Compacta",
        caption: "Tudo à mão para café da manhã e lanches rápidos",
      },
      {
        src: "/images/demo/banheiro-1.webp",
        alt: "Banheiro completo e iluminado",
        roomLabel: "Banheiro",
        caption: "Banheiro organizado com ducha forte",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Guilhermina (Em frente)", distance: "30 m (menos de 1 min)", category: "Praia" },
      { name: "Quiosques da Orla & Ciclovia", distance: "40 m (na calçada)", category: "Lazer" },
      { name: "Padaria, sorveteria e mercado", distance: "280 m (3 min a pé)", category: "Alimentação" },
      { name: "Praça da Guilhermina", distance: "450 m (5 min a pé)", category: "Lazer" },
    ],
    mapQuery: "Praia da Guilhermina, Praia Grande - SP",
    houseRules: {
      checkIn: "A partir das 14h",
      checkOut: "Até às 11h",
      quietHours: "22h às 8h",
      pets: "Não permitidos pelo condomínio",
      smoking: "Proibido fumar dentro da unidade",
      linens: "Levar lençóis, fronhas e toalhas pessoais",
      voltage: "110V (chuveiro 220V)",
      condoNotes: "Proibido entrar molhado de areia no elevador — utilize o lava-pés e ducha do térreo.",
      cancellation: "Troca ou cancelamento sem multa até 15 dias antes da entrada.",
    },
    reviews: [
      {
        author: "Patricia Mendes",
        origin: "São Paulo — SP",
        dateLabel: "Novembro de 2026",
        rating: 5,
        stayType: "Casal com filha pequena",
        comment:
          "Imbatível por ser literalmente de frente para o mar. Quando minha filha cansava da praia, em 2 minutos já estávamos tomando banho.",
      },
      {
        author: "Rafael Borges",
        origin: "Diadema — SP",
        dateLabel: "Outubro de 2026",
        rating: 5,
        stayType: "Casal",
        comment:
          "Limpeza nota 10, portaria super segura e negociação transparente direto no WhatsApp da Jôsy.",
      },
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getRelatedProperties(currentSlug: string, count = 3): Property[] {
  return PROPERTIES.filter((p) => p.slug !== currentSlug).slice(0, count);
}
