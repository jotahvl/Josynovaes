export type PropertyType = "apartamento" | "kitnet" | "casa";
export type NeighborhoodName = "Aviação" | "Tupi" | "Guilhermina" | "Caiçara";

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
  airbnbUrl?: string;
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
  parkingSpaces?: number;
  parkingNote: string;
  areaSqm?: number;
  nightlyRate: number;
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
    title: "Apartamento Pé na Areia na Tupi",
    shortSubtitle:
      "Apartamento pé na areia com vista mar, ar-condicionado e rede de proteção para até 5 hóspedes.",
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
    beds: 5,
    bathrooms: 1,
    parkingSpaces: 1,
    parkingNote: "1 vaga gratuita no local + elevador no prédio",
    areaSqm: 58,
    nightlyRate: 500,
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
          { label: "Liquidificador e panela elétrica / Airfryer", icon: "coffee", available: true },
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
          { label: "Portaria 24h com funcionários", icon: "key", available: true },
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
      { name: "Supermercados e Padarias da Tupi", distance: "200 m (5 min a pé)", category: "Comércio" },
      { name: "Bares e Quiosques da Av. Castelo Branco", distance: "100 m (2 min a pé)", category: "Gastronomia" },
    ],
    mapQuery: "-24.02306,-46.45411",
    houseRules: {
      checkIn: "A partir das 18h (portaria 24h com autorização prévia)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas do imóvel e condomínio",
      linens: "Hóspede leva roupas de cama e banho (itens básicos não inclusos)",
      voltage: "Confirmar voltagem dos aparelhos ao chegar (padrão local 110V/220V)",
      condoNotes: "Portaria 24h com envio prévio dos nomes completos, RG de todos os hóspedes e placa do carro 48h antes",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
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
    title: "Apartamento 2 Quartos na Aviação",
    shortSubtitle:
      "Apartamento amplo com 2 quartos, 2 banheiros, sacada com churrasqueira e ar-condicionado para até 8 hóspedes.",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Aviação",
    neighborhoodSlug: "aviacao",
    badge: { label: "Até 8 Hóspedes", variant: "sun" },
    distanceToBeachMeters: 200,
    distanceLabel: "2 quadras da praia",
    isBeachfront: false,
    maxGuests: 8,
    bedrooms: 2,
    beds: 6,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga gratuita no local + elevador no prédio",
    areaSqm: 100,
    nightlyRate: 800,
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
      "Apartamento espaçoso de 100 m² com 2 quartos e 2 banheiros a apenas duas quadras da praia na Aviação, com sacada gourmet, churrasqueira, ar-condicionado, cozinha completa e estacionamento gratuito.",
    descriptionParagraphs: [
      "Apartamento espaçoso de 100 m², a duas quadras da praia (200 m) e perto de tudo, perfeito para famílias e amigos que querem ficar juntos com conforto.",
      "São dois dormitórios bem distribuídos (um com cama de casal e o outro com cama queen), além de colchões extras de apoio nos quartos e na sala para acomodar grupos de até 8 pessoas, contando ainda com dois banheiros.",
      "A cozinha planejada é completa com geladeira duplex, freezer, fogão, forno, micro-ondas, liquidificador, air fryer, panela elétrica de arroz e bancada equipada, além de máquina de lavar roupas e churrasqueira na sacada.",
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
          "Sacada com churrasqueira e bancada de apoio, além de geladeira, freezer, forno, liquidificador, air fryer e panela de arroz elétrica.",
      },
      {
        icon: "car",
        title: "A 2 quadras da Praia da Aviação + garagem",
        description:
          "100 m², estacionamento gratuito no local, elevador, ar-condicionado e máquina de lavar para curtir dias seguidos na praia.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1",
        bedsDescription: "1 cama de casal e 1 colchão extra",
        climate: "Ventilador de teto",
        details: "Dormitório iluminado com porta de vidro e acesso direto à varanda.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Quarto 2",
        bedsDescription: "1 cama queen e 1 colchão extra",
        climate: "Ar-condicionado + ventilador de teto",
        details: "Cama queen ampla, TV na parede e porta-balcão para a sacada.",
        bedIcons: ["double", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "2 colchões extras",
        climate: "Ar-condicionado + ventilador de teto",
        details: "Área social espaçosa com sofá grande, TV, poltronas e fácil circulação até a cozinha e varanda.",
        bedIcons: ["single", "single"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Lazer",
        items: [
          { label: "Vista aberta da região e praia", icon: "waves", available: true },
          { label: "Ar-condicionado", icon: "airVent", available: true },
          { label: "Ventiladores de teto", icon: "wind", available: true },
          { label: "Churrasqueira na sacada", icon: "flame", available: true },
          { label: "Rede de proteção na sacada", icon: "shield", available: true },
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
          { label: "Liquidificador, air fryer e panela elétrica", icon: "coffee", available: true },
          { label: "Pratos, panelas, talheres e itens básicos", icon: "utensils", available: true },
        ],
      },
      {
        category: "Quarto, Lavanderia e Garagem",
        items: [
          { label: "Máquina de lavar roupas e varal", icon: "shirt", available: true },
          { label: "Ferro de passar e cabides", icon: "shirt", available: true },
          { label: "Kit de primeiros socorros", icon: "sparkles", available: true },
          { label: "Elevador e portaria 24h", icon: "building", available: true },
          { label: "Estacionamento gratuito no local", icon: "car", available: true },
          { label: "Câmeras externas de segurança na propriedade", icon: "shield", available: true },
        ],
      },
      {
        category: "Observações e Não Incluso",
        items: [
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Condomínio não aceita pets." },
          { label: "Enxoval completo (itens básicos)", icon: "bedSingle", available: false, note: "Levar roupas de cama e toalhas." },
          { label: "Cadeiras de praia e guarda-sol", icon: "umbrella", available: false },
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
      { name: "Praia da Aviação", distance: "2 quadras (200 m)", category: "Praia" },
      { name: "Comércio, padarias e mercados da Aviação", distance: "180 m (5 min a pé)", category: "Comércio" },
      { name: "Calçadão e quiosques da orla", distance: "200 m (5 min a pé)", category: "Lazer" },
      { name: "Acesso à Av. Presidente Kennedy", distance: "350 m (7 min a pé)", category: "Acesso" },
    ],
    mapQuery: "-24.0182,-46.4478",
    houseRules: {
      checkIn: "A partir das 18h (portaria 24h com autorização prévia)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (horário de silêncio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas do imóvel e condomínio",
      linens: "Hóspede leva roupas de cama e banho (itens básicos não inclusos)",
      voltage: "Consultar indicação de tomadas no imóvel (110V/220V)",
      condoNotes: "Portaria 24h com envio prévio dos nomes completos, RG de todos os hóspedes e placa do carro 48h antes",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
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
    slug: "apto-guilhermina",
    title: "Apartamento 2 Quartos na Guilhermina",
    shortSubtitle:
      "Apartamento de 80 m² na Guilhermina com 2 quartos (1 suíte), sacadas com vista mar, ar-condicionado na sala e suíte e 2 vagas para até 8 hóspedes.",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Guilhermina",
    neighborhoodSlug: "guilhermina",
    badge: { label: "Até 8 Hóspedes", variant: "sun" },
    distanceToBeachMeters: 100,
    distanceLabel: "Menos de 1 quadra (100 m)",
    isBeachfront: false,
    maxGuests: 8,
    bedrooms: 2,
    beds: 5,
    bathrooms: 2,
    parkingSpaces: 2,
    parkingNote: "Garagem gratuita com vaga para 2 carros",
    areaSqm: 80,
    nightlyRate: 800,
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
    lat: -24.01018,
    lng: -46.4193,
    summary:
      "Apartamento amplo de 80 m² na Vila Guilhermina a menos de uma quadra da praia (100 m), com 2 quartos (sendo 1 suíte), 2 banheiros, 2 sacadas com vista para o mar, ar-condicionado na sala e na suíte e garagem para 2 carros.",
    descriptionParagraphs: [
      "Localizado no Residencial Karoline, na Rua Copacabana em Vila Guilhermina, a menos de uma quadra da faixa de areia (100 m), com calçadão, ciclovia e quiosques logo ao final da rua.",
      "São 80 m² bem distribuídos para acomodar até 8 hóspedes com conforto: suíte com cama de casal, sofá-cama, guarda-roupa amplo e sacada vista mar; segundo quarto com beliche (casal + solteiro) e cama de solteiro auxiliar; além de sala espaçosa com TV de 50 polegadas e saída para a segunda sacada.",
      "A sala e a suíte contam com ar-condicionado split, há ventiladores na sala e nos dois dormitórios, cozinha ampla equipada com geladeira duplex inox, fogão, forno elétrico, micro-ondas, liquidificador e air fryer, área de serviço com varal e 2 vagas na garagem (prédio sem elevador).",
    ],
    highlights: [
      {
        icon: "bedDouble",
        title: "2 quartos (1 suíte) + 2 banheiros para até 8 hóspedes",
        description:
          "Suíte com cama de casal e sofá-cama, segundo quarto com beliche casal/solteiro e cama auxiliar, além de banheiro social completo.",
      },
      {
        icon: "airVent",
        title: "2 sacadas com vista mar e ar-condicionado na sala e suíte",
        description:
          "Ar-condicionado na sala e na suíte, ventiladores nos 3 ambientes, sacada na sala e sacada bistrô com vista mar na suíte.",
      },
      {
        icon: "car",
        title: "Amplo espaço de 80 m² + garagem para 2 carros",
        description:
          "A menos de 1 quadra da Praia da Guilhermina (100 m), com 2 vagas gratuitas no prédio e câmeras de segurança.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Suíte)",
        bedsDescription: "1 cama de casal e 1 sofá-cama",
        climate: "Ar-condicionado + ventilador",
        details: "Suíte com banheiro privativo, guarda-roupa amplo de madeira e sacada com mesa bistrô e vista para o mar.",
        bedIcons: ["double", "sofa"],
      },
      {
        room: "Quarto 2",
        bedsDescription: "1 beliche (casal + solteiro) e 1 cama de solteiro",
        climate: "Ventilador",
        details: "Quarto iluminado com beliche casal/solteiro, cama de solteiro auxiliar e arara de madeira.",
        bedIcons: ["bunk", "single"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "Sofá amplo e puff de apoio",
        climate: "Ar-condicionado + ventilador de teto",
        details: "Sala espaçosa com TV de 50 polegadas, poltrona e saída direta para a sacada.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Vista",
        items: [
          { label: "Vista para o mar da sacada da suíte", icon: "waves", available: true },
          { label: "Ar-condicionado na sala e na suíte", icon: "airVent", available: true },
          { label: "Ventiladores na sala e nos 2 quartos", icon: "wind", available: true },
          { label: "2 sacadas privativas (sala e suíte)", icon: "umbrella", available: true },
          { label: "Tela de proteção", icon: "shield", available: false, note: "Sacadas não possuem tela de proteção." },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha equipada com mesa e bancada", icon: "utensils", available: true },
          { label: "Geladeira duplex inox", icon: "refrigerator", available: true },
          { label: "Fogão com depurador e forno elétrico", icon: "flame", available: true },
          { label: "Micro-ondas", icon: "microwave", available: true },
          { label: "Liquidificador e panela elétrica / Airfryer", icon: "coffee", available: true },
          { label: "Cafeteira", icon: "coffee", available: false },
        ],
      },
      {
        category: "Lazer e Praticidade",
        items: [
          { label: "Wi-Fi", icon: "wifi", available: true },
          { label: "TV 50\" na sala", icon: "tv", available: true },
          { label: "Lavanderia com tanque e varal", icon: "home", available: true },
          { label: "Chuveiro / Água quente", icon: "bath", available: true },
          { label: "Máquina de lavar e secadora", icon: "shirt", available: false, note: "Possui lavanderia, sem máquina de lavar." },
          { label: "Ferro de passar e cabides", icon: "shirt", available: false },
          { label: "TV nos quartos", icon: "tv", available: false, note: "TV disponível apenas na sala." },
        ],
      },
      {
        category: "Prédio, Segurança e Não Incluso",
        items: [
          { label: "Garagem gratuita com vaga para 2 carros", icon: "car", available: true },
          { label: "Câmeras internas e externas no prédio", icon: "shield", available: true },
          { label: "Elevador no prédio", icon: "building", available: false, note: "Prédio sem elevador." },
          { label: "Churrasqueira e piscina", icon: "flame", available: false },
          { label: "Portaria 24h / porteiro eletrônico", icon: "key", available: false, note: "Entrega direta das chaves." },
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Condomínio não aceita pets." },
          { label: "Enxoval completo (roupa de cama e toalhas)", icon: "bedSingle", available: false, note: "Hóspede leva roupas de cama e banho." },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/apto-guilhermina/01.webp",
        alt: "Sala de estar ampla com sofá listrado, puff azul, poltrona, TV na parede e ar-condicionado",
        roomLabel: "Sala de Estar",
        caption: "Sala espaçosa e climatizada com TV de 50 polegadas e acesso direto à sacada",
      },
      {
        src: "/images/imoveis/apto-guilhermina/02.webp",
        alt: "Sala integrada com vista para a cozinha americana, mesa e porta-balcão da sacada",
        roomLabel: "Sala e Cozinha",
        caption: "Integração prática entre a sala de estar, cozinha e sacada",
      },
      {
        src: "/images/imoveis/apto-guilhermina/03.webp",
        alt: "Suíte com cama de casal, ar-condicionado split, ventilador de teto e saída para a sacada vista mar",
        roomLabel: "Suíte",
        caption: "Suíte principal com cama de casal, ar-condicionado e acesso à sacada",
      },
      {
        src: "/images/imoveis/apto-guilhermina/04.webp",
        alt: "Suíte com guarda-roupa amplo de madeira até o teto e cama de casal",
        roomLabel: "Guarda-roupa da Suíte",
        caption: "Armário amplo planejado em madeira na suíte",
      },
      {
        src: "/images/imoveis/apto-guilhermina/05.webp",
        alt: "Visão interna da suíte com sofá-cama verde, porta do banheiro privativo e sacada",
        roomLabel: "Suíte e Banheiro",
        caption: "Sofá-cama auxiliar e acesso ao banheiro privativo da suíte",
      },
      {
        src: "/images/imoveis/apto-guilhermina/06.webp",
        alt: "Vista pela sacada em direção à orla e mar da Praia da Guilhermina",
        roomLabel: "Vista para o Mar",
        caption: "Vista real pela sacada a menos de 1 quadra da Praia da Guilhermina",
      },
      {
        src: "/images/imoveis/apto-guilhermina/07.webp",
        alt: "Sacada da suíte com mesa bistrô de vidro, banquetas brancas e vista da rua até a praia",
        roomLabel: "Sacada da Suíte",
        caption: "Conjunto bistrô na sacada da suíte com vista em direção ao mar",
      },
      {
        src: "/images/imoveis/apto-guilhermina/08.webp",
        alt: "Mesa alta de vidro e duas banquetas brancas na sacada arborizada",
        roomLabel: "Sacada",
        caption: "Cantinho na sacada para café da manhã e fim de tarde",
      },
      {
        src: "/images/imoveis/apto-guilhermina/09.webp",
        alt: "Quarto 2 com beliche de casal embaixo e solteiro em cima, cama auxiliar e arara de madeira",
        roomLabel: "Quarto 2",
        caption: "Quarto 2 com beliche (casal + solteiro), cama auxiliar e ventilador de teto",
      },
      {
        src: "/images/imoveis/apto-guilhermina/10.webp",
        alt: "Cama de solteiro auxiliar e ar-condicionado LG instalado na parede do Quarto 2",
        roomLabel: "Climatização Quarto 2",
        caption: "Quarto 2 equipado com ar-condicionado split e cama auxiliar",
      },
      {
        src: "/images/imoveis/apto-guilhermina/11.webp",
        alt: "Cozinha ampla clara com fogão, depurador, micro-ondas, mesa de jantar e acesso à lavanderia",
        roomLabel: "Cozinha",
        caption: "Cozinha equipada com fogão, depurador, micro-ondas e mesa para refeições",
      },
      {
        src: "/images/imoveis/apto-guilhermina/12.webp",
        alt: "Geladeira duplex inox, forno elétrico embutido e mesa com cadeiras na cozinha",
        roomLabel: "Copa e Eletros",
        caption: "Geladeira duplex inox, forno elétrico e mesa de refeições",
      },
      {
        src: "/images/imoveis/apto-guilhermina/13.webp",
        alt: "Banheiro completo com pia em granito escuro, armário espelhado e box de vidro",
        roomLabel: "Banheiro",
        caption: "Banheiro completo com box em vidro temperado",
      },
      {
        src: "/images/imoveis/apto-guilhermina/14.webp",
        alt: "Área de serviço arejada com tanque, armário superior e bancada",
        roomLabel: "Lavanderia",
        caption: "Área de serviço independente ao lado da cozinha",
      },
      {
        src: "/images/imoveis/apto-guilhermina/15.webp",
        alt: "Fachada do Residencial Karoline na Vila Guilhermina com portão de garagem",
        roomLabel: "Edifício",
        caption: "Residencial Karoline na Rua Copacabana, 107, Vila Guilhermina",
      },
    ],
    nearbyPlaces: [
      { name: "Faixa de areia da Praia da Guilhermina", distance: "150 m (3 min a pé)", category: "Praia" },
      { name: "Calçadão, Ciclovia e Quiosques da Orla", distance: "150 m (3 min a pé)", category: "Lazer" },
      { name: "Comércio e padarias da Guilhermina", distance: "250 m (3 min a pé)", category: "Comércio" },
      { name: "Acesso à Av. Presidente Kennedy", distance: "400 m (5 min a pé)", category: "Acesso" },
    ],
    mapQuery: "-24.01018,-46.4193",
    houseRules: {
      checkIn: "A partir das 18h (entrega direta das chaves)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas do imóvel e condomínio",
      linens: "Não fornece roupa de cama e toalhas (hóspede leva enxoval)",
      voltage: "110V",
      condoNotes: "Não possui portaria nem porteiro eletrônico; o hóspede recebe as chaves diretamente",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
    },
    reviews: [],
  },
  {
    slug: "kitnet-guilhermina",
    title: "Kitão Frente Mar na Guilhermina",
    shortSubtitle:
      "Kitão frente mar na Guilhermina com vista direta da praia, 1 dormitório separado (cama de casal + beliche), sala com sofá-cama, tela de proteção e cozinha equipada com Airfryer.",
    type: "kitnet",
    typeLabel: "Kitnet / Studio",
    neighborhood: "Guilhermina",
    neighborhoodSlug: "guilhermina",
    badge: { label: "Pé na Areia", variant: "cyan" },
    distanceToBeachMeters: 30,
    distanceLabel: "Pé na areia",
    isBeachfront: true,
    maxGuests: 8,
    bedrooms: 1,
    beds: 5,
    bathrooms: 1,
    parkingNote: "Não possui vaga de garagem",
    areaSqm: 38,
    nightlyRate: 450,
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
    hasAirConditioning: false,
    hasPool: false,
    lat: -24.0135,
    lng: -46.4252,
    summary:
      "Kitão aconchegante no 12º andar frente mar na Vila Guilhermina com vista direta para a praia e o mar pelo janelão telado, dormitório separado por porta, sala espaçosa e cozinha completa com Airfryer e purificador de água.",
    descriptionParagraphs: [
      "Localizado no 12º andar de frente para a Praia da Guilhermina (Av. Presidente Castelo Branco, 3220), em prédio com elevador e portaria 24h, este kitão oferece vista livre para a faixa de areia e o mar diretamente da sala.",
      "Diferente de studios abertos comuns, o dormitório é separado por porta e acomoda com conforto uma cama de casal e um beliche de madeira, com ventilador de teto. Na sala integrada ficam um sofá-cama, sofá de apoio, TV na parede, ventilador de teto, ventilador portátil e bancada de refeições com banquetas.",
      "A cozinha conta com armários planejados, geladeira, fogão inox 4 bocas com forno, micro-ondas, liquidificador, cafeteira elétrica, Airfryer Oster, purificador de água na parede, além de área de serviço com tanque e varal retrátil e banheiro moderno com box de vidro.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Frente mar com vista direta da praia e tela de proteção",
        description:
          "Janelão amplo na sala com tela de proteção instalada e vista frontal para o mar da Praia da Guilhermina.",
      },
      {
        icon: "bedDouble",
        title: "Dormitório separado + sala com sofá-cama",
        description:
          "Quarto fechado por porta com cama de casal e beliche, somado a sofá-cama na sala para acomodar famílias e grupos.",
      },
      {
        icon: "utensils",
        title: "Cozinha equipada com Airfryer e purificador de água",
        description:
          "Armários planejados, bancada com 2 banquetas, geladeira, fogão inox 4 bocas, micro-ondas, Airfryer Oster e área de serviço.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Dormitório",
        bedsDescription: "1 cama de casal e 1 beliche (2 de solteiro)",
        climate: "Ventilador de teto",
        details: "Quarto reservado e separado por porta, com cama box de casal, cabeceira estofada e beliche de madeira.",
        bedIcons: ["double", "bunk"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "1 sofá-cama e 1 sofá de apoio",
        climate: "Ventilador de teto + portátil",
        details: "Janelão frente mar com tela de proteção, TV na parede, cortina e bancada de refeições com 2 banquetas.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Vista",
        items: [
          { label: "Vista frontal para a praia e o mar", icon: "waves", available: true },
          { label: "Janelão com tela de proteção para crianças", icon: "shield", available: true },
          { label: "Ventiladores de teto e portátil", icon: "wind", available: true },
          { label: "Ar-condicionado", icon: "airVent", available: false },
          { label: "Sacada aberta privativa", icon: "umbrella", available: false, note: "Possui janelão frente mar com tela." },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha planejada com bancada e 2 banquetas", icon: "utensils", available: true },
          { label: "Geladeira", icon: "refrigerator", available: true },
          { label: "Fogão inox 4 bocas com forno", icon: "flame", available: true },
          { label: "Micro-ondas e Airfryer Oster", icon: "microwave", available: true },
          { label: "Liquidificador, cafeteira elétrica e purificador", icon: "coffee", available: true },
        ],
      },
      {
        category: "Lazer e Praticidade",
        items: [
          { label: "Wi-Fi", icon: "wifi", available: true },
          { label: "TV instalada na parede da sala", icon: "tv", available: true },
          { label: "Área de serviço com tanque e varal retrátil", icon: "shirt", available: true },
          { label: "Banheiro moderno com box de vidro temperado", icon: "bath", available: true },
          { label: "Máquina de lavar, secadora e ferro", icon: "shirt", available: false },
          { label: "TV nos quartos", icon: "tv", available: false, note: "TV disponível na sala." },
        ],
      },
      {
        category: "Prédio, Voltagem e Regras",
        items: [
          { label: "Elevador e portaria 24h", icon: "building", available: true },
          { label: "Tomadas sinalizadas 110V (sala) e 220V (cozinha)", icon: "zap", available: true },
          { label: "Vaga de garagem", icon: "car", available: false, note: "Imóvel não possui vaga de garagem." },
          { label: "Churrasqueira e piscina", icon: "flame", available: false },
          { label: "Enxoval completo (roupa de cama e toalhas)", icon: "bedSingle", available: false, note: "Hóspede leva roupas de cama e banho." },
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Condomínio não aceita pets." },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/kitnet-guilhermina/01.webp",
        alt: "Sala integrada com cozinha americana, bancada de refeições, ventilador de teto e janelão frente mar",
        roomLabel: "Sala e Cozinha",
        caption: "Espaço amplo e integrado com vista livre para a orla da Guilhermina",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/02.webp",
        alt: "Vista frontal para as ondas do mar e faixa de areia da Praia da Guilhermina pela janela telada",
        roomLabel: "Vista Mar",
        caption: "Vista direta para o mar e faixa de areia pela janela com tela de proteção",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/03.webp",
        alt: "Cozinha equipada com armários, geladeira, fogão inox, micro-ondas, Airfryer e purificador de água",
        roomLabel: "Cozinha Equipada",
        caption: "Cozinha completa com Airfryer Oster, purificador de água e bancada",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/04.webp",
        alt: "Televisão instalada na parede da sala ao lado da cozinha integrada",
        roomLabel: "Sala de Estar",
        caption: "Sala com TV de tela grande integrada à cozinha",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/05.webp",
        alt: "Sofá-cama em frente ao janelão com tela, bancada com banquetas e área de serviço com varal retrátil",
        roomLabel: "Sala e Lavanderia",
        caption: "Sofá-cama perto da janela frente mar e lavanderia prática ao lado",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/06.webp",
        alt: "Sofá-cama preto com almofadas sob o janelão amplo com tela de segurança",
        roomLabel: "Sofá-cama e Janelão",
        caption: "Janelão claro com tela de proteção para crianças e cortina",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/07.webp",
        alt: "Dormitório separado com cama de casal laranja, cabeceira cinza e beliche de madeira",
        roomLabel: "Dormitório",
        caption: "Dormitório separado com cama de casal e beliche de madeira",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/08.webp",
        alt: "Quarto completo com cama de casal, beliche, ventilador de teto e ventilador portátil",
        roomLabel: "Acomodações",
        caption: "Quarto arejado equipado com ventilador de teto e ventilador portátil",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/09.webp",
        alt: "Visão do dormitório separado por porta abrindo para a sala clara frente mar",
        roomLabel: "Dormitório e Sala",
        caption: "Dormitório separado por porta garantindo privacidade em relação à sala",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/10.webp",
        alt: "Detalhe do beliche de madeira maciça para duas pessoas no dormitório",
        roomLabel: "Beliche",
        caption: "Beliche de madeira reforçado no dormitório principal",
      },
      {
        src: "/images/imoveis/kitnet-guilhermina/11.webp",
        alt: "Banheiro moderno claro com pia sobreposta e box em vidro temperado",
        roomLabel: "Banheiro",
        caption: "Banheiro completo com box em vidro e pia sobreposta",
      },
    ],
    nearbyPlaces: [
      { name: "Faixa de areia da Praia da Guilhermina", distance: "Em frente (~30 m)", category: "Praia" },
      { name: "Calçadão e Ciclovia da Orla", distance: "Em frente", category: "Lazer" },
      { name: "Comércio e padarias da Guilhermina", distance: "250 m (3 min a pé)", category: "Comércio" },
      { name: "Acesso à Av. Presidente Kennedy", distance: "400 m (5 min a pé)", category: "Acesso" },
    ],
    mapQuery: "-24.0135,-46.4252",
    houseRules: {
      checkIn: "A partir das 18h (portaria 24h com autorização prévia)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas",
      linens: "Não fornece roupa de cama e toalhas (hóspede leva enxoval)",
      voltage: "110V na sala e 220V sinalizado na cozinha",
      condoNotes: "Portaria 24h com envio prévio dos nomes e RG de todos os hóspedes 48h antes",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
    },
    reviews: [],
  },
  {
    slug: "casa-caicara",
    title: "Casa Sobrado 2 Quartos no Caiçara",
    shortSubtitle:
      "Casa sobrado moderna de 80 m² a 350 m da praia no Caiçara com 2 quartos, 1 banheiro + lavabo, cozinha planejada, Wi-Fi, churrasqueira e 1 vaga.",
    type: "casa",
    typeLabel: "Casa",
    neighborhood: "Caiçara",
    neighborhoodSlug: "caicara",
    badge: { label: "Sobrado · 2 Quartos", variant: "sun" },
    distanceToBeachMeters: 350,
    distanceLabel: "350 m da praia",
    isBeachfront: false,
    maxGuests: 7,
    bedrooms: 2,
    beds: 5,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga de garagem gratuita no local",
    areaSqm: 80,
    nightlyRate: 500,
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
    hasAirConditioning: false,
    hasPool: false,
    lat: -24.04265,
    lng: -46.51698,
    summary:
      "Casa sobrado moderna de 80 m² na Vila Caiçara a 350 m da praia, ideal para até 7 hóspedes, com 2 quartos no andar superior, lavabo no térreo, cozinha planejada, churrasqueira e ducha pós-praia no quintal e 1 vaga de garagem.",
    descriptionParagraphs: [
      "Localizada na Rua Santa Bárbara, 392, a 350 m da Praia da Vila Caiçara, a casa oferece sala ampla em piso porcelanato com sofá retrátil, TV em painel ripado amadeirado, roteador Wi-Fi, ventilador de coluna, mesa de jantar para 4 pessoas e lavabo sob a escada.",
      "A cozinha planejada é equipada com cooktop 4 bocas, geladeira duplex branca Electrolux, micro-ondas Philco, liquidificador, cafeteira e armários modernos, com acesso ao quintal externo com ducha pós-praia, varal e churrasqueira.",
      "No andar superior ficam o banheiro completo com box em vidro temperado e dois dormitórios iluminados com tela de proteção nas janelas, ventiladores de teto e espelho grande (Quarto 1 com cama de casal e treliche; Quarto 2 com cama de casal).",
    ],
    highlights: [
      {
        icon: "home",
        title: "Sobrado moderno de 80 m² para até 7 hóspedes",
        description:
          "2 quartos no andar superior com janelas teladas e ventiladores de teto (Quarto 1 com cama de casal e treliche; Quarto 2 com cama de casal).",
      },
      {
        icon: "flame",
        title: "Churrasqueira, ducha pós-praia e 1 vaga de garagem",
        description:
          "A 350 m da praia no Caiçara, com quintal externo, churrasqueira, câmeras externas de segurança e vaga gratuita no local.",
      },
      {
        icon: "utensils",
        title: "Cozinha planejada equipada com cooktop e geladeira duplex",
        description:
          "Bancada em granito escuro com cooktop 4 bocas, geladeira Electrolux, micro-ondas Philco, liquidificador e cafeteira.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1 (Superior)",
        bedsDescription: "1 cama de casal e 1 treliche (3 de solteiro)",
        climate: "Ventilador de teto + coluna",
        details: "Andar superior, janela com tela de proteção, cabeceira estofada e espelho grande.",
        bedIcons: ["double", "bunk"],
      },
      {
        room: "Quarto 2 (Superior)",
        bedsDescription: "1 cama de casal",
        climate: "Ventilador de teto",
        details: "Andar superior, janela com tela de proteção, cortina, cabeceira estofada e espelho grande.",
        bedIcons: ["double"],
      },
      {
        room: "Sala de Estar (Térreo)",
        bedsDescription: "Sofá retrátil amplo",
        climate: "Ventilador de coluna",
        details: "TV no painel ripado, Wi-Fi, mesa de jantar e acesso direto ao quintal e lavabo.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Estrutura",
        items: [
          { label: "Tela de proteção nas janelas dos 2 quartos", icon: "shield", available: true },
          { label: "Ventiladores de teto nos quartos + coluna na sala", icon: "wind", available: true },
          { label: "Churrasqueira e ducha pós-praia no quintal", icon: "flame", available: true },
          { label: "Ar-condicionado e piscina", icon: "airVent", available: false },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha planejada com armários e bancada", icon: "utensils", available: true },
          { label: "Cooktop 4 bocas", icon: "flame", available: true },
          { label: "Geladeira duplex branca Electrolux", icon: "refrigerator", available: true },
          { label: "Micro-ondas Philco e mesa de jantar", icon: "microwave", available: true },
          { label: "Liquidificador e cafeteira", icon: "coffee", available: true },
          { label: "Airfryer / panela elétrica", icon: "coffee", available: false },
        ],
      },
      {
        category: "Lazer e Praticidade",
        items: [
          { label: "Wi-Fi instalado", icon: "wifi", available: true },
          { label: "TV no painel ripado da sala", icon: "tv", available: true },
          { label: "1 banheiro completo + 1 lavabo no térreo", icon: "bath", available: true },
          { label: "Varal no quintal externo", icon: "shirt", available: true },
          { label: "Máquina de lavar e secadora", icon: "shirt", available: false },
          { label: "TV nos quartos", icon: "tv", available: false, note: "TV disponível na sala." },
        ],
      },
      {
        category: "Garagem, Segurança e Regras",
        items: [
          { label: "Garagem gratuita (1 vaga)", icon: "car", available: true },
          { label: "Câmeras externas de segurança", icon: "shield", available: true },
          { label: "Enxoval completo (roupa de cama e toalhas)", icon: "bedSingle", available: false, note: "Hóspede leva roupas de cama e banho." },
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Não são permitidos animais de estimação." },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/casa-caicara/01.webp",
        alt: "Sala ampla em porcelanato com mesa de jantar, escada de madeira com guarda-corpo de vidro, sofá e TV",
        roomLabel: "Sala e Jantar",
        caption: "Térreo integrado com piso porcelanato, escada com vidro e painel ripado",
      },
      {
        src: "/images/imoveis/casa-caicara/02.webp",
        alt: "Vista superior da sala de estar com painel ripado de madeira, televisão e mesa posta",
        roomLabel: "Painel e TV",
        caption: "TV instalada em painel ripado amadeirado na sala de estar",
      },
      {
        src: "/images/imoveis/casa-caicara/03.webp",
        alt: "Sofá retrátil escuro com cortina bege, ventilador de coluna e mesa de jantar",
        roomLabel: "Sala de Estar",
        caption: "Sofá retrátil confortável em frente ao painel da TV",
      },
      {
        src: "/images/imoveis/casa-caicara/04.webp",
        alt: "Escada interna com degraus em madeira, corrimão e parede 3D atrás da mesa de jantar",
        roomLabel: "Escada e Acesso",
        caption: "Escada interna de madeira com guarda-corpo de vidro para os dormitórios",
      },
      {
        src: "/images/imoveis/casa-caicara/05.webp",
        alt: "Cozinha planejada com cooktop 4 bocas, bancada escura e janela com vista para a ducha externa",
        roomLabel: "Cozinha Planejada",
        caption: "Cozinha planejada clara com cooktop 4 bocas e saída para o quintal",
      },
      {
        src: "/images/imoveis/casa-caicara/06.webp",
        alt: "Geladeira duplex branca Electrolux, micro-ondas Philco e armários planejados na cozinha",
        roomLabel: "Eletros e Armários",
        caption: "Geladeira duplex, micro-ondas Philco e armários amplos na cozinha",
      },
      {
        src: "/images/imoveis/casa-caicara/07.webp",
        alt: "Lavabo do térreo sob a escada com bancada em mármore travertino",
        roomLabel: "Lavabo",
        caption: "Lavabo de apoio no térreo ao lado da escada",
      },
      {
        src: "/images/imoveis/casa-caicara/08.webp",
        alt: "Quarto 1 com cama de casal, cabeceira escura, treliche, janela com tela e espelho grande",
        roomLabel: "Quarto 1",
        caption: "Quarto 1 no andar superior com cama de casal, tela de proteção e espelho",
      },
      {
        src: "/images/imoveis/casa-caicara/09.webp",
        alt: "Treliche de madeira maciça com três camas de solteiro no Quarto 1",
        roomLabel: "Treliche Quarto 1",
        caption: "Treliche de madeira com proteção lateral na cama intermediária",
      },
      {
        src: "/images/imoveis/casa-caicara/10.webp",
        alt: "Quarto 2 claro com cama de casal, cabeceira azul-marinho e treliche de madeira",
        roomLabel: "Quarto 2",
        caption: "Quarto 2 equipado com cama de casal e segundo treliche de madeira",
      },
      {
        src: "/images/imoveis/casa-caicara/11.webp",
        alt: "Outro ângulo do Quarto 2 mostrando janela com tela de proteção, ventilador de teto e espelho",
        roomLabel: "Quarto 2 e Janela",
        caption: "Ambiente iluminado com ventilador de teto e janela telada",
      },
      {
        src: "/images/imoveis/casa-caicara/12.webp",
        alt: "Banheiro completo do andar superior com box em vidro, espelho redondo e cuba sobreposta",
        roomLabel: "Banheiro Superior",
        caption: "Banheiro completo no piso superior com box de vidro e cuba sobreposta",
      },
    ],
    nearbyPlaces: [
      { name: "Orla e Praia da Vila Caiçara", distance: "350 m (5 min a pé)", category: "Praia" },
      { name: "Comércio e Feirinha do Caiçara", distance: "Fácil acesso local", category: "Comércio" },
    ],
    mapQuery: "-24.04265,-46.51698",
    houseRules: {
      checkIn: "A partir das 18h (entrega direta das chaves)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Não são permitidos animais de estimação",
      smoking: "Proibido fumar nas áreas internas",
      linens: "Não fornece roupa de cama e toalhas (hóspede leva enxoval)",
      voltage: "110V",
      condoNotes: "Encaminhar cópia das cédulas de identidade de todos os hóspedes e placa do carro 48h antes",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
    },
    reviews: [],
  },
  {
    slug: "apto-tupi",
    title: "Apartamento 2 Quartos Vista Mar na Tupi",
    shortSubtitle:
      "Apartamento alto padrão vista mar na Tupi com 2 quartos, 2 banheiros, sacada envidraçada e telada com rede, vista panorâmica da praia e cozinha planejada completa.",
    type: "apartamento",
    typeLabel: "Apartamento",
    neighborhood: "Tupi",
    neighborhoodSlug: "tupi",
    badge: { label: "Vista Mar · 2 Quartos", variant: "cyan" },
    distanceToBeachMeters: 30,
    distanceLabel: "Pé na areia",
    isBeachfront: true,
    maxGuests: 7,
    bedrooms: 2,
    beds: 4,
    bathrooms: 2,
    parkingSpaces: 1,
    parkingNote: "1 vaga gratuita no local + elevador no prédio",
    areaSqm: 70,
    nightlyRate: 800,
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
    hasAirConditioning: false,
    hasPool: false,
    lat: -24.02306,
    lng: -46.45411,
    summary:
      "Apartamento moderno e sofisticado frente mar na Praia da Tupi, em andar alto com vista panorâmica da orla, sacada envidraçada e telada com rede de descanso, 2 quartos com tela de proteção e cozinha planejada completa.",
    descriptionParagraphs: [
      "Em andar alto de frente para a Praia da Tupi, o apartamento entrega vista panorâmica aberta do mar e da faixa de areia desde a sala, a sacada, os dormitórios e a área de serviço.",
      "A área social reúne sala de estar em piso porcelanato com sofá amplo, TV no painel, mesa de jantar de vidro para 6 pessoas, iluminação moderna com pendentes e bancada americana em granito preto integrada à cozinha planejada (cooktop 5 bocas, forno embutido Electrolux, coifa Suggar, micro-ondas embutido, geladeira duplex inox e purificador de água).",
      "A sacada envidraçada conta com rede de descanso, mesinha com cadeiras e tela de proteção, e os dois dormitórios oferecem beliches com camas auxiliares e telas de proteção nas janelas, acompanhados por 2 banheiros completos com box em vidro temperado.",
    ],
    highlights: [
      {
        icon: "waves",
        title: "Vista panorâmica frontal total do mar em andar alto",
        description:
          "Vista livre para a orla da Praia da Tupi pela sacada, sala de estar, dormitório e lavanderia.",
      },
      {
        icon: "shield",
        title: "Sacada envidraçada e telada com rede de descanso",
        description:
          "Ambiente amplo frente mar com rede, mesinha bistrô e rede de proteção na sacada, nos quartos e na área de serviço.",
      },
      {
        icon: "utensils",
        title: "Cozinha planejada com cooktop 5 bocas e torre quente",
        description:
          "Forno e micro-ondas embutidos, coifa Suggar, geladeira duplex inox Electrolux, purificador de água e bancada com 3 banquetas.",
      },
    ],
    sleepingArrangements: [
      {
        room: "Quarto 1",
        bedsDescription: "1 beliche (cama de casal + solteiro)",
        climate: "Vista mar e tela",
        details: "Dormitório iluminado com beliche (cama de casal embaixo e solteiro em cima), cortina e vista para o mar.",
        bedIcons: ["double", "bunk"],
      },
      {
        room: "Quarto 2",
        bedsDescription: "1 beliche (cama de casal + solteiro)",
        climate: "Acesso à sacada",
        details: "Beliche de madeira maciça (cama de casal + solteiro), cortina e porta-balcão telada para a sacada.",
        bedIcons: ["double", "bunk"],
      },
      {
        room: "Sala de Estar",
        bedsDescription: "Sofá amplo em fibra sintética",
        climate: "Sala integrada frente mar",
        details: "TV no painel, mesa de jantar de vidro com 6 cadeiras, bancada americana e vista para a sacada.",
        bedIcons: ["sofa"],
      },
    ],
    amenities: [
      {
        category: "Climatização e Vista",
        items: [
          { label: "Vista panorâmica frontal da praia e do mar", icon: "waves", available: true },
          { label: "Sacada envidraçada com rede e mesinha frente mar", icon: "umbrella", available: true },
          { label: "Tela de proteção na sacada, quartos e lavanderia", icon: "shield", available: true },
        ],
      },
      {
        category: "Cozinha e Sala de Jantar",
        items: [
          { label: "Cozinha planejada moderna + bancada com 3 banquetas", icon: "utensils", available: true },
          { label: "Cooktop 5 bocas, forno embutido e coifa", icon: "flame", available: true },
          { label: "Geladeira duplex inox Electrolux", icon: "refrigerator", available: true },
          { label: "Micro-ondas embutido e purificador de água", icon: "microwave", available: true },
          { label: "Mesa de jantar de vidro com 6 lugares", icon: "coffee", available: true },
        ],
      },
      {
        category: "Lazer e Praticidade",
        items: [
          { label: "TV no painel da sala", icon: "tv", available: true },
          { label: "2 banheiros completos com box de vidro e nicho", icon: "bath", available: true },
          { label: "Área de serviço com bancada em granito e vista mar", icon: "home", available: true },
          { label: "TV nos quartos", icon: "tv", available: false, note: "TV disponível na sala." },
        ],
      },
      {
        category: "Prédio, Regras e Confirmações",
        items: [
          { label: "Estacionamento gratuito (1 vaga)", icon: "car", available: true },
          { label: "Elevador e portaria 24h", icon: "building", available: true },
          { label: "Enxoval completo (roupa de cama e toalhas)", icon: "bedSingle", available: false, note: "Hóspede leva roupas de cama e banho." },
          { label: "Permitido animais de estimação", icon: "paw", available: false, note: "Consultar regras do condomínio no WhatsApp." },
        ],
      },
    ],
    gallery: [
      {
        src: "/images/imoveis/apto-tupi/01.webp",
        alt: "Sala ampla de estar e jantar em porcelanato com sofá, TV, mesa de vidro e sacada frente mar com rede",
        roomLabel: "Sala Frente Mar",
        caption: "Sala integrada em porcelanato com iluminação moderna e vista direta do mar",
      },
      {
        src: "/images/imoveis/apto-tupi/02.webp",
        alt: "Sacada envidraçada frente mar com rede vermelha de descanso, mesinha e tela de proteção",
        roomLabel: "Sacada com Rede",
        caption: "Sacada envidraçada e telada com rede de descanso de frente para o mar",
      },
      {
        src: "/images/imoveis/apto-tupi/03.webp",
        alt: "Vista panorâmica frontal da faixa de areia, quiosques e mar da Praia da Tupi",
        roomLabel: "Vista Panorâmica",
        caption: "Vista real da Praia da Tupi diretamente da sacada do apartamento",
      },
      {
        src: "/images/imoveis/apto-tupi/04.webp",
        alt: "Ângulo aberto da orla e oceano em andar alto na Praia da Tupi",
        roomLabel: "Orla da Tupi",
        caption: "Vista ampla do mar e do calçadão em andar alto",
      },
      {
        src: "/images/imoveis/apto-tupi/05.webp",
        alt: "Sofá espaçoso na sala de estar voltado para o painel da TV e a sacada frente mar",
        roomLabel: "Sala de Estar",
        caption: "Sofá amplo e saída livre para a sacada frente mar",
      },
      {
        src: "/images/imoveis/apto-tupi/06.webp",
        alt: "Mesa de jantar em vidro com 6 cadeiras de fibra sintética e parede decorada em painel 3D",
        roomLabel: "Sala de Jantar",
        caption: "Sala de jantar para 6 pessoas ao lado da cozinha americana",
      },
      {
        src: "/images/imoveis/apto-tupi/07.webp",
        alt: "Bancada americana em granito preto com 3 banquetas altas e purificador de água Electrolux",
        roomLabel: "Bancada Americana",
        caption: "Bancada em granito preto com 3 banquetas e pendentes decorativos",
      },
      {
        src: "/images/imoveis/apto-tupi/08.webp",
        alt: "Cozinha planejada moderna com armários grafite, cooktop 5 bocas, coifa Suggar e forno embutido",
        roomLabel: "Cozinha Planejada",
        caption: "Cozinha equipada com cooktop 5 bocas, forno embutido Electrolux e coifa",
      },
      {
        src: "/images/imoveis/apto-tupi/09.webp",
        alt: "Geladeira duplex inox Electrolux e torre quente com micro-ondas embutido",
        roomLabel: "Eletros da Cozinha",
        caption: "Geladeira duplex inox Electrolux e micro-ondas embutido",
      },
      {
        src: "/images/imoveis/apto-tupi/10.webp",
        alt: "Outro ângulo da sacada ampla com mesinha redonda, duas cadeiras e rede vermelha",
        roomLabel: "Sacada Lateral",
        caption: "Mesinha bistrô e espaço coberto integrado à sala",
      },
      {
        src: "/images/imoveis/apto-tupi/11.webp",
        alt: "Quarto 1 com beliche casal/solteiro em madeira maciça, cama auxiliar e janela telada com vista mar",
        roomLabel: "Quarto 1",
        caption: "Quarto 1 com beliche casal/solteiro, cama auxiliar e vista para o mar",
      },
      {
        src: "/images/imoveis/apto-tupi/12.webp",
        alt: "Quarto 2 com beliche de solteiro em madeira, cama auxiliar e acesso direto à sacada",
        roomLabel: "Quarto 2",
        caption: "Quarto 2 com beliche, cama auxiliar e saída para a sacada telada",
      },
      {
        src: "/images/imoveis/apto-tupi/13.webp",
        alt: "Banheiro completo moderno com pastilhas, nicho embutido, box de vidro e cuba sobreposta",
        roomLabel: "Banheiro",
        caption: "Um dos 2 banheiros completos com box em vidro e acabamento moderno",
      },
      {
        src: "/images/imoveis/apto-tupi/14.webp",
        alt: "Área de serviço iluminada com bancada em granito preto e janela telada com vista mar",
        roomLabel: "Lavanderia",
        caption: "Lavanderia independente com janela telada e vista da praia",
      },
    ],
    nearbyPlaces: [
      { name: "Faixa de areia da Praia da Tupi", distance: "Em frente (~30 m)", category: "Praia" },
      { name: "Calçadão, Ciclovia e Quiosques da Orla", distance: "Em frente", category: "Lazer" },
      { name: "Comércio e mercados da Vila Tupi", distance: "250 m (3 min a pé)", category: "Comércio" },
    ],
    mapQuery: "-24.02306,-46.45411",
    houseRules: {
      checkIn: "A partir das 18h (portaria 24h)",
      checkOut: "Até às 15h",
      quietHours: "22h às 8h (norma do condomínio)",
      pets: "Consultar regras de pets diretamente no WhatsApp",
      smoking: "Proibido fumar nas áreas internas",
      linens: "Levar roupas de cama, travesseiros pessoais e toalhas",
      voltage: "Confirmar indicação de tomadas no imóvel (110V/220V)",
      condoNotes: "Portaria 24h com envio prévio dos nomes, RG dos hóspedes e placa do carro 48h antes",
      cancellation: "50% no ato da reserva e a diferença até 3 dias antes do check-in. Em caso de cancelamento, não há devolução do valor pago.",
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
