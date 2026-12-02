export type PropertyType = "apartamento" | "suite";
export type NeighborhoodName = "Aviação" | "Tupi";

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
  airbnbUrl: string;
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
  areaSqm?: number;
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
  lat: number;
  lng: number;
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
    slug: "apto-tupi-pe-na-areia",
    airbnbUrl: "https://www.airbnb.com.br/rooms/700112783294620806",
    title: "Apto Pé na Areia, Vista Mar (Tupi)",
    shortSubtitle:
      "Literalmente pé na areia na Tupi: vista mar, ar-condicionado e proteção nas janelas para até 5 hóspedes",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Tupi",
    neighborhoodSlug: "tupi",
    badge: { label: "Pé na Areia", variant: "cyan" },
    distanceToBeachMeters: 30,
    distanceLabel: "Pé na areia",
    isBeachfront: true,
    maxGuests: 5,
    bedrooms: 1,
    beds: 4,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "1 vaga gratuita no local + elevador no prédio",
    nightlyRate: 425,
    cleaningFee: 120,
    minNights: 2,
    rating: 4.97,
    reviewCount: 117,
    ratingBreakdown: {
      limpeza: 5.0,
      exatidao: 5.0,
      checkin: 5.0,
      comunicacao: 5.0,
      localizacao: 5.0,
      custoBeneficio: 4.9,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    lat: -24.02306,
    lng: -46.45411,
    summary:
      "Apartamento estiloso e literalmente pé na areia na Praia da Tupi, perfeito para famílias de até 5 pessoas com vista mar, ar-condicionado, rede de proteção e acesso direto à orla.",
    descriptionParagraphs: [
      "Acomodação confortável, ambiente arejado e espaçoso com uma vista incrível da Praia da Tupi. Basta atravessar o calçadão para já pisar na areia, sem perder tempo carregando cadeiras e bolsas por vários quarteirões.",
      "O quarto conta com cama de casal, sofá-cama, TV de 58 polegadas, guarda-roupa e climatização com ar-condicionado. A sala ampla traz dois sofás-cama confortáveis, TV de 65 polegadas, puffs, ventilador de teto e integração com a cozinha equipada e a sacada telada.",
      "Está entre os 10% melhores anúncios do Airbnb na região (nota 4,97 em 117 avaliações), próximo a mercados, padarias, bares e restaurantes da Tupi.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Literalmente pé na areia com vista mar",
        description:
          "Localizado na Avenida Presidente Castelo Branco, de frente para a Praia da Tupi, com sacada telada e brisa constante.",
      },
      {
        icon: "award",
        title: "Preferido dos hóspedes (nota 4,97 · 117 avaliações)",
        description:
          "98% das avaliações com 5 estrelas em limpeza, comunicação, check-in e localização exata.",
      },
      {
        icon: "key",
        title: "Self check-in prático + elevador",
        description:
          "Portaria com funcionários do edifício, elevador, estacionamento gratuito e tela de proteção na sacada e janelas.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto",
        bedsDescription: "1 cama de casal e 1 sofá-cama",
        climate: "Ar-condicionado + ventilador",
        details: "Armário amplo, TV de 58 polegadas e tela de proteção para crianças.",
        bedIcons: ["double", "sofa"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "2 sofás-cama e 2 puffs",
        climate: "Ventilador de teto",
        details: "Sala espaçosa integrada à bancada de refeições, cozinha e sacada com vista mar, com TV de 65 polegadas.",
        bedIcons: ["sofa", "sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Vista",
        items: [
          { label: "Vista para a praia e orla", icon: "waves", available: true },
          { label: "Ar-condicionado", icon: "airVent", available: true },
          { label: "Ventilador de teto", icon: "wind", available: true },
          { label: "Pátio ou sacada privativa", icon: "umbrella", available: true },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha equipada", icon: "utensils", available: true },
          { label: "Refrigerador", icon: "refrigerator", available: true },
          { label: "Fogão e forno", icon: "flame", available: true },
          { label: "Micro-ondas", icon: "microwave", available: true },
          { label: "Itens básicos de cozinha, panelas e louças", icon: "utensils", available: true },
          { label: "Assadeira e café", icon: "coffee", available: true },
        ],
      },
      {
        category: "Praticidade, Família e Lazer",
        items: [
          { label: "Wi-Fi", icon: "wifi", available: true },
          { label: "TV 65\" na sala + TV 58\" no quarto", icon: "tv", available: true },
          { label: "Máquina de lavar e varal para roupas", icon: "shirt", available: true },
          { label: "Proteção de janela e sacada (tela)", icon: "shield", available: true },
          { label: "Água quente e local para guardar roupas", icon: "bath", available: true },
          { label: "Kit de primeiros socorros", icon: "sparkles", available: true },
        ],
      },
      {
        category: "Edifício, Acesso e Não Incluso",
        items: [
          { label: "Estacionamento gratuito no local", icon: "car", available: true },
          { label: "Elevador", icon: "building", available: true },
          { label: "Self check-in com funcionários do edifício", icon: "key", available: true },
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Condomínio não aceita pets." },
          { label: "Enxoval completo (itens básicos)", icon: "bedSingle", available: false, note: "Hóspede leva roupa de cama e toalhas." },
          { label: "Secadora e aquecedor", icon: "zap", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/01.webp",
        alt: "Sala integrada com sofás claros, bancada de madeira e saída para a sacada vista mar",
        roomLabel: "Sala e Bancada",
        caption: "Sala ampla integrada à cozinha americana e sacada frente-mar",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/02.webp",
        alt: "Bancada de granito escuro com jogos americanos e taças na frente da sala",
        roomLabel: "Sala de Jantar",
        caption: "Bancada preparada para refeições com vista para a praia",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/04.webp",
        alt: "Vista direta para o mar e faixa de areia da Praia da Tupi pela sacada telada",
        roomLabel: "Vista Mar",
        caption: "Vista real do mar diretamente da sacada com rede de proteção",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/05.webp",
        alt: "Segundo ângulo da sala de estar com dois sofás-cama e iluminação natural",
        roomLabel: "Sala de Estar",
        caption: "Dois sofás-cama espaçosos e ventilador de teto",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/06.webp",
        alt: "Quarto amplo com cama de casal, cabeceira escura e enxoval florido",
        roomLabel: "Quarto",
        caption: "Quarto confortável com cama de casal, sofá-cama e ar-condicionado",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/07.webp",
        alt: "Cozinha planejada clara com geladeira, fogão e passagem para área de serviço",
        roomLabel: "Cozinha",
        caption: "Cozinha clara completa com fogão, geladeira, micro-ondas e lavanderia",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/08.webp",
        alt: "Banheiro limpo com box em vidro temperado e pia sobreposta",
        roomLabel: "Banheiro",
        caption: "Banheiro completo com box de vidro e chuveiro quente",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/10.webp",
        alt: "Sacada comprida protegida por tela de segurança com vista da orla",
        roomLabel: "Sacada",
        caption: "Sacada telada protegida para crianças",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/12.webp",
        alt: "Fachada do edifício na Avenida Presidente Castelo Branco de frente para a orla",
        roomLabel: "Edifício",
        caption: "Prédio com elevador e garagem de frente para a Praia da Tupi",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/13.webp",
        alt: "Calçadão, coqueiros e faixa de areia da Praia da Tupi em frente ao prédio",
        roomLabel: "Orla da Tupi",
        caption: "Calçadão e acesso à areia literalmente em frente",
      },
      {
        src: "/images/imoveis/apto-tupi-pe-na-areia/14.webp",
        alt: "Poltrona sofá-cama e TV grande instalada na parede do quarto",
        roomLabel: "Apoio do Quarto",
        caption: "Sofá-cama auxiliar e TV de tela grande no quarto",
      },
    ],
    nearbyPlaces: [
      { name: "Faixa de areia da Praia da Tupi", distance: "Em frente (~30 m)", category: "Praia" },
      { name: "Calçadão e Ciclovia da Orla", distance: "30 m (1 min)", category: "Lazer" },
      { name: "Supermercados e Padarias da Tupi", distance: "250 m (3 min a pé)", category: "Comércio" },
      { name: "Bares e Quiosques da Av. Castelo Branco", distance: "100 m (1 min a pé)", category: "Gastronomia" },
    ],
    mapQuery: "-24.02306,-46.45411",
    houseRules: {
      checkIn: "A partir das 18h (self check-in com equipe do prédio)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas",
      linens: "Hóspede leva roupas de cama e banho (itens básicos não inclusos)",
      voltage: "Confirmar voltagem dos aparelhos ao chegar (padrão local 110V/220V)",
      condoNotes: "Portaria 24h com envio prévio dos nomes e placa do carro 48h antes",
      cancellation: "Sinal via PIX na reserva e política transparente combinada no contrato",
    },
    reviews: [
      {
        author: "Adriano",
        origin: "7 anos no Airbnb",
        dateLabel: "Novembro de 2026",
        rating: 5.0,
        stayType: "Ficou algumas noites",
        comment:
          "Apartamento muito aconchegante, idêntico às fotos. Tudo perto, pé na areia. Ar-condicionado traz conforto e fica muito bom na hora de dormir. A anfitriã respondia muito rápido. Com certeza irei voltar mais vezes.",
      },
      {
        author: "Kamila",
        origin: "9 anos no Airbnb",
        dateLabel: "Outubro de 2026",
        rating: 5.0,
        stayType: "Ficou algumas noites",
        comment:
          "Super recomendo essa acomodação, além de ser como anunciado, a anfitriã é muito gentil e passamos dias incríveis por lá.",
      },
      {
        author: "Marcela",
        origin: "8 anos no Airbnb",
        dateLabel: "Novembro de 2026",
        rating: 5.0,
        stayType: "Ficou algumas noites",
        comment:
          "Gostamos muito do espaço aconchegante e confortável da Josy. Tudo bastante prático e a localização é excelente. Desejamos voltar.",
      },
      {
        author: "Valeria",
        origin: "4 anos no Airbnb",
        dateLabel: "Agosto de 2026",
        rating: 5.0,
        stayType: "Ficou uma noite",
        comment:
          "Amei, o lugar é muito aconchegante, portaria eficaz, educados e simpáticos. O apartamento tem tudo que precisamos para uma estadia tranquila e a anfitriã responde rápido às mensagens.",
      },
    ],
  },
  {
    slug: "apto-aviacao-familia",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1495229517338094761",
    title: "Apartamento Aviação para Famílias (2 Quartos)",
    shortSubtitle:
      "Apto espaçoso de 2 quartos e 2 banheiros a 1 quadra da Praia da Aviação, para até 8 pessoas",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Até 8 Hóspedes", variant: "sun" },
    distanceToBeachMeters: 120,
    distanceLabel: "1 quadra da praia",
    isBeachfront: false,
    maxGuests: 8,
    bedrooms: 2,
    beds: 6,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "Estacionamento gratuito no local",
    nightlyRate: 600,
    cleaningFee: 180,
    minNights: 2,
    rating: 5.0,
    reviewCount: 1,
    ratingBreakdown: {
      limpeza: 5.0,
      exatidao: 5.0,
      checkin: 5.0,
      comunicacao: 5.0,
      localizacao: 5.0,
      custoBeneficio: 5.0,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    lat: -24.0182,
    lng: -46.4478,
    summary:
      "Apartamento espaçoso de 2 quartos e 2 banheiros a apenas uma quadra da praia na Aviação, com sacada gourmet, churrasqueira, ar-condicionado, cozinha completa e estacionamento gratuito.",
    descriptionParagraphs: [
      "Apto espaçoso, uma quadra da praia, próximo de tudo, perfeito para família e amigos que querem ficar juntos com conforto sem aperto.",
      "São dois dormitórios bem distribuídos — um com cama de casal e o outro com cama queen — além de colchões extras de apoio nos quartos e na sala para acomodar grupos de até 8 pessoas, contando ainda com dois banheiros.",
      "A cozinha planejada é completa com geladeira duplex, freezer, fogão, forno, micro-ondas, liquidificador, panela elétrica de arroz e bancada equipada, além de máquina de lavar roupas e churrasqueira na sacada.",
    ],
    highlights: [
      {
        icon: "bedDouble",
        title: "2 quartos + 2 banheiros para até 8 hóspedes",
        description:
          "Cama de casal no Quarto 1, cama queen no Quarto 2 e 4 colchões extras para acomodar famílias inteiras.",
      },
      {
        icon: "flame",
        title: "Churrasqueira e cozinha completa equipada",
        description:
          "Sacada com churrasqueira e bancada de apoio, além de geladeira, freezer, forno, liquidificador e panela de arroz elétrica.",
      },
      {
        icon: "car",
        title: "A 1 quadra da Praia da Aviação + garagem",
        description:
          "Estacionamento gratuito no local, ar-condicionado e máquina de lavar para curtir dias seguidos na praia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1",
        bedsDescription: "1 cama de casal e 1 colchão extra",
        climate: "Ar-condicionado",
        details: "Dormitório iluminado com porta de vidro e acesso direto à varanda.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Quarto 2",
        bedsDescription: "1 cama queen e 1 colchão extra",
        climate: "Ambiente ventilado",
        details: "Cama queen ampla, TV na parede e porta-balcão para a sacada.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "2 colchões extras",
        climate: "Sala ampla integrada",
        details: "Área social espaçosa com sofá grande, TV, poltronas e fácil circulação até a cozinha e varanda.",
        bedIcons: ["single", "single"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Lazer",
        items: [
          { label: "Ar-condicionado", icon: "airVent", available: true },
          { label: "Churrasqueira na sacada", icon: "flame", available: true },
          { label: "TV na sala e em um dos quartos", icon: "tv", available: true },
          { label: "Wi-Fi", icon: "wifi", available: true },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha completa planejada", icon: "utensils", available: true },
          { label: "Refrigerador + Freezer", icon: "refrigerator", available: true },
          { label: "Fogão e forno", icon: "flame", available: true },
          { label: "Micro-ondas", icon: "microwave", available: true },
          { label: "Liquidificador e panela elétrica de arroz", icon: "coffee", available: true },
          { label: "Pratos, panelas, talheres e itens básicos", icon: "utensils", available: true },
        ],
      },
      {
        category: "Quarto, Lavanderia e Garagem",
        items: [
          { label: "Máquina de lavar roupas", icon: "shirt", available: true },
          { label: "Ferro de passar e cabides", icon: "shirt", available: true },
          { label: "Local para guardar roupas", icon: "home", available: true },
          { label: "Estacionamento gratuito no local", icon: "car", available: true },
          { label: "Câmeras externas de segurança na propriedade", icon: "shield", available: true },
        ],
      },
      {
        category: "Observações e Não Incluso",
        items: [
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Condomínio não aceita pets." },
          { label: "Enxoval completo (itens básicos)", icon: "bedSingle", available: false, note: "Levar roupas de cama e toalhas." },
          { label: "Secadora e aquecedor", icon: "zap", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/apto-aviacao-familia/01.webp",
        alt: "Sala de estar ampla com painel de TV, sofá claro e acesso à varanda com bancada",
        roomLabel: "Sala de Estar",
        caption: "Sala integrada com TV grande e saída direto para a sacada",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/02.webp",
        alt: "Sofá espaçoso na sala com vista da porta de vidro para a churrasqueira na varanda",
        roomLabel: "Sala e Varanda",
        caption: "Ambiente claro com passagem direta para a área da churrasqueira",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/03.webp",
        alt: "Cantinho de estar decorado com duas poltronas cinza, aparador e espelhos",
        roomLabel: "Espaço de Estar",
        caption: "Espaço acolhedor para relaxar após a praia",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/05.webp",
        alt: "Cozinha planejada moderna com armários amadeirados, fogão e micro-ondas embutido",
        roomLabel: "Cozinha",
        caption: "Cozinha completa com armários planejados e bancada em granito",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/06.webp",
        alt: "Quarto 1 com cama de casal, almofadas claras e porta para a sacada",
        roomLabel: "Quarto 1",
        caption: "Quarto 1 claro e arejado com cama de casal e saída para sacada",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/07.webp",
        alt: "Quarto 2 com cama queen, televisão instalada e acesso à varanda",
        roomLabel: "Quarto 2",
        caption: "Quarto 2 com cama queen, TV e vista aberta pela sacada",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/08.webp",
        alt: "Visão ampla da cozinha integrada ao balcão de refeições e área de serviço",
        roomLabel: "Cozinha e Lavanderia",
        caption: "Circulação prática entre cozinha, bancada e área de serviço",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/09.webp",
        alt: "Mesa de café preparada na cozinha com jogos americanos, xícaras e geladeira inox",
        roomLabel: "Copa / Refeições",
        caption: "Bancada de refeições completa para o café da manhã em família",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/12.webp",
        alt: "Sacada ensolarada com banco de madeira artesanal e rede de proteção",
        roomLabel: "Sacada",
        caption: "Sacada telada ensolarada com banco de madeira e vista da região",
      },
      {
        src: "/images/imoveis/apto-aviacao-familia/14.webp",
        alt: "Mesa alta e banquetas de madeira na sacada com vista para os prédios da Aviação",
        roomLabel: "Sacada Gourmet",
        caption: "Mesa alta na sacada para refeições e fim de tarde",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Aviação", distance: "1 quadra (~120 m)", category: "Praia" },
      { name: "Comércio, padarias e mercados da Aviação", distance: "180 m (2 min a pé)", category: "Comércio" },
      { name: "Calçadão e quiosques da orla", distance: "120 m (2 min a pé)", category: "Lazer" },
      { name: "Acesso à Av. Presidente Kennedy", distance: "350 m (4 min a pé)", category: "Acesso" },
    ],
    mapQuery: "-24.0182,-46.4478",
    houseRules: {
      checkIn: "A partir das 17h",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (horário de silêncio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar no imóvel",
      linens: "Levar roupas de cama, travesseiros pessoais e toalhas",
      voltage: "Consultar indicação de tomadas no imóvel (110V/220V)",
      condoNotes: "Enviar relação de hóspedes adultos e veículo antes da chegada",
      cancellation: "Condições transparentes combinadas direto no contrato de temporada",
    },
    reviews: [
      {
        author: "André",
        origin: "8 anos no Airbnb",
        dateLabel: "Dezembro de 2025",
        rating: 5.0,
        stayType: "Ficou algumas noites",
        comment: "Tudo ótimo, voltaremos mais vezes!",
      },
    ],
  },
  {
    slug: "suite-aviacao-vista-mar",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1597355268065443878",
    title: "Suíte Privativa com Sacada Vista Mar (Aviação)",
    shortSubtitle:
      "Suíte king privativa com ar-condicionado, enxoval incluso e sacada com vista mar para até 3 hóspedes",
    type: "suite",
    typeLabel: "Suíte",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Suíte · Nota 5,0", variant: "cyan" },
    distanceToBeachMeters: 150,
    distanceLabel: "150m da praia",
    isBeachfront: true,
    maxGuests: 3,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "Estacionamento gratuito no local + elevador",
    nightlyRate: 240,
    cleaningFee: 80,
    minNights: 1,
    rating: 5.0,
    reviewCount: 6,
    ratingBreakdown: {
      limpeza: 5.0,
      exatidao: 5.0,
      checkin: 5.0,
      comunicacao: 5.0,
      localizacao: 5.0,
      custoBeneficio: 5.0,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    lat: -24.01803,
    lng: -46.44723,
    summary:
      "Suíte privativa confortável para casal, viajantes solo ou família de até 3 pessoas na Aviação, com cama king, banheiro privativo, enxoval incluso, ar-condicionado e sacada externa com vista para o mar.",
    descriptionParagraphs: [
      "Nossa suíte fica dentro do apartamento residencial onde moramos (eu, meu esposo Paulo e nossos dois cães de porte pequeno, Barto e Berê). O quarto, o banheiro e a sacada com vista para o mar garantem muita privacidade, com passagem pela cozinha compartilhada.",
      "É totalmente equipada para quem busca conforto e ótimo custo-benefício perto da praia: cama king, colchão extra opcional, ar-condicionado, TV, Wi-Fi, cortinas blackout, roupas de cama e banho limpas e cheirosas já inclusas.",
      "Importante para hóspedes alérgicos: por morarmos no apartamento com dois cães pequenos e dóceis, o ambiente pode apresentar latidos ocasionais e presença natural de pelos em áreas comuns.",
    ],
    highlights: [
      {
        icon: "award",
        title: "Nota máxima 5,0 em todas as categorias",
        description:
          "Preferida dos hóspedes no Airbnb, elogiada pelo acolhimento da Jôsy, limpeza impecável e privacidade real.",
      },
      {
        icon: "waves",
        title: "Sacada privativa com vista mar e café da manhã",
        description:
          "Mesa alta na varanda telada para tomar café observando o mar a poucos metros da Praia da Aviação.",
      },
      {
        icon: "sparkles",
        title: "Roupas de cama, banho e ar-condicionado inclusos",
        description:
          "Cama king confortável, banheiro exclusivo dentro do quarto, blackout, TV e garagem gratuita.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Suíte Privativa",
        bedsDescription: "1 cama king e 1 colchão extra",
        climate: "Ar-condicionado + cortina blackout",
        details:
          "Banheiro privativo integrado, TV na parede, guarda-roupa espelhado, enxoval incluso e porta-balcão direta para a sacada.",
        bedIcons: ["double", "single"],
      },
    ],
    amenities: [
      {
        category: "Quarto, Banheiro e Enxoval",
        items: [
          { label: "Suíte com banheiro privativo e água quente", icon: "bath", available: true },
          { label: "Roupas de cama e banho inclusas", icon: "bedDouble", available: true },
          { label: "Cortinas blackout e guarda-roupa", icon: "sparkles", available: true },
          { label: "Ar-condicionado", icon: "airVent", available: true },
          { label: "TV + Wi-Fi + Conexão Ethernet", icon: "wifi", available: true },
          { label: "Máquina de lavar, ferro de passar e cabides", icon: "shirt", available: true },
        ],
      },
      {
        category: "Área Externa e Acesso à Praia",
        items: [
          { label: "Sacada privativa com vista mar", icon: "waves", available: true },
          { label: "Acesso próximo à Praia da Aviação (~150 m)", icon: "umbrella", available: true },
          { label: "Estacionamento gratuito no local", icon: "car", available: true },
          { label: "Elevador", icon: "building", available: true },
          { label: "Permite deixar bagagens", icon: "key", available: true },
        ],
      },
      {
        category: "Cozinha Compartilhada",
        items: [
          { label: "Cozinha compartilhada equipada", icon: "utensils", available: true },
          { label: "Refrigerador e freezer", icon: "refrigerator", available: true },
          { label: "Fogão, forno e micro-ondas", icon: "microwave", available: true },
          { label: "Liquidificador e panela de arroz elétrica", icon: "coffee", available: true },
        ],
      },
      {
        category: "Importante e Não Incluso",
        items: [
          {
            label: "Pets na residência (Barto e Berê)",
            icon: "paw",
            available: false,
            note: "Não aceita pets de hóspedes; moradores têm 2 cães pequenos no apto.",
          },
          { label: "Tranca externa na porta do quarto / secadora", icon: "lock", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/01.webp",
        alt: "Suíte espaçosa com cama king arrumada com almofadas decorativas e enxoval claro",
        roomLabel: "Suíte King",
        caption: "Cama king confortável e enxoval completo já incluso na diária",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/02.webp",
        alt: "Cabeceira estofada com quadros modernos e mesa de apoio ao lado da cama",
        roomLabel: "Detalhes do Quarto",
        caption: "Ambiente tranquilo, cheiroso e preparado para descanso",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/03.webp",
        alt: "Guarda-roupa planejado com espelho e acesso ao banheiro privativo da suíte",
        roomLabel: "Armário e Acesso",
        caption: "Armário planejado com porta exclusiva da suíte",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/05.webp",
        alt: "TV instalada na parede em frente à cama king e porta de vidro para a varanda",
        roomLabel: "TV e Varanda",
        caption: "TV, ar-condicionado e acesso direto à sacada privativa",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/06.webp",
        alt: "Mesa alta com duas banquetas de madeira posta para café na sacada",
        roomLabel: "Sacada Vista Mar",
        caption: "Cantinho ideal na sacada para tomar café curtindo a brisa do mar",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/08.webp",
        alt: "Sacada telada com banco de madeira e vista aberta para o oceano em Praia Grande",
        roomLabel: "Vista para o Mar",
        caption: "Vista direta para o mar a partir da varanda",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/12.webp",
        alt: "Banheiro privativo com espelho redondo moderno, cuba em granito e toalhas inclusas",
        roomLabel: "Banheiro Privativo",
        caption: "Banheiro exclusivo dentro da suíte com toalhas disponíveis",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/11.webp",
        alt: "Cozinha compartilhada ampla e organizada com geladeira e armários planejados",
        roomLabel: "Cozinha Compartilhada",
        caption: "Cozinha completa compartilhada no apartamento",
      },
      {
        src: "/images/imoveis/suite-aviacao-vista-mar/14.webp",
        alt: "Bancada da cozinha com xícaras, garrafa térmica e lugares preparados",
        roomLabel: "Bancada de Apoio",
        caption: "Espaço de refeições organizado junto à cozinha",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Aviação", distance: "150 m (2 min a pé)", category: "Praia" },
      { name: "Padarias, mercados e farmácias da Aviação", distance: "200 m (3 min a pé)", category: "Comércio" },
      { name: "Calçadão e Ciclovia da Orla", distance: "150 m (2 min a pé)", category: "Lazer" },
      { name: "Comércio da Av. Presidente Kennedy", distance: "300 m (4 min a pé)", category: "Conveniência" },
    ],
    mapQuery: "-24.01803,-46.44723",
    houseRules: {
      checkIn: "A partir das 18h (consulte horários pelo WhatsApp)",
      checkOut: "Até às 16h",
      quietHours: "Respeito ao silêncio noturno entre hóspedes e moradores",
      pets: "Não aceita pets de hóspedes (casal reside com 2 cães pequenos)",
      smoking: "Proibido fumar no imóvel",
      linens: "Roupas de cama e banho já inclusas sem taxa adicional",
      voltage: "Consultar tomadas 110V/220V antes de ligar aparelhos",
      condoNotes: "Alguns espaços são compartilhados (acesso via cozinha); suíte e sacada são privativas",
      cancellation: "Flexibilidade e confirmação direta via WhatsApp com a Jôsy",
    },
    reviews: [
      {
        author: "Ana Paula",
        origin: "2 anos no Airbnb",
        dateLabel: "Abril de 2026",
        rating: 5.0,
        stayType: "Ficou uma noite",
        comment:
          "Jôsy foi uma anfitriã muito educada e prestativa, respondia rapidamente às mensagens. A Jôsy foi tão acolhedora que me senti em casa, o quarto é bem privativo, limpo e cheiroso, e a vista da sacada é excepcional.",
      },
      {
        author: "Katia",
        origin: "9 anos no Airbnb",
        dateLabel: "Abril de 2026",
        rating: 5.0,
        stayType: "Ficou uma noite",
        comment:
          "A Josy foi extremamente solícita, apesar da suíte ser no apartamento em que ela mora, houve muita privacidade e nos sentimos em casa. O apto fica a poucos metros da praia, o que ajuda demais a locomoção sem carro.",
      },
      {
        author: "Geovanna",
        origin: "6 anos no Airbnb",
        dateLabel: "Fevereiro de 2026",
        rating: 5.0,
        stayType: "Ficou algumas noites",
        comment:
          "Me hospedar no apartamento da Josy foi o respeito que precisávamos. A anfitriã é extremamente organizada, gentil, prestativa e empática. Tudo estava lindo e organizado.",
      },
      {
        author: "Kaiky",
        origin: "9 meses no Airbnb",
        dateLabel: "Março de 2026",
        rating: 5.0,
        stayType: "Ficou uma noite",
        comment:
          "Foi muito atenciosa, simpática, educada, um amor de pessoa. Espero alugar mais vezes com ela.",
      },
    ],
  },
  {
    slug: "apto-aviacao-aconchegante",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1779761610136574726",
    title: "Apto Aconchegante na Aviação (Até 6 Hóspedes)",
    shortSubtitle:
      "Apartamento inteiro mobiliado perto da praia, padarias e comércio na Aviação com ar-condicionado e garagem",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Custo-Benefício", variant: "sun" },
    distanceToBeachMeters: 180,
    distanceLabel: "180m da praia",
    isBeachfront: true,
    maxGuests: 6,
    bedrooms: 1,
    beds: 5,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "Estacionamento gratuito no local",
    nightlyRate: 375,
    cleaningFee: 150,
    minNights: 2,
    rating: 0,
    reviewCount: 0,
    ratingBreakdown: {
      limpeza: 5.0,
      exatidao: 5.0,
      checkin: 5.0,
      comunicacao: 5.0,
      localizacao: 5.0,
      custoBeneficio: 5.0,
    },
    acceptsPets: false,
    hasAirConditioning: true,
    hasPool: false,
    lat: -24.0193,
    lng: -46.4477,
    summary:
      "Acomodação aconchegante na Praia da Aviação ideal para famílias de até 6 pessoas, próxima à praia, padarias e comércio geral, com ar-condicionado, cozinha completa e vaga gratuita.",
    descriptionParagraphs: [
      "Apartamento pensado para quem quer conforto e praticidade no coração da Aviação, saindo a pé para a praia em poucos minutos e com padarias, mercados e restaurantes logo ao redor.",
      "O quarto oferece 1 cama de casal e 2 colchões extras, enquanto a sala integrada conta com sofá confortável e mais 2 colchões extras — acomodando com tranquilidade famílias e pequenos grupos de até 6 pessoas.",
      "Cozinha planejada completa equipada com geladeira, freezer, fogão, forno, micro-ondas, liquidificador e panela de arroz elétrica, além de cofre, ferro de passar, máquina de lavar e ar-condicionado.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Vista para a praia e perto de todo o comércio",
        description:
          "A cerca de 180 metros da faixa de areia da Aviação, cercado por padarias tradicionais, mercados e quiosques.",
      },
      {
        icon: "airVent",
        title: "Ar-condicionado, cofre e lavanderia completa",
        description:
          "Apartamento inteiro equipado com ar-condicionado, Wi-Fi, TV, máquina de lavar, ferro de passar e cofre.",
      },
      {
        icon: "car",
        title: "Estacionamento gratuito e cozinha completa",
        description:
          "Chegue de carro com vaga gratuita no local e cozinha pronta para todas as refeições em família.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto",
        bedsDescription: "1 cama de casal e 2 colchões extras",
        climate: "Ar-condicionado",
        details: "Dormitório acolhedor com guarda-roupa e acesso para a sacada.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "2 colchões extras + sofá de apoio",
        climate: "Sala integrada arejada",
        details: "Sala decorada com TV grande, poltronas e passagem direta para a varanda.",
        bedIcons: ["single", "single"],
      },
    ],
    amenities: [
      {
        category: "Climatização, Vista e Lazer",
        items: [
          { label: "Vista para a praia", icon: "waves", available: true },
          { label: "Ar-condicionado", icon: "airVent", available: true },
          { label: "Wi-Fi e TV", icon: "wifi", available: true },
          { label: "Sacada com banco e mesa alta", icon: "umbrella", available: true },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha equipada", icon: "utensils", available: true },
          { label: "Refrigerador + Freezer", icon: "refrigerator", available: true },
          { label: "Fogão, forno e micro-ondas", icon: "microwave", available: true },
          { label: "Liquidificador e panela de arroz elétrica", icon: "coffee", available: true },
          { label: "Pratos, talheres e itens básicos de cozinha", icon: "utensils", available: true },
        ],
      },
      {
        category: "Quarto, Segurança e Garagem",
        items: [
          { label: "Máquina de lavar, cabides e ferro de passar", icon: "shirt", available: true },
          { label: "Cofre e local para guardar roupas", icon: "lock", available: true },
          { label: "Água quente no chuveiro", icon: "bath", available: true },
          { label: "Estacionamento gratuito no local", icon: "car", available: true },
        ],
      },
      {
        category: "Não Incluso",
        items: [
          { label: "Permitido animais de estimação", icon: "paw", available: false },
          { label: "Enxoval completo (itens básicos)", icon: "bedSingle", available: false, note: "Levar roupas de cama e banho." },
          { label: "Secadora e aquecedor", icon: "zap", available: false },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/01.webp",
        alt: "Sala de estar iluminada com painel de TV, sofá claro e saída para a sacada",
        roomLabel: "Sala de Estar",
        caption: "Sala acolhedora integrada com TV e varanda ensolarada",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/02.webp",
        alt: "Sofá espaçoso na sala com porta de vidro voltada para a varanda",
        roomLabel: "Estar",
        caption: "Espaço confortável para relaxar em família depois da praia",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/03.webp",
        alt: "Duas poltronas decorativas, espelhos e aparador no ambiente de estar",
        roomLabel: "Sala Decorada",
        caption: "Cantinho de estar e leitura com iluminação aconchegante",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/05.webp",
        alt: "Sacada ensolarada com banco artesanal de madeira e tela de proteção",
        roomLabel: "Sacada",
        caption: "Varanda telada com vista lateral aberta e brisa do mar",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/14.webp",
        alt: "Quarto de casal visto de frente com cabeceira clara, almofadas e iluminação natural",
        roomLabel: "Quarto Principal",
        caption: "Quarto com cama de casal e espaço para 2 colchões extras",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/07.webp",
        alt: "Mesa alta com duas banquetas na varanda mirando a região da Aviação",
        roomLabel: "Bancada na Sacada",
        caption: "Mesa alta ideal para café ou jantar na sacada",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/08.webp",
        alt: "Cozinha planejada moderna equipada com micro-ondas, fogão e geladeira",
        roomLabel: "Cozinha",
        caption: "Cozinha completa pronta para preparar todas as refeições",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/09.webp",
        alt: "Geladeira inox duplex e mesa posta ao lado da cozinha planejada",
        roomLabel: "Copa e Geladeira",
        caption: "Geladeira ampla, freezer e bancada equipada",
      },
      {
        src: "/images/imoveis/apto-aviacao-aconchegante/13.webp",
        alt: "Visão geral da cozinha completa integrada à área de serviço",
        roomLabel: "Área de Serviço",
        caption: "Cozinha com excelente iluminação natural e máquina de lavar",
      },
    ],
    nearbyPlaces: [
      { name: "Praia da Aviação", distance: "180 m (3 min a pé)", category: "Praia" },
      { name: "Padarias e Confeitarias da Aviação", distance: "150 m (2 min a pé)", category: "Padaria" },
      { name: "Supermercados e Farmácias", distance: "250 m (3 min a pé)", category: "Mercado" },
      { name: "Quiosques e Calçadão da Orla", distance: "180 m (3 min a pé)", category: "Lazer" },
    ],
    mapQuery: "-24.0193,-46.4477",
    houseRules: {
      checkIn: "A partir das 18h",
      checkOut: "Até às 16h",
      quietHours: "22h às 8h (norma condominial)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Consultar regras antes da chegada; evite fumar em áreas fechadas",
      linens: "Levar roupas de cama, fronhas e toalhas pessoais",
      voltage: "Consultar indicação de tomadas no imóvel (110V/220V)",
      condoNotes: "Envio prévio dos nomes dos adultos e placa do veículo para a portaria",
      cancellation: "Sinal via PIX na reserva e política transparente no contrato",
    },
    reviews: [],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getRelatedProperties(currentSlug: string, limit = 3): Property[] {
  return PROPERTIES.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
