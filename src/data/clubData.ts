export const CLUB_INFO = {
  name: 'Alcorta Tenis Club',
  shortName: 'Alcorta Tenis',
  whatsappDisplay: '11 6666-7075',
  whatsappNumber: '5491166667075',
  addressMain: 'Pichincha 1082',
  addressAlt: 'Pichincha 1182',
  locality: 'Castelar, Partido de Morón',
  province: 'Provincia de Buenos Aires',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pichincha+1082,+Castelar,+Moron,+Buenos+Aires',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Pichincha%201082%2C%20Castelar%2C%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export function publicAsset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

/**
 * Video en loop para el fondo del Hero.
 * Reemplazar public/videos/alcorta-tenis-loop.mp4 por el clip real del club
 * (idealmente 8-15 segundos, H.264 MP4, sin pista de audio).
 */
export const HERO_VIDEO = {
  src: publicAsset('videos/alcorta-tenis-loop.mp4'),
  poster: publicAsset('images/cancha-polvo-2.jpg'),
  posterAlt: 'Partido de tenis sobre polvo de ladrillo en Alcorta Tenis Club, Castelar',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface CourtScheduleRow {
  id: string;
  modality: string;
  tag: string;
  windowLabel: string;
  details: string;
  sportSupport: 'tenis' | 'padel' | 'ambos';
}

export const COURT_MODALITIES: CourtScheduleRow[] = [
  {
    id: 'sueltos',
    modality: 'Turnos sueltos',
    tag: 'Reserva por hora',
    windowLabel: 'Diurno · Tarde · Noche',
    details:
      'Reservá tu cancha por turno puntual para jugar singles o dobles en polvo de ladrillo o partido de pádel.',
    sportSupport: 'ambos',
  },
  {
    id: 'abonos',
    modality: 'Abonos fijos semanales',
    tag: 'Mismo día y horario',
    windowLabel: 'Turno fijo semanal',
    details:
      'Asegurá tu cancha fija todas las semanas con tu grupo o compañero de entrenamiento sin depender de disponibilidad.',
    sportSupport: 'ambos',
  },
  {
    id: 'nocturno',
    modality: 'Juego nocturno iluminado',
    tag: 'Reflectores en cancha',
    windowLabel: 'Turnos con luz artificial',
    details:
      'Las 3 canchas de tenis de polvo de ladrillo y las canchas de pádel cuentan con iluminación para jugar después de trabajar.',
    sportSupport: 'ambos',
  },
];

export interface AcademyBlock {
  number: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  ctaText: string;
  whatsappDraft: string;
}

export const ACADEMY_BLOCKS: AcademyBlock[] = [
  {
    number: '01',
    category: 'Formación inicial y juvenil',
    title: 'Escuelita de tenis',
    summary:
      'Espacio formativo para chicos y jóvenes en Castelar, adaptado por edades y niveles sobre canchas reales de polvo de ladrillo.',
    highlights: [
      'Iniciación deportiva, coordinación y fundamentos del golpe',
      'Grupos divididos por edad y etapa de aprendizaje',
      'Transición progresiva al juego en cancha completa y competencia',
    ],
    ctaText: 'Consultar días y edades',
    whatsappDraft:
      'Hola Alcorta Tenis Club, quiero consultar por la Escuelita de tenis infantil y juvenil (días y horarios disponibles).',
  },
  {
    number: '02',
    category: 'Tenis y Pádel · Todos los niveles',
    title: 'Clases para adultos',
    summary:
      'Entrenamientos particulares o grupales para quienes arrancan desde cero, retoman el deporte o buscan pulir técnica y táctica de partido.',
    highlights: [
      'Modalidad individual o en grupos reducidos',
      'Clases de tenis en polvo de ladrillo y clases de pádel',
      'Corrección técnica, desplazamientos y situaciones reales de punto',
    ],
    ctaText: 'Coordinar clase de prueba',
    whatsappDraft:
      'Hola Alcorta Tenis Club, me interesa tomar clases para adultos (tenis / pádel). ¿Qué horarios tienen disponibles?',
  },
  {
    number: '03',
    category: 'Ligas interclubes y torneos internos',
    title: 'Competencia IML Tenis',
    summary:
      'El club compite activamente representando a Castelar en ligas interclubes como IML Tenis, además de organizar torneos internos de fin de semana.',
    highlights: [
      'Equipos del club en competencia oficial IML Tenis',
      'Torneos internos de singles y dobles para socios y jugadores',
      'Entrenamiento de partido y tercer tiempo en el club',
    ],
    ctaText: 'Sumarme a torneos e interclubes',
    whatsappDraft:
      'Hola Alcorta Tenis Club, quiero información sobre los equipos de IML Tenis y los próximos torneos internos.',
  },
];

export const STRINGING_SPECS = [
  {
    title: 'Más precisión',
    description: 'Calibración digital y tensión exacta adaptada a tu raqueta y estilo de golpe.',
  },
  {
    title: 'Mejor control',
    description: 'Mayor sensibilidad y respuesta limpia en cada impacto desde el fondo o la red.',
  },
  {
    title: 'Mayor durabilidad',
    description: 'Cuerdas que mantienen la tensión y rinden más tiempo en polvo de ladrillo.',
  },
  {
    title: 'Variedad de encordados',
    description: 'Elegí el calibre y tipo de cuerda ideal + cambio de cubre-grips y asesoramiento.',
  },
] as const;

export const STRINGING_BRANDS = ['Babolat', 'Wilson', 'Yonex', 'Solinco', 'Zons', 'y más'] as const;
