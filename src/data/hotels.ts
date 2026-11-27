export type RegionKey =
  | "Todos"
  | "Caribe"
  | "Morrosquillo"
  | "Antioquia"
  | "Eje Cafetero"
  | "Altiplano";

export type PlanMode = "solo_hotel" | "todo_incluido";

export const DTOURS_BRAND = {
  name: "D'Tours",
  subtitle: "Hoteles & Turismo",
  legalName: "D'TOURS HOTELES & TURISMO",
  sloganPrimary: "Conectamos tus sueños con el destino ideal",
  sloganSecondary: "Te hospedamos en el hotel de tus sueños",
  motto: "La Magia de Viajar · El Mundo a Nuestro Alcance",
  headquarters: "Medellín, Antioquia · Colombia",
  rntCodes: ["69036", "119660"],
  whatsappPrimary: "+57 314 804 0005",
  whatsappPrimaryHref: "https://wa.me/573148040005",
  whatsappSecondary: "+57 318 572 8080",
  whatsappSecondaryHref: "https://wa.me/573185728080",
  instagram: "@dtourseventosyturismo",
  instagramUrl: "https://www.instagram.com/dtourseventosyturismo",
  facebook: "facebook.com/DTours",
  facebookUrl: "https://www.facebook.com/DTours",
  youtube: "@DToursHotelesyTurismo",
  youtubeUrl: "https://www.youtube.com/@DToursHotelesyTurismo",
};

export interface RoomCategory {
  id: string;
  name: string;
  sizeM2: number;
  maxGuests: number;
  bedConfig: string;
  pricePerNightCOP: number;
  allInclusiveSupplementPerGuestNightCOP: number;
  highlight: string;
}

export interface AddonExperience {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceCOP: number;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  region: Exclude<RegionKey, "Todos">;
  city: string;
  department: string;
  coordinates: string;
  altitude: string;
  climate: string;
  rating: number;
  reviews: number;
  badge: string;
  supportsAllInclusive: boolean;
  heroImage: string;
  gallery: string[];
  description: string;
  architecturalNote: string;
  amenities: string[];
  rooms: RoomCategory[];
  addons: AddonExperience[];
  startingPriceCOP: number;
}

export interface RegionChapter {
  id: string;
  index: string;
  region: Exclude<RegionKey, "Todos">;
  title: string;
  subtitle: string;
  coordinates: string;
  altitude: string;
  temperature: string;
  story: string;
  signatureHotelId: string;
  signatureHotelName: string;
  image: string;
  accentImage: string;
  accentCaption: string;
}

export interface MediaCredit {
  file: string;
  title: string;
  author: string;
  license: string;
  source: string;
}

export const HOTELS: Hotel[] = [
  {
    id: "cartagena-baluarte-dtours",
    slug: "cartagena-baluarte-dtours",
    name: "Casa Colonial del Baluarte",
    tagline:
      "Alojamiento de ensueño y planes todo incluido en el corazón de Cartagena",
    region: "Caribe",
    city: "Cartagena de Indias",
    department: "Bolívar",
    coordinates: "10°25′25″N · 75°33′04″O",
    altitude: "2 m s. n. m.",
    climate: "29 °C · Brisa Caribe",
    rating: 4.96,
    reviews: 368,
    badge: "Favorito D'Tours",
    supportsAllInclusive: true,
    heroImage: "/media/hotel-pool-main.jpg",
    gallery: [
      "/media/hotel-pool-main.jpg",
      "/media/cartagena-street.jpg",
      "/media/hotel-suite-bed.jpg",
      "/media/hotel-bluehour.jpg",
    ],
    description:
      "Seleccionado por D'Tours Hoteles & Turismo para viajeros que buscan la magia del Centro Histórico y la comodidad de un resort de claustro. Disponible en modalidad Solo Hotel o Plan Excursión Todo Incluido con recorrido por las Islas del Rosario.",
    architecturalNote:
      "Casona colonial restaurada con piscina de piedra coralina, balcones floridos y acceso inmediato al Baluarte de Santo Domingo.",
    amenities: [
      "Opción Solo Hotel o Todo Incluido",
      "Piscina central de claustro",
      "Tours diarios a Islas del Rosario y Barú",
      "Desayuno típico cartagenero incluido",
      "Asistencia médica al viajero D'Tours",
      "Traslados privados aeropuerto",
    ],
    startingPriceCOP: 690000,
    rooms: [
      {
        id: "ctg-colonial",
        name: "Suite Colonial Patio de Buganvilias",
        sizeM2: 44,
        maxGuests: 2,
        bedConfig: "1 Cama King con dosel de lino",
        pricePerNightCOP: 690000,
        allInclusiveSupplementPerGuestNightCOP: 185000,
        highlight: "Balcón tradicional sobre el Centro Amurallado",
      },
      {
        id: "ctg-familiar",
        name: "Gran Suite Familiar Alberca",
        sizeM2: 68,
        maxGuests: 4,
        bedConfig: "1 King + 2 Individuales · Terraza privada",
        pricePerNightCOP: 1080000,
        allInclusiveSupplementPerGuestNightCOP: 175000,
        highlight: "Ideal para vacaciones familiares y grupos D'Tours",
      },
      {
        id: "ctg-mirador",
        name: "Residencia Premium del Baluarte",
        sizeM2: 105,
        maxGuests: 4,
        bedConfig: "2 Habitaciones King · Piscina privada",
        pricePerNightCOP: 1690000,
        allInclusiveSupplementPerGuestNightCOP: 210000,
        highlight: "Vista panorámica al atardecer sobre el mar Caribe",
      },
    ],
    addons: [
      {
        id: "ctg-islas",
        title: "Pasadía Islas del Rosario & Playa Blanca (Barú)",
        description:
          "Lancha rápida desde el muelle, snorkel en arrecifes y almuerzo caribeño.",
        duration: "Día completo",
        priceCOP: 290000,
      },
      {
        id: "ctg-chiva",
        title: "City Tour Histórico + Castillo San Felipe & Chiva Nocturna",
        description:
          "Recorrido guiado con entradas, música en vivo y acompañante D'Tours.",
        duration: "5 horas",
        priceCOP: 185000,
      },
      {
        id: "ctg-transfer",
        title: "Traslado privado Aeropuerto Rafael Núñez (ida y vuelta)",
        description: "Recepción personalizada con conductor D'Tours.",
        duration: "Ida y regreso",
        priceCOP: 145000,
      },
    ],
  },
  {
    id: "santa-marta-tayrona-dtours",
    slug: "santa-marta-tayrona-dtours",
    name: "Brisa del Rodadero & Santuario Tayrona",
    tagline:
      "Playas doradas de Santa Marta, El Rodadero y excursiones al Parque Tayrona",
    region: "Caribe",
    city: "Santa Marta",
    department: "Magdalena",
    coordinates: "11°18′29″N · 74°01′12″O",
    altitude: "18 m s. n. m.",
    climate: "29 °C · Sol y Sierra Nevada",
    rating: 4.95,
    reviews: 312,
    badge: "Sol, Playa & Selva",
    supportsAllInclusive: true,
    heroImage: "/media/tayrona-beach.jpg",
    gallery: [
      "/media/tayrona-beach.jpg",
      "/media/tayrona-sunrise.jpg",
      "/media/hotel-pool-villa.jpg",
      "/media/infinity-ocean.jpg",
    ],
    description:
      "Uno de los destinos estrella de D'Tours Hoteles & Turismo en la Costa Caribe. Combina el descanso frente al mar en Santa Marta con salidas organizadas hacia Cabo San Juan, Playa Cristal y Bahía Concha.",
    architecturalNote:
      "Villas y suites abiertas a la brisa marina con piscina infinita, duchas exteriores y zonas de descanso familiar.",
    amenities: [
      "Acceso rápido a playas de El Rodadero y Tayrona",
      "Piscina borde infinito frente al mar",
      "Excursión opcional a Playa Cristal y Acuario",
      "Restaurante de cocina costeña y mariscos",
      "Planes corporativos, grupos y familias",
      "Tarjeta de asistencia médica D'Tours",
    ],
    startingPriceCOP: 560000,
    rooms: [
      {
        id: "sm-brisa",
        name: "Suite Brisa Caribeña",
        sizeM2: 42,
        maxGuests: 2,
        bedConfig: "1 Cama King · Balcón vista mar",
        pricePerNightCOP: 560000,
        allInclusiveSupplementPerGuestNightCOP: 165000,
        highlight: "A pasos de la playa y embarcadero hacia el Tayrona",
      },
      {
        id: "sm-sierra",
        name: "Villa Familiar Sierra & Mar",
        sizeM2: 72,
        maxGuests: 4,
        bedConfig: "1 King + 2 Individuales · Piscina semiprivada",
        pricePerNightCOP: 890000,
        allInclusiveSupplementPerGuestNightCOP: 160000,
        highlight: "Espacio amplio perfecto para familias y amigos",
      },
      {
        id: "sm-tayrona",
        name: "Pabellón Panorámico Tayrona",
        sizeM2: 112,
        maxGuests: 5,
        bedConfig: "2 Suites · Deck privado sobre el mar",
        pricePerNightCOP: 1420000,
        allInclusiveSupplementPerGuestNightCOP: 190000,
        highlight: "Vista despejada a los amaneceres de la Sierra Nevada",
      },
    ],
    addons: [
      {
        id: "sm-cristal",
        title: "Excursión Parque Tayrona · Playa Cristal & Neguanje",
        description:
          "Transporte terrestre y lancha, ingreso al parque y almuerzo típico.",
        duration: "Día completo",
        priceCOP: 245000,
      },
      {
        id: "sm-minca",
        title: "Ruta Ecológica a Minca, Cascadas y Café de la Sierra",
        description:
          "Visita a finca cafetera orgánica y miradores de la Sierra Nevada.",
        duration: "6 horas",
        priceCOP: 195000,
      },
    ],
  },
  {
    id: "isla-palma-covenas-dtours",
    slug: "isla-palma-covenas-dtours",
    name: "Resort Coralino Isla Palma & Coveñas",
    tagline:
      "El paraíso del Golfo de Morrosquillo: Tolú, Coveñas y reserva natural Isla Palma",
    region: "Morrosquillo",
    city: "Coveñas & Isla Palma",
    department: "Sucre · Archipiélago San Bernardo",
    coordinates: "09°44′18″N · 75°45′02″O",
    altitude: "3 m s. n. m.",
    climate: "30 °C · Aguas tranquilas",
    rating: 4.94,
    reviews: 294,
    badge: "Todo Incluido Caribe",
    supportsAllInclusive: true,
    heroImage: "/media/resort-beach-pool.jpg",
    gallery: [
      "/media/resort-beach-pool.jpg",
      "/media/infinity-ocean.jpg",
      "/media/hotel-suite-bed.jpg",
      "/media/hotel-pool-villa.jpg",
    ],
    description:
      "Ruta emblemática de D'Tours Hoteles & Turismo desde Medellín hacia el Golfo de Morrosquillo. Disfruta playas de aguas calmas en Coveñas y Tolú con conexión directa en lancha a la reserva natural de Isla Palma y el Archipiélago de San Bernardo.",
    architecturalNote:
      "Bungalows frente a la playa rodeados de cocoteros, piscina al atardecer y muelle propio para deportes náuticos.",
    amenities: [
      "Playa privada de aguas cristalinas y bajas",
      "Piscina panorámica entre palmeras",
      "Conexión a Isla Palma, Múcura y Tintipán",
      "Bar de cócteles tropicales y cocina costeña",
      "Kayaks, paddleboard y zonas infantiles",
      "Salidas grupales e individuales todo el año",
    ],
    startingPriceCOP: 620000,
    rooms: [
      {
        id: "cov-palma",
        name: "Bungalow Brisa de Cocotal",
        sizeM2: 46,
        maxGuests: 2,
        bedConfig: "1 Cama King · Hamaca frente a la playa",
        pricePerNightCOP: 620000,
        allInclusiveSupplementPerGuestNightCOP: 175000,
        highlight: "A metros de las aguas tranquilas del Golfo de Morrosquillo",
      },
      {
        id: "cov-coral",
        name: "Suite Oceanfront San Bernardo",
        sizeM2: 74,
        maxGuests: 4,
        bedConfig: "1 King + 2 Individuales · Terraza al mar",
        pricePerNightCOP: 980000,
        allInclusiveSupplementPerGuestNightCOP: 170000,
        highlight: "Ideal para escapadas en pareja o familia con plan full",
      },
      {
        id: "cov-villa",
        name: "Villa Reserva Isla Palma",
        sizeM2: 115,
        maxGuests: 6,
        bedConfig: "2 Habitaciones · Plunge pool privada",
        pricePerNightCOP: 1580000,
        allInclusiveSupplementPerGuestNightCOP: 195000,
        highlight: "Experiencia exclusiva con lancha a cayos cercanos",
      },
    ],
    addons: [
      {
        id: "cov-archipielago",
        title: "Tour Archipiélago San Bernardo (Isla Palma, Múcura e Islote)",
        description:
          "Navegación panorámica, baño en aguas turquesa y almuerzo isleño.",
        duration: "Día completo",
        priceCOP: 260000,
      },
      {
        id: "cov-cienaga",
        title: "Recorrido Ecológico Ciénaga de la Caimanera en canoa",
        description: "Paseo guiado por túneles de manglar y avistamiento natural.",
        duration: "3 horas",
        priceCOP: 130000,
      },
    ],
  },
  {
    id: "guatape-penol-dtours",
    slug: "guatape-penol-dtours",
    name: "Mirador Piedra & Embalse Guatapé",
    tagline:
      "Suites panorámicas frente a la Piedra del Peñol y el espejo de agua de Antioquia",
    region: "Antioquia",
    city: "Guatapé & El Peñol",
    department: "Antioquia",
    coordinates: "06°13′42″N · 75°09′51″O",
    altitude: "1.925 m s. n. m.",
    climate: "20 °C · Eterna primavera",
    rating: 4.93,
    reviews: 254,
    badge: "Escapada desde Medellín",
    supportsAllInclusive: true,
    heroImage: "/media/guatape-drone.jpg",
    gallery: [
      "/media/guatape-drone.jpg",
      "/media/guatape-vista.jpg",
      "/media/hotel-bluehour.jpg",
      "/media/hotel-suite-bed.jpg",
    ],
    description:
      "A menos de dos horas de nuestra sede en Medellín, este refugio sobre una península privada ofrece vistas frontales a la imponente Piedra del Peñol, muelle náutico exclusivo y experiencias para parejas, familias y eventos empresariales.",
    architecturalNote:
      "Suites acristaladas sobre el embalse con terrazas panorámicas, jacuzzis climatizados y muelle privado.",
    amenities: [
      "Vista directa a la Piedra del Peñol",
      "Muelle privado para paseos en barco",
      "Jacuzzi exterior climatizado",
      "Salón para eventos y retiros corporativos",
      "Restaurante de gastronomía antioqueña",
      "Traslado opcional desde Medellín",
    ],
    startingPriceCOP: 540000,
    rooms: [
      {
        id: "gua-loft",
        name: "Loft Panorámico del Embalse",
        sizeM2: 48,
        maxGuests: 2,
        bedConfig: "1 Cama King · Balcón sobre el lago",
        pricePerNightCOP: 540000,
        allInclusiveSupplementPerGuestNightCOP: 145000,
        highlight: "Despierta frente al reflejo de las islas esmeralda",
      },
      {
        id: "gua-jacuzzi",
        name: "Suite Península & Jacuzzi",
        sizeM2: 76,
        maxGuests: 4,
        bedConfig: "1 King + Sofá cama · Jacuzzi privado",
        pricePerNightCOP: 840000,
        allInclusiveSupplementPerGuestNightCOP: 140000,
        highlight: "Terraza con red catamarán y chimenea exterior",
      },
      {
        id: "gua-villa",
        name: "Villa Familiar del Monolito",
        sizeM2: 128,
        maxGuests: 6,
        bedConfig: "2 Suites King + Estudio · Muelle directo",
        pricePerNightCOP: 1390000,
        allInclusiveSupplementPerGuestNightCOP: 165000,
        highlight: "Ideal para celebraciones y escapadas grupales D'Tours",
      },
    ],
    addons: [
      {
        id: "gua-barco",
        title: "Crucero en barco panorámico por la Represa & Zócalos",
        description:
          "Navegación guiada por las islas del embalse y caminata por Guatapé.",
        duration: "4 horas",
        priceCOP: 180000,
      },
      {
        id: "gua-medellin",
        title: "Transporte privado ida y regreso desde Medellín",
        description: "Vehículo de turismo climatizado puerta a puerta.",
        duration: "Ida y regreso",
        priceCOP: 220000,
      },
    ],
  },
  {
    id: "medellin-occidente-dtours",
    slug: "medellin-occidente-dtours",
    name: "Hotel Balcones & Club Campestre Antioquia",
    tagline:
      "Hospitalidad paisa en Medellín y tierra caliente en Santa Fe de Antioquia y San Jerónimo",
    region: "Antioquia",
    city: "Medellín & Santa Fe de Antioquia",
    department: "Antioquia",
    coordinates: "06°15′07″N · 75°35′16″O",
    altitude: "1.495 m s. n. m.",
    climate: "24 °C · Sol de Occidente",
    rating: 4.92,
    reviews: 228,
    badge: "Sede Antioquia · Eventos",
    supportsAllInclusive: true,
    heroImage: "/media/hotel-bluehour.jpg",
    gallery: [
      "/media/hotel-bluehour.jpg",
      "/media/hotel-dining.jpg",
      "/media/hotel-spa.jpg",
      "/media/hotel-pool-main.jpg",
    ],
    description:
      "Inspirado en nuestra alianza hotelera en Medellín (como el sector de la 70) y los clubes campestres del Occidente Antioqueño en San Jerónimo y Santa Fe de Antioquia. Combina confort urbano, piscina soleada y salones para eventos D'Tours.",
    architecturalNote:
      "Salones amplios de arquitectura tradicional antioqueña, piscina tropical rodeada de jardines y zona húmeda con spa.",
    amenities: [
      "Ubicación estratégica en Antioquia",
      "Piscina soleada, turco y spa relajante",
      "Salones para convenciones y eventos D'Tours",
      "Desayuno paisa gourmet incluido",
      "Planes pasadía y fin de semana familiar",
      "Asesoría personalizada en Medellín",
    ],
    startingPriceCOP: 430000,
    rooms: [
      {
        id: "med-balcon",
        name: "Habitación Superior Balcones",
        sizeM2: 38,
        maxGuests: 2,
        bedConfig: "1 Cama Queen o 2 Individuales",
        pricePerNightCOP: 430000,
        allInclusiveSupplementPerGuestNightCOP: 135000,
        highlight: "Confort moderno ideal para viajes de placer o negocios",
      },
      {
        id: "med-campestre",
        name: "Suite Campestre Occidente",
        sizeM2: 64,
        maxGuests: 4,
        bedConfig: "1 King + 2 Individuales · Balcón jardín",
        pricePerNightCOP: 680000,
        allInclusiveSupplementPerGuestNightCOP: 130000,
        highlight: "Acceso completo a zonas húmedas y piscina soleada",
      },
      {
        id: "med-eventos",
        name: "Gran Suite Ejecutiva & Familia",
        sizeM2: 96,
        maxGuests: 5,
        bedConfig: "2 Habitaciones · Sala de estar privada",
        pricePerNightCOP: 1020000,
        allInclusiveSupplementPerGuestNightCOP: 155000,
        highlight: "Perfecta para grupos, celebraciones y viajes corporativos",
      },
    ],
    addons: [
      {
        id: "med-comuna13",
        title: "City Tour Medellín · Comuna 13, Metrocable y Pueblito Paisa",
        description: "Guía local experto, transporte privado y degustación típica.",
        duration: "5 horas",
        priceCOP: 165000,
      },
      {
        id: "med-santafe",
        title: "Pasadía Patrimonial Santa Fe de Antioquia & Puente de Occidente",
        description: "Recorrido histórico, almuerzo tradicional y día de sol.",
        duration: "Día completo",
        priceCOP: 190000,
      },
    ],
  },
  {
    id: "eje-cafetero-cocora-dtours",
    slug: "eje-cafetero-cocora-dtours",
    name: "Hacienda Niebla del Cocora & Café",
    tagline:
      "Finca hotel típica en Salento frente a las palmas de cera del Paisaje Cultural Cafetero",
    region: "Eje Cafetero",
    city: "Salento · Valle del Cocora",
    department: "Quindío",
    coordinates: "04°38′17″N · 75°29′14″O",
    altitude: "2.180 m s. n. m.",
    climate: "17 °C · Montaña y Café",
    rating: 4.95,
    reviews: 276,
    badge: "Ruta Cafetera UNESCO",
    supportsAllInclusive: true,
    heroImage: "/media/cocora-valley.jpg",
    gallery: [
      "/media/cocora-valley.jpg",
      "/media/salento-street.jpg",
      "/media/coffee-origin.jpg",
      "/media/hotel-dining.jpg",
    ],
    description:
      "Vive la tradición del Eje Cafetero con D'Tours Hoteles & Turismo. Finca hotel rodeada de cafetales de montaña y a minutos de Salento, el Valle del Cocora, Parque del Café y termales andinos.",
    architecturalNote:
      "Hacienda cafetera tradicional con corredores en madera, chimeneas de piedra y vistas abiertas al bosque de niebla.",
    amenities: [
      "Tour de experiencia cafetera de origen",
      "Conexión a Parque del Café y Panaca",
      "Jacuzzis termales y fogatas nocturnas",
      "Cocina típica quindiana de la huerta",
      "Jeeps Willys clásicos para excursiones",
      "Planes familiares y de parejas D'Tours",
    ],
    startingPriceCOP: 490000,
    rooms: [
      {
        id: "caf-mirador",
        name: "Cabaña Mirador del Cafetal",
        sizeM2: 46,
        maxGuests: 2,
        bedConfig: "1 Cama King · Chimenea panorámica",
        pricePerNightCOP: 490000,
        allInclusiveSupplementPerGuestNightCOP: 145000,
        highlight: "Hamaca tradicional con vista al valle de palmas de cera",
      },
      {
        id: "caf-familia",
        name: "Villa Familiar Bosque de Niebla",
        sizeM2: 76,
        maxGuests: 4,
        bedConfig: "1 King + 2 Individuales · Tinaja termal",
        pricePerNightCOP: 780000,
        allInclusiveSupplementPerGuestNightCOP: 140000,
        highlight: "Incluye cata matutina de café especial del Quindío",
      },
      {
        id: "caf-patronal",
        name: "Casa Patronal Cafetera",
        sizeM2: 124,
        maxGuests: 6,
        bedConfig: "3 Habitaciones · Sala privada y terraza",
        pricePerNightCOP: 1290000,
        allInclusiveSupplementPerGuestNightCOP: 165000,
        highlight: "Diseñada para grupos familiares y amigos",
      },
    ],
    addons: [
      {
        id: "caf-parque",
        title: "Pasaporte Múltiple Parque del Café + Traslados",
        description: "Ingreso a atracciones, show del café y transporte ida y vuelta.",
        duration: "Día completo",
        priceCOP: 215000,
      },
      {
        id: "caf-willys",
        title: "Expedición en Willys al Valle del Cocora & Salento",
        description: "Caminata guiada entre palmas de cera y almuerzo de trucha.",
        duration: "Medio día",
        priceCOP: 175000,
      },
    ],
  },
];

export const REGION_CHAPTERS: RegionChapter[] = [
  {
    id: "caribe",
    index: "01",
    region: "Caribe",
    title: "Caribe: Cartagena & Santa Marta",
    subtitle: "Ciudad Amurallada, El Rodadero y Parque Nacional Tayrona",
    coordinates: "10°25′N · 75°33′O",
    altitude: "2 m",
    temperature: "29 °C",
    story:
      "Nuestros planes más solicitados en la Costa Caribe unen historia colonial, playas doradas y excursiones náuticas. Elige entre Solo Alojamiento o Plan Todo Incluido con el respaldo oficial de D'Tours.",
    signatureHotelId: "cartagena-baluarte-dtours",
    signatureHotelName: "Casa Colonial del Baluarte",
    image: "/media/cartagena-street.jpg",
    accentImage: "/media/hotel-pool-main.jpg",
    accentCaption: "Hoteles seleccionados por D'Tours en Cartagena y Santa Marta",
  },
  {
    id: "morrosquillo",
    index: "02",
    region: "Morrosquillo",
    title: "Golfo de Morrosquillo & Isla Palma",
    subtitle: "Coveñas, Tolú y Archipiélago de San Bernardo",
    coordinates: "09°44′N · 75°45′O",
    altitude: "3 m",
    temperature: "30 °C",
    story:
      "Aguas tranquilas, arenas tibias y atardeceres inolvidables. Conectamos tus vacaciones con hoteles frente al mar en Coveñas y salidas exclusivas a la reserva natural de Isla Palma.",
    signatureHotelId: "isla-palma-covenas-dtours",
    signatureHotelName: "Resort Coralino Isla Palma & Coveñas",
    image: "/media/resort-beach-pool.jpg",
    accentImage: "/media/infinity-ocean.jpg",
    accentCaption: "Atardeceres en Coveñas y excursiones a Isla Palma",
  },
  {
    id: "antioquia",
    index: "03",
    region: "Antioquia",
    title: "Antioquia: Medellín, Guatapé & Occidente",
    subtitle: "Nuestra tierra · Piedra del Peñol, Santa Fe de Antioquia y San Jerónimo",
    coordinates: "06°13′N · 75°09′O",
    altitude: "1.925 m",
    temperature: "22 °C",
    story:
      "Desde nuestra sede en Medellín organizamos escapadas de sol en San Jerónimo y Santa Fe de Antioquia, fines de semana panorámicos en Guatapé y eventos corporativos a medida.",
    signatureHotelId: "guatape-penol-dtours",
    signatureHotelName: "Mirador Piedra & Embalse Guatapé",
    image: "/media/guatape-vista.jpg",
    accentImage: "/media/hotel-bluehour.jpg",
    accentCaption: "Hoteles urbanos, campestres y de eventos en Antioquia",
  },
  {
    id: "eje-cafetero",
    index: "04",
    region: "Eje Cafetero",
    title: "Eje Cafetero & Valle del Cocora",
    subtitle: "Salento, fincas cafeteras tradicionales y Parque del Café",
    coordinates: "04°38′N · 75°29′O",
    altitude: "2.180 m",
    temperature: "17 °C",
    story:
      "Despierta con el aroma del mejor café de origen rodeado de montañas verdes y palmas de cera. Alojamiento en haciendas auténticas con itinerarios familiares y románticos.",
    signatureHotelId: "eje-cafetero-cocora-dtours",
    signatureHotelName: "Hacienda Niebla del Cocora & Café",
    image: "/media/cocora-valley.jpg",
    accentImage: "/media/coffee-origin.jpg",
    accentCaption: "Tradición cafetera y pasaportes a parques temáticos",
  },
];

export const SENSORY_STRIP_TOP = [
  {
    image: "/media/hotel-pool-main.jpg",
    label: "Hoteles de Ensueño",
    location: "Cartagena",
  },
  {
    image: "/media/cocora-silhouette.jpg",
    label: "Paisaje Cafetero",
    location: "Valle del Cocora",
  },
  {
    image: "/media/hotel-dining.jpg",
    label: "Planes Todo Incluido",
    location: "D'Tours Gastronomía",
  },
  {
    image: "/media/resort-beach-pool.jpg",
    label: "Golfo de Morrosquillo",
    location: "Coveñas & Isla Palma",
  },
  {
    image: "/media/hotel-spa.jpg",
    label: "Bienestar & Termales",
    location: "Antioquia & Altiplano",
  },
];

export const SENSORY_STRIP_BOTTOM = [
  {
    image: "/media/hotel-bluehour.jpg",
    label: "Eventos & Grupos",
    location: "Medellín",
  },
  {
    image: "/media/hotel-pool-villa.jpg",
    label: "Descanso Familiar",
    location: "Santa Fe de Antioquia",
  },
  {
    image: "/media/hotel-suite-bed.jpg",
    label: "Solo Alojamiento",
    location: "D'Tours Hoteles",
  },
  {
    image: "/media/coffee-origin.jpg",
    label: "Rutas de Origen",
    location: "Eje Cafetero",
  },
  {
    image: "/media/villa-de-leyva.jpg",
    label: "Pueblos Patrimonio",
    location: "Colombia",
  },
];

export const COLOMBIAN_BANKS = [
  { id: "bancolombia", name: "Bancolombia", accent: "#FDDA24", code: "1007" },
  { id: "davivienda", name: "Banco Davivienda", accent: "#ED1C24", code: "1051" },
  { id: "bogota", name: "Banco de Bogotá", accent: "#003876", code: "1001" },
  { id: "bbva", name: "BBVA Colombia", accent: "#004481", code: "1013" },
  { id: "nequi", name: "Nequi (PSE)", accent: "#DA0081", code: "1507" },
  { id: "nu", name: "Nu Colombia", accent: "#820AD1", code: "1809" },
  { id: "occidente", name: "Banco de Occidente", accent: "#0055A5", code: "1023" },
  { id: "colpatria", name: "Scotiabank Colpatria", accent: "#EC111A", code: "1019" },
];

export const PROMO_CODES: Record<
  string,
  { label: string; percentOff: number; description: string }
> = {
  DTOURS15: {
    label: "DTOURS15",
    percentOff: 15,
    description: "15% de bienvenida D'Tours Hoteles & Turismo",
  },
  CARIBE2026: {
    label: "CARIBE2026",
    percentOff: 10,
    description: "10% temporada Caribe, Coveñas y Santa Marta",
  },
  MAGIA20: {
    label: "MAGIA20",
    percentOff: 20,
    description: "20% tarifa especial La Magia de Viajar",
  },
};

export interface TestCardPreset {
  id: string;
  label: string;
  scenario: "approved" | "3ds" | "insufficient_funds" | "fraud_declined";
  badge: string;
  number: string;
  expiry: string;
  cvv: string;
  holder: string;
  description: string;
}

export const TEST_CARDS: TestCardPreset[] = [
  {
    id: "visa-ok",
    label: "Visa Aprobación Inmediata",
    scenario: "approved",
    badge: "Aprobada",
    number: "4532 8910 2456 7894",
    expiry: "08/29",
    cvv: "482",
    holder: "CAMILA RESTREPO GOMEZ",
    description: "Simula autorización bancaria instantánea sin desafío extra.",
  },
  {
    id: "mc-3ds",
    label: "Mastercard con 3D Secure (OTP)",
    scenario: "3ds",
    badge: "3DS OTP",
    number: "5412 7534 9012 3457",
    expiry: "11/28",
    cvv: "739",
    holder: "SEBASTIAN MEJIA VALENCIA",
    description: "Abre reto bancario 3D Secure 2.2 con código SMS de 6 dígitos.",
  },
  {
    id: "amex-funds",
    label: "Amex Fondos Insuficientes",
    scenario: "insufficient_funds",
    badge: "Rechazo 51",
    number: "3782 822463 10005",
    expiry: "05/28",
    cvv: "8431",
    holder: "VALENTINA OSPINA ROJAS",
    description: "Simula respuesta ISO-8583 código 51 del banco emisor.",
  },
  {
    id: "visa-antifraud",
    label: "Visa Bloqueo Antifraude",
    scenario: "fraud_declined",
    badge: "Rechazo 59",
    number: "4000 0000 0000 0002",
    expiry: "09/27",
    cvv: "999",
    holder: "ANDRES FELIPE DUQUE",
    description: "Simula regla preventiva de motor antifraude bancario.",
  },
];

export const MEDIA_CREDITS: MediaCredit[] = [
  {
    file: "hero-caribe-beach.jpg",
    title: "Johnny Cay, San Andrés — Mar de los Siete Colores",
    author: "Mario Carvajal",
    license: "CC BY 3.0",
    source: "Wikimedia Commons",
  },
  {
    file: "cocora-valley.jpg",
    title: "Paisaje Valle del Cocora",
    author: "Estebanhphoto",
    license: "CC BY 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "cocora-silhouette.jpg",
    title: "Valle Del Cocora silhouette",
    author: "Deivid Sáenz (Unsplash)",
    license: "CC0 Public Domain",
    source: "Wikimedia Commons / Unsplash",
  },
  {
    file: "cartagena-street.jpg",
    title: "Cartagena, Sector Antiguo, Calle 35",
    author: "Dr. Thomas Liptak",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "tayrona-beach.jpg",
    title: "Rocks and beach - Parque Nacional Natural Tayrona",
    author: "Thomas Fuhrmann",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "tayrona-sunrise.jpg",
    title: "Sunrise Parque Nacional Natural Tayrona",
    author: "Thomas Fuhrmann",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "guatape-drone.jpg",
    title: "Piedra y Embalse del Peñol desde dron",
    author: "Juan Gómez",
    license: "CC BY 2.0",
    source: "Wikimedia Commons",
  },
  {
    file: "guatape-vista.jpg",
    title: "Vista desde la Piedra del Peñol, Colombia",
    author: "Javier Perez Montes",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "villa-de-leyva.jpg",
    title: "Plaza Central — Villa de Leyva, Boyacá",
    author: "Foturcolombia",
    license: "CC BY 3.0",
    source: "Wikimedia Commons",
  },
  {
    file: "salento-street.jpg",
    title: "Calle 5, Salento, Quindío",
    author: "Bernard Gagnon",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
  {
    file: "hotel-pool-main.jpg / suites / spa / dining",
    title: "Luxury Resort Suites, Courtyard Pool & Spa Photography",
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons Featured Pictures",
  },
  {
    file: "resort-beach-pool.jpg / coffee-origin.jpg",
    title: "Tropical Resort Pool & Specialty Coffee Beans",
    author: "Recal Media / Nathan Dumlao (Unsplash)",
    license: "CC0 Public Domain",
    source: "Wikimedia Commons / Unsplash",
  },
  {
    file: "infinity-ocean.jpg",
    title: "Tropical Cove Ocean Infinity Pool",
    author: "Maria Glenda Perico",
    license: "CC BY-SA 4.0",
    source: "Wikimedia Commons",
  },
];
