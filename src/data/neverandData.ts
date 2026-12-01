export interface FanCreatorCard {
  id: string;
  handle: string;
  instagramUrl: string;
  name: string;
  role: string;
  image: string;
  imagePosition?: string;
  imageCrop?: {
    objectPosition: string;
    transformOrigin: string;
    scale: number;
  };
  rotateDeg: number;
  offsetY: number;
}

export interface MechanismMetric {
  id: string;
  value: string;
  caption: string;
  align: 'left' | 'center' | 'right';
}

export interface BeforeAfterProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  niche: string;
  channels: {
    id: string;
    label: string;
    url: string;
    before: {
      badge: string;
      followers: string;
      following: string;
      bioTitle: string;
      bioLines: string[];
      linkText: string;
      statsLabel: string;
      thumbnails: { title: string; views: string; tone: 'muted' | 'flat' | 'busy' }[];
      issues: string[];
    };
    after: {
      badge: string;
      followers: string;
      following: string;
      bioTitle: string;
      bioLines: string[];
      linkText: string;
      statsLabel: string;
      thumbnails: { title: string; views: string; image: string }[];
      wins: string[];
    };
  }[];
}

export interface AgencyService {
  id: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
  highlight?: boolean;
}

export interface PlanFeature {
  text: string;
  included: boolean;
  badge?: string;
  badgeStyle?: 'subtle' | 'solid';
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  ctaLabel: string;
  icon: 'zap' | 'star' | 'shield';
  recommended?: boolean;
  recommendedLabel?: string;
  features: PlanFeature[];
}

export interface VideoTestimonial {
  id: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  fullStory: string;
  metric: string;
  image: string;
  imagePosition?: string;
  duration: string;
}

export interface GrowthCaseStudy {
  id: string;
  author: string;
  category: string;
  avatar: string;
  headline: string;
  description: string;
  beforeLabel: string;
  beforeValue: string;
  midLabel: string;
  midValue: string;
  afterLabel: string;
  afterValue: string;
  timelineLabels: [string, string, string, string];
  quote?: string;
  quoteAuthor?: string;
  videoPreviewImage?: string;
}

export interface ContrastCaseStudy {
  id: string;
  author: string;
  category: string;
  avatar: string;
  headline: string;
  description: string;
  beforeBadge: string;
  beforePills: { text: string; rotate: number }[];
  afterBadge: string;
  afterSteps: { num: string; title: string; detail: string }[];
  images: string[];
  quote: string;
}

export interface StudioLabCard {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
}

export const WHATSAPP_NUMBER = '34600000000';

export function getWhatsAppUrl(customMessage?: string) {
  const text =
    customMessage ??
    'Hola Neverand Agency, quiero información para escalar el contenido y la edición de mi marca.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export interface WorkShowcaseItem {
  id: string;
  creator: string;
  title: string;
  format: 'youtube' | 'short';
  formatLabel: string;
  metric: string;
  image: string;
  objectPosition?: string;
}

export const NEVERAND_DATA = {
  brand: {
    name: 'Neverand Agency',
    handle: '@NeverandAgency',
    shortName: 'NEVERAND',
    tagline: 'Agencia de Marketing Digital, Edición y Estrategia de Marca',
    email: 'hola@neverand.agency',
    instagramUrl: 'https://instagram.com/neverandagency',
    location: 'Global · Producción Remota 24/7',
    copyright: '© 2026 Neverand Agency. Todos los derechos reservados.',
  },

  navLinks: [
    { label: 'Creadores', href: '#creadores' },
    { label: 'Trabajos', href: '#trabajos' },
    { label: 'Planes', href: '#planes' },
  ],

  hero: {
    headlineTop: 'Las vistas no pagan facturas.',
    headlineMid: 'La autoridad y la estrategia sí.',
    headlineMuted: '',
    proofHighlight: '+18M vistas orgánicas/mes',
    proofAvatars: [
      '/images/creators/tino-avatar.jpg',
      '/images/creators/merka-portrait.jpg',
      '/images/creators/alekai-portrait.jpg',
      '/images/creators/torete-portrait.jpg',
      '/images/creators/roger-portrait.jpg',
    ],
    credibilityItems: [
      '+18M vistas orgánicas/mes',
      '7 creadores referentes',
      'Entregas en 48h',
    ],
    subtitle:
      'Instalamos el sistema creativo y de producción que transforma tu marca en el referente de tu nicho y atrae clientes cualificados cada mes.',
    ctaLabel: 'Comprobar si encajo',
    secondaryCtaLabel: 'Ver cómo funciona',
    vslImage: '/images/neverand/vsl-cover.jpg',
    vslDuration: '5 min 42 sec',
    vslHeadline: 'Cómo instalamos un departamento de contenido orgánico completo en tu marca',
    clientNames: [
      'Tino Mossu',
      'Teo Tinivelli',
      'Alekai',
      'Merkadiere',
      'Torete',
      'Izan Alonso',
      'Roger Blanco',
    ],
  },

  metrics: {
    label: 'Resultados verificables',
    title: 'Los números hablan por sí solos.',
    subtitle:
      'Sistemas reales instalados junto a creadores y fundadores que hoy lideran sus nichos en habla hispana.',
    figures: [
      { value: '+18M', label: 'Vistas orgánicas mensuales acumuladas entre nuestros clientes.' },
      { value: '+740K', label: 'Suscriptores en el canal de Tino Mossu con cadencia diaria.' },
      { value: '3.4×', label: 'Salto promedio en retención en piezas largas y short-form.' },
      { value: '48h', label: 'Tiempo garantizado de entrega por nuestra célula de editores.' },
    ],
    highlights: [
      {
        id: 'hl-tino',
        name: 'Tino Mossu',
        role: 'Fundador · U del Closer & Factor Studios',
        avatar: '/images/creators/tino-avatar.jpg',
        before: 'Escala diaria en YouTube e Instagram:',
        boldOutcome: 'más de 740K suscriptores y +1M de seguidores',
        after: 'sosteniendo ritmo cinematográfico en entrevistas largas y clips diarios sin desgaste operativo.',
      },
      {
        id: 'hl-roger',
        name: 'Roger Blanco',
        role: 'Emprendedor · E-Commerce & Marca Personal',
        avatar: '/images/creators/roger-portrait.jpg',
        imagePosition: 'object-[48%_46%]',
        before: 'Posicionamiento orgánico directo a clientes:',
        boldOutcome: '+38.000 €/mes en demanda orgánica cualificada',
        after: 'transformando su experiencia empresarial en piezas cortas de alta autoridad y conversión.',
      },
      {
        id: 'hl-izan',
        name: 'Izan Alonso',
        role: 'Fundador · Agencias Digitales & IA',
        avatar: '/images/creators/izan-avatar.jpg',
        before: 'Rediseño de packaging, guion y edición en YouTube:',
        boldOutcome: 'CTR sostenido del 9,2% y sistema largo + corto',
        after: 'que convierte cada clase larga en decenas de piezas verticales orientadas a captación.',
      },
    ],
  },

  mechanism: {
    badge: 'EL MECANISMO',
    title: 'El sistema detrás de los creadores que dominan el orgánico',
    formulaLeft: 'Marca de autoridad',
    formulaRight: 'Long + Short Form',
    fanCards: [
      {
        id: 'fan-tino',
        handle: '@tinomossu',
        instagramUrl: 'https://www.instagram.com/tino.mossu/',
        name: 'Tino Mossu',
        role: 'Negocios & High-Ticket',
        image: '/images/creators/tino-avatar.jpg',
        imageCrop: { objectPosition: '56% 18%', transformOrigin: '56% 20%', scale: 1.28 },
        rotateDeg: -11,
        offsetY: 42,
      },
      {
        id: 'fan-teo',
        handle: '@teotinivelli',
        instagramUrl: 'https://www.instagram.com/teotinivelli/',
        name: 'Teo Tinivelli',
        role: 'Ventas Digitales & Closing',
        image: '/images/creators/teo-portrait.jpg',
        imageCrop: { objectPosition: '28% 18%', transformOrigin: '30% 22%', scale: 1.25 },
        rotateDeg: -7,
        offsetY: 18,
      },
      {
        id: 'fan-alekai',
        handle: '@alekaig',
        instagramUrl: 'https://www.instagram.com/alekaig/',
        name: 'Alekai',
        role: 'Desarrollo Personal · 120K YT',
        image: '/images/creators/alekai-portrait.jpg',
        imageCrop: { objectPosition: '50% 34%', transformOrigin: '50% 35%', scale: 1.08 },
        rotateDeg: -3.5,
        offsetY: 5,
      },
      {
        id: 'fan-merkadiere',
        handle: '@merkadiere',
        instagramUrl: 'https://www.instagram.com/merkadiere/',
        name: 'Merkadiere',
        role: 'Marca Personal & Estrategia',
        image: '/images/creators/merka-portrait.jpg',
        imageCrop: { objectPosition: '62% 24%', transformOrigin: '62% 26%', scale: 1.48 },
        rotateDeg: 0,
        offsetY: 0,
      },
      {
        id: 'fan-torete',
        handle: '@toretevidal',
        instagramUrl: 'https://www.instagram.com/toretevidal/',
        name: 'Torete',
        role: 'Motor, Lujo & Emprendimiento',
        image: '/images/creators/torete-portrait.jpg',
        imageCrop: { objectPosition: '46% 20%', transformOrigin: '46% 22%', scale: 1.28 },
        rotateDeg: 3.5,
        offsetY: 5,
      },
      {
        id: 'fan-izan',
        handle: '@izanalonso1',
        instagramUrl: 'https://www.instagram.com/izanalonso1/',
        name: 'Izan Alonso',
        role: 'Agencias Digitales & IA',
        image: '/images/creators/izan-avatar.jpg',
        imageCrop: { objectPosition: '38% 24%', transformOrigin: '38% 26%', scale: 1.18 },
        rotateDeg: 7,
        offsetY: 18,
      },
      {
        id: 'fan-roger',
        handle: '@rogerblanco',
        instagramUrl: 'https://www.instagram.com/rogerblanco/',
        name: 'Roger Blanco',
        role: 'E-Commerce & Negocios Digitales',
        image: '/images/creators/roger-portrait.jpg',
        imagePosition: 'object-[48%_48%]',
        imageCrop: { objectPosition: '48% 48%', transformOrigin: '48% 48%', scale: 1.48 },
        rotateDeg: 11,
        offsetY: 42,
      },
    ] as FanCreatorCard[],
    metrics: [
      {
        id: 'm-1',
        value: '+740K suscriptores en YouTube',
        caption: 'Tino Mossu · Shorts y formato largo',
        align: 'left',
      },
      {
        id: 'm-2',
        value: 'x3.4 retención en videos largos',
        caption: 'Alekai & Merkadiere · Edición narrativa',
        align: 'center',
      },
      {
        id: 'm-3',
        value: '+38.000 €/mes en demanda orgánica',
        caption: 'Roger Blanco & Izan Alonso · Contenido + Embudo',
        align: 'right',
      },
    ] as MechanismMetric[],
  },

  step1: {
    badge: 'PASO 1 · CONSULTORÍA Y MEJORA DE MARCA',
    titleLine1: 'Crear una marca',
    titleLine2: 'que retiene y',
    titleUnderline: 'convierte.',
    bullets: [
      {
        bold: 'Consultoría y rebranding estratégico',
        rest: 'auditamos tu posicionamiento, bio, línea visual y propuesta de valor.',
      },
      {
        bold: 'Editores dedicados en largo y corto',
        rest: 'ritmo cinematográfico, sound design, subtítulos de marca y miniaturas de alto CTR.',
      },
      {
        bold: 'Ecosistema de publicación continuo',
        rest: 'calendario, guiones orientados a venta y métricas semanales sin depender de tendencias.',
      },
    ],
    profiles: [
      {
        id: 'tino',
        name: 'Tino Mossu',
        handle: '@tino.mossu',
        avatar: '/images/creators/tino-avatar.jpg',
        niche: 'Negocios & Closing',
        channels: [
          {
            id: 'instagram',
            label: 'Instagram',
            url: 'instagram.com/tino.mossu',
            before: {
              badge: 'Antes',
              followers: '180 mil seguidores',
              following: '640 seguidos',
              bioTitle: 'Tino Mossu | Emprendedor',
              bioLines: [
                'Videos sobre negocios y ventas digitales.',
                'Clips sueltos sin línea gráfica ni estructura de embudo.',
              ],
              linkText: 'linktr.ee/tino-links',
              statsLabel: 'Retención 24% · Distribución irregular',
              thumbnails: [
                { title: 'Extracto entrevista sin hook', views: '14K', tone: 'muted' },
                { title: 'Historia improvisada', views: '9.2K', tone: 'flat' },
                { title: 'Clip sin subtítulos de marca', views: '11K', tone: 'busy' },
              ],
              issues: ['Ritmo irregular en Reels', 'Sin identidad visual reconocible', 'Fuga de tráfico en bio'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: '+1M seguidores',
              following: '210 seguidos',
              bioTitle: 'Tino Mossu · Factor Studios & U del Closer',
              bioLines: [
                'Reportajes con empresarios, ventas high-ticket y libertad remota.',
                '+740K en YouTube · Formación y mentoría comercial ↓',
              ],
              linkText: 'tinomossu.com/programa',
              statsLabel: 'Retención 68% · Millones de vistas/mes',
              thumbnails: [
                {
                  title: 'Nunca bromees acerca de tu mentalidad financiera',
                  views: '890K',
                  image: '/images/creators/tino-biz-1.jpg',
                },
                {
                  title: '¿Sabías esto antes de escalar tus ingresos?',
                  views: '640K',
                  image: '/images/creators/tino-biz-2.jpg',
                },
                {
                  title: 'Mentalidad de empresarios que facturan en grande',
                  views: '520K',
                  image: '/images/creators/tino-biz-3.jpg',
                },
              ],
              wins: ['Edición short-form de alto impacto', 'Multiplicación de podcasts en clips diarios', 'Perfil optimizado para conversión'],
            },
          },
          {
            id: 'youtube',
            label: 'YouTube',
            url: 'youtube.com/@tinomossu',
            before: {
              badge: 'Antes',
              followers: '120 mil suscriptores',
              following: '45 videos',
              bioTitle: 'Tino Mossu',
              bioLines: [
                'Entrevistas largas con intros lentas y sin ritmo visual en el primer minuto.',
                'Miniaturas inconsistentes con bajo porcentaje de clic.',
              ],
              linkText: 'youtube.com/@tinomossu',
              statsLabel: 'CTR 3,4% · Caída fuerte al minuto 2',
              thumbnails: [
                { title: 'Entrevista completa cruda', views: '18K', tone: 'flat' },
                { title: 'Vlog viaje sin color', views: '12K', tone: 'muted' },
                { title: 'Clase grabada Zoom', views: '9.5K', tone: 'busy' },
              ],
              issues: ['Sin ganchos de apertura', 'Edición poco ágil', 'Baja conversión a Shorts'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: '740 mil suscriptores',
              following: '190+ piezas',
              bioTitle: 'Tino Mossu — Negocios, Ventas & Reportajes',
              bioLines: [
                'Documentales de negocio, clases magistrales y Shorts diarios derivados de cada rodaje.',
                'Flujo continuo con equipo de editores enfocados en retención sostenida.',
              ],
              linkText: 'youtube.com/@tinomossu',
              statsLabel: 'CTR 8,8% · Alcance masivo sostenido',
              thumbnails: [
                {
                  title: 'Nunca lo hagas si quieres escalar tu negocio',
                  views: '710K',
                  image: '/images/creators/tino-biz-1.jpg',
                },
                {
                  title: 'Estrategias de viajes, dinero y libertad financiera',
                  views: '485K',
                  image: '/images/creators/tino-biz-2.jpg',
                },
                {
                  title: 'La mentalidad detrás de los negocios digitales',
                  views: '390K',
                  image: '/images/creators/tino-biz-3.jpg',
                },
              ],
              wins: ['Guion de retención + pacing ágil', 'Color y sonido estandarizados', 'Ecosistema Largo + Shorts'],
            },
          },
          {
            id: 'consultoria',
            label: 'Consultoría',
            url: 'neverand.agency/casos/tino-mossu',
            before: {
              badge: 'Antes',
              followers: 'Edición fragmentada',
              following: 'Cuello de botella',
              bioTitle: 'Operación dependiente del creador',
              bioLines: [
                'Horas semanales gestionando freelancers distintos sin un director creativo único.',
              ],
              linkText: 'flujo-descentralizado',
              statsLabel: 'Entregas lentas y estilo desigual',
              thumbnails: [
                { title: 'Sin manual de estilo', views: '—', tone: 'flat' },
                { title: 'Revisiones infinitas', views: '—', tone: 'muted' },
                { title: 'Calendario inconsistente', views: '—', tone: 'busy' },
              ],
              issues: ['Falta de sistema editorial', 'Desgaste operativo', 'Estética inconsistente'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Célula dedicada',
              following: 'SLA 48 horas',
              bioTitle: 'Sistema integral de producción y marca',
              bioLines: [
                'Equipo asignado de edición, packaging y estrategia para sostener volumen diario sin perder nivel.',
              ],
              linkText: 'neverand.agency/sistema-tino',
              statsLabel: 'Publicación constante + máxima autoridad',
              thumbnails: [
                {
                  title: 'Dirección creativa unificada',
                  views: '360°',
                  image: '/images/creators/tino-avatar.jpg',
                },
                {
                  title: 'Producción short-form diaria',
                  views: '30/mes',
                  image: '/images/creators/tino-biz-1.jpg',
                },
                {
                  title: 'Optimización de marca y embudo',
                  views: 'Activo',
                  image: '/images/neverand/editing-suite.jpg',
                },
              ],
              wins: ['0 fricción operativa', 'Identidad editorial reconocible', 'Escala multiplataforma'],
            },
          },
        ],
      },
      {
        id: 'merkadiere',
        name: 'Merkadiere',
        handle: '@merkadiere',
        avatar: '/images/creators/merka-portrait.jpg',
        niche: 'Marca Personal & Orgánico',
        channels: [
          {
            id: 'youtube',
            label: 'YouTube',
            url: 'youtube.com/@merkadiere',
            before: {
              badge: 'Antes',
              followers: 'Presencia incipiente',
              following: 'Vlogs sin empaque',
              bioTitle: 'Merca · Emprendimiento',
              bioLines: [
                'Vlogs documentales con gran historia pero sin ritmo cinematográfico ni packaging optimizado.',
              ],
              linkText: 'youtube.com/@merkadiere',
              statsLabel: 'Retención media 28%',
              thumbnails: [
                { title: 'Vlog crudo sin narrativa', views: '1.2K', tone: 'flat' },
                { title: 'Sin colorimetría fija', views: '890', tone: 'muted' },
                { title: 'Título descriptivo plano', views: '1.5K', tone: 'busy' },
              ],
              issues: ['Falta de estética cinematográfica', 'Miniaturas poco llamativas', 'Sin puente al funnel'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Canal de autoridad',
              following: 'Vlogs cinematográficos',
              bioTitle: 'Merca (@merkadiere) · Negocios & Marca Personal',
              bioLines: [
                'Vlogs documentales con estética de cine, storytelling tenso y miniaturas de alto impacto visual.',
              ],
              linkText: 'merkadiere.com',
              statsLabel: 'Retención 61% · Leads high-ticket directos',
              thumbnails: [
                {
                  title: 'Así es crear una marca personal desde Rumania (Lock In)',
                  views: 'Top CTR',
                  image: '/images/creators/merkadiere-vid-3.jpg',
                },
                {
                  title: 'Viajar por Asia mientras diriges una empresa (Bangkok)',
                  views: '62% ret.',
                  image: '/images/creators/merkadiere-vid-2.jpg',
                },
                {
                  title: 'Mi honesta opinión de emprender en Asia (Burnout)',
                  views: '9,1% CTR',
                  image: '/images/creators/merkadiere-vid-1.jpg',
                },
              ],
              wins: ['Look cinematográfico de marca', 'Miniaturas limpias de alto CTR', 'Cada vlog alimenta el embudo'],
            },
          },
          {
            id: 'instagram',
            label: 'Instagram',
            url: 'instagram.com/merkadiere',
            before: {
              badge: 'Antes',
              followers: 'Contenido esporádico',
              following: 'Sin cadencia fija',
              bioTitle: 'Merkadiere',
              bioLines: ['Piezas aisladas sin sistema de recortes desde los videos largos de YouTube.'],
              linkText: 'merkadiere.com',
              statsLabel: 'Alcance irregular',
              thumbnails: [
                { title: 'Historia sin subtítulo', views: '2.1K', tone: 'muted' },
                { title: 'Reel sin color', views: '3.4K', tone: 'flat' },
                { title: 'Corte genérico', views: '1.8K', tone: 'busy' },
              ],
              issues: ['Desaprovechamiento del largo formato', 'Sin cohesión visual', 'Baja frecuencia'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Perfil de autoridad',
              following: 'Sistema orgánico',
              bioTitle: 'Merkadiere · Consultoría & Marca Personal',
              bioLines: ['Reels aspiracionales, storytelling directo y piezas diseñadas para precalificar fundadores.'],
              linkText: 'merkadiere.com',
              statsLabel: 'Autoridad inmediata + flujo constante de leads',
              thumbnails: [
                {
                  title: 'Lock In: mentalidad de ejecución',
                  views: '145K',
                  image: '/images/creators/merkadiere-vid-3.jpg',
                },
                {
                  title: 'Dirigir una agencia desde Bangkok',
                  views: '112K',
                  image: '/images/creators/merkadiere-vid-2.jpg',
                },
                {
                  title: 'Cómo evitar el burnout escalando',
                  views: '94K',
                  image: '/images/creators/merkadiere-vid-1.jpg',
                },
              ],
              wins: ['Coherencia visual total', 'Edición limpia sin sobrecarga', 'Embudo integrado'],
            },
          },
        ],
      },
      {
        id: 'alekai',
        name: 'Alekai',
        handle: '@alekaig',
        avatar: '/images/creators/alekai-portrait.jpg',
        niche: 'Desarrollo Personal · 120K YT',
        channels: [
          {
            id: 'youtube',
            label: 'YouTube',
            url: 'youtube.com/@alekaielheroe',
            before: {
              badge: 'Antes',
              followers: '18 mil suscriptores',
              following: 'Edición propia',
              bioTitle: 'Alekai',
              bioLines: [
                'Editaba sus propios videos largos invirtiendo días enteros en cada entrega.',
              ],
              linkText: 'youtube.com/@alekaielheroe',
              statsLabel: '1 video cada 3 semanas · Burnout',
              thumbnails: [
                { title: 'Guía sin pacing dinámico', views: '9K', tone: 'flat' },
                { title: 'Miniatura saturada', views: '7.4K', tone: 'busy' },
                { title: 'Audio sin mezclar', views: '6.1K', tone: 'muted' },
              ],
              issues: ['Cuello de botella en edición', 'Ritmo inconsistente', 'Sin equipo de miniaturas'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: '120 mil suscriptores',
              following: 'Comunidad Heroes',
              bioTitle: 'Alekai · Hábitos, Disciplina & Mentalidad',
              bioLines: [
                'Guías definitivas con edición dinámica de alta retención, motion limpio y miniaturas magnéticas.',
              ],
              linkText: 'youtube.com/@alekaielheroe',
              statsLabel: '+120K suscriptores · Retención top en nicho',
              thumbnails: [
                {
                  title: 'Guía definitiva de transformación y disciplina',
                  views: '340K',
                  image: '/images/creators/alekai-vid-1.jpg',
                },
                {
                  title: 'Haz que sea imposible dejar de hablar contigo',
                  views: '285K',
                  image: '/images/creators/alekai-vid-2.jpg',
                },
                {
                  title: '24 horas sin dopamina para dejar de scrollear',
                  views: '230K',
                  image: '/images/creators/alekai-vid-3.jpg',
                },
              ],
              wins: ['Edición estilo documental/guía', 'Miniaturas diseñadas para CTR alto', 'Constancia semanal'],
            },
          },
          {
            id: 'instagram',
            label: 'Instagram',
            url: 'instagram.com/alekaig',
            before: {
              badge: 'Antes',
              followers: 'Bajo reciclaje',
              following: 'Solo YouTube',
              bioTitle: 'Alekai',
              bioLines: ['Sin distribución sistemática en formato vertical corto.'],
              linkText: 'instagram.com/alekaig',
              statsLabel: 'Poca captación desde Reels',
              thumbnails: [
                { title: 'Captura de video', views: '2.4K', tone: 'muted' },
                { title: 'Historia rápida', views: '1.9K', tone: 'flat' },
                { title: 'Post sin formato', views: '3.1K', tone: 'busy' },
              ],
              issues: ['Sin Reels nativos', 'Baja frecuencia', 'Pérdida de alcance joven'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Comunidad activa',
              following: 'Multiplataforma',
              bioTitle: 'Alekai (@alekaig) · Heroes Academy',
              bioLines: ['Extractos de alto impacto editados de cada video largo para crecer a diario en IG y TikTok.'],
              linkText: 'instagram.com/alekaig',
              statsLabel: 'Tráfico cruzado directo a YouTube y comunidad',
              thumbnails: [
                {
                  title: 'Reglas de disciplina y enfoque',
                  views: '260K',
                  image: '/images/creators/alekai-vid-1.jpg',
                },
                {
                  title: 'Carisma y habilidades sociales',
                  views: '190K',
                  image: '/images/creators/alekai-vid-2.jpg',
                },
                {
                  title: 'Detox de dopamina en 24h',
                  views: '175K',
                  image: '/images/creators/alekai-vid-3.jpg',
                },
              ],
              wins: ['1 rodaje = 15+ piezas cortas', 'Identidad reconocible', 'Retención en los primeros 3s'],
            },
          },
        ],
      },
      {
        id: 'torete',
        name: 'Torete',
        handle: '@toretevidal',
        avatar: '/images/creators/torete-portrait.jpg',
        niche: 'Superdeportivos & Negocios',
        channels: [
          {
            id: 'youtube',
            label: 'YouTube',
            url: 'youtube.com/@ChristianVidal3',
            before: {
              badge: 'Antes',
              followers: 'Etapa gaming previa',
              following: 'Rebranding pendiente',
              bioTitle: 'Torete · Transición de marca',
              bioLines: ['Necesitaba evolucionar su marca desde el gaming hacia el mundo empresarial y motor de lujo.'],
              linkText: 'youtube.com/@ChristianVidal3',
              statsLabel: 'Audiencia desconectada de su nueva etapa',
              thumbnails: [
                { title: 'Estética gaming antigua', views: '18K', tone: 'busy' },
                { title: 'Sin narrativa empresarial', views: '11K', tone: 'flat' },
                { title: 'Clips sin etalonaje', views: '14K', tone: 'muted' },
              ],
              issues: ['Marca anclada al pasado', 'Look poco aspiracional', 'Falta de guion corto'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Nueva marca de lujo',
              following: 'Motor & Negocios',
              bioTitle: 'Christian Vidal (Torete) · Superdeportivos & Empresa',
              bioLines: ['Producción pulida, color cinematográfico y piezas virales de motor, relojes y negocio.'],
              linkText: 'youtube.com/@ChristianVidal3',
              statsLabel: 'Posicionamiento premium + retención disparada',
              thumbnails: [
                {
                  title: 'Bugatti Mistral: una auténtica joya',
                  views: '410K',
                  image: '/images/creators/torete-real-vid-1.jpg',
                },
                {
                  title: 'El daily de 7 millones en detalle',
                  views: '365K',
                  image: '/images/creators/torete-real-vid-2.jpg',
                },
                {
                  title: 'Porsche Turbo S como daily: análisis real',
                  views: '295K',
                  image: '/images/creators/torete-real-vid-3.jpg',
                },
              ],
              wins: ['Rebranding hacia lujo y negocios', 'Edición y sound design de motor', 'Formato corto adictivo'],
            },
          },
          {
            id: 'instagram',
            label: 'Instagram',
            url: 'instagram.com/toretevidal',
            before: {
              badge: 'Antes',
              followers: 'Clips sin pulir',
              following: 'Sin estrategia',
              bioTitle: 'Torete',
              bioLines: ['Publicaciones aisladas sin narrativa continua ni estética de alto valor.'],
              linkText: 'instagram.com/toretevidal',
              statsLabel: 'Alcance desaprovechado',
              thumbnails: [
                { title: 'Video sin color', views: '12K', tone: 'muted' },
                { title: 'Audio ambiente crudo', views: '9K', tone: 'flat' },
                { title: 'Sin hook inicial', views: '11K', tone: 'busy' },
              ],
              issues: ['Baja retención', 'Sin constancia', 'Mensaje difuso'],
            },
            after: {
              badge: 'Después · Neverand',
              followers: 'Referente motor & business',
              following: 'Contenido diario',
              bioTitle: 'Christian Vidal · @toretevidal',
              bioLines: ['Reels dinámicos de superdeportivos, operativa empresarial y estilo de vida de alto nivel.'],
              linkText: 'instagram.com/toretevidal',
              statsLabel: 'Millones de impresiones mensuales',
              thumbnails: [
                {
                  title: 'Bugatti Mistral al detalle',
                  views: '520K',
                  image: '/images/creators/torete-real-vid-1.jpg',
                },
                {
                  title: 'Garaje y colección de 7M',
                  views: '430K',
                  image: '/images/creators/torete-real-vid-2.jpg',
                },
                {
                  title: 'Sonido y prueba Porsche Turbo S',
                  views: '310K',
                  image: '/images/creators/torete-real-vid-3.jpg',
                },
              ],
              wins: ['Estética aspiracional consistente', 'Hooks inmediatos en 2s', 'Crecimiento orgánico continuo'],
            },
          },
        ],
      },
    ] as BeforeAfterProfile[],
  },

  plans: {
    label: 'Planes',
    title: 'Elige la célula exacta para escalar tu contenido.',
    subtitle:
      'Sin contratos opacos ni editores improvisados. Integra un equipo dedicado adaptado a tu ritmo de publicación y objetivos comerciales.',
    items: [
      {
        id: 'esencial',
        name: 'Esencial',
        tagline: 'Consistencia diaria en formato corto de alto impacto',
        price: '$1.500',
        period: '/ mes',
        ctaLabel: 'Empezar con Esencial',
        icon: 'zap',
        features: [
          { text: '16 a 20 piezas cortas al mes (Reels, TikTok, Shorts)', included: true },
          { text: 'Hooks visuales diseñados para los primeros 2s', included: true },
          { text: 'Subtítulos de marca + diseño sonoro', included: true },
          { text: 'Guiones y ángulos orientados a retención', included: true },
          { text: 'Entregas garantizadas en 48h', included: true },
          { text: 'Canal directo con tu editor asignado', included: true },
          { text: 'Revisión mensual de curvas de retención', included: true },
          { text: 'Edición de contenido largo en YouTube', included: false },
          { text: 'Consultoría y rebranding integral de marca', included: false },
        ],
      },
      {
        id: 'escala',
        name: 'Escala',
        tagline: 'Para creadores que construyen autoridad en largo y corto',
        price: '$3.200',
        period: '/ mes',
        ctaLabel: 'Elegir Escala',
        icon: 'star',
        recommended: true,
        recommendedLabel: 'RECOMENDADO',
        features: [
          { text: 'Todo lo incluido en el plan Esencial', included: true },
          { text: '24 a 30 piezas cortas mensuales', included: true },
          { text: '4 videos largos de YouTube al mes', included: true, badge: 'ESCALA', badgeStyle: 'subtle' },
          { text: 'Miniaturas de alto CTR + packaging completo', included: true, badge: 'ESCALA', badgeStyle: 'subtle' },
          { text: 'Color grading y edición narrativa cinematográfica', included: true },
          { text: 'Auditoría y optimización de perfil embudo', included: true },
          { text: 'Sesiones quincenales de estrategia y retención', included: true },
          { text: 'Prioridad de entrega en 24–48h', included: true },
          { text: 'Dirección creativa exclusiva + equipo multi-canal', included: false },
        ],
      },
      {
        id: 'partner',
        name: 'Partner',
        tagline: 'Departamento completo de contenido y dirección de marca',
        price: '$5.500',
        period: '/ mes',
        ctaLabel: 'Aplicar a Partner',
        icon: 'shield',
        features: [
          { text: 'Volumen coordinado de largo + corto formato', included: true },
          { text: 'Célula dedicada: editores senior + diseñador CTR', included: true },
          { text: 'Rebranding integral y dirección visual 360°', included: true, badge: 'PARTNER', badgeStyle: 'solid' },
          { text: 'Producción de VSLs, documentales y podcasts', included: true, badge: 'PARTNER', badgeStyle: 'solid' },
          { text: 'Calendario editorial, guiones y reportes KPI', included: true, badge: 'PARTNER', badgeStyle: 'solid' },
          { text: 'Optimización continua de embudo orgánico', included: true, badge: 'PARTNER', badgeStyle: 'solid' },
          { text: 'Distribución multiplataforma (YT, IG, TikTok, X)', included: true },
          { text: 'Soporte prioritario 1 a 1 con dirección creativa', included: true },
        ],
      },
    ] as PricingPlan[],
  },

  services: {
    badge: 'ECOSISTEMA NEVERAND',
    title: 'Todo lo que necesita tu marca para dominar en video y orgánico',
    subtitle:
      'No contratas un editor suelto: integras una célula creativa completa de estrategia, edición larga y corta, dirección visual y optimización comercial.',
    items: [
      {
        id: 'short-form',
        category: 'RETENCIÓN DIARIA',
        title: 'Contenido Corto de Alto Impacto',
        description:
          'Editores especializados en Reels, TikTok y YouTube Shorts. Hooks visuales en los primeros 2 segundos, motion graphics a medida, diseño sonoro y ritmo calculado para retener.',
        deliverables: ['16 a 30 piezas mensuales', 'Guiones y ganchos probados', 'Entregas ágiles en 48h'],
        highlight: true,
      },
      {
        id: 'long-form',
        category: 'AUTORIDAD Y CONFIANZA',
        title: 'Contenido Largo & YouTube',
        description:
          'Postproducción cinematográfica para episodios de YouTube, vlogs de negocio, podcasts en video y VSLs que prevenden tu oferta antes de la llamada.',
        deliverables: ['Edición narrativa + B-Roll', 'Color grading profesional', 'Miniaturas de alto CTR'],
      },
      {
        id: 'consulting',
        category: 'ESTRATEGIA DE MARCA',
        title: 'Consultoría y Mejora de Marca',
        description:
          'Auditamos tu posicionamiento, rediseñamos tu identidad en redes y estructuramos tu perfil como embudo para que cada nueva visita entienda tu valor y actúe.',
        deliverables: ['Auditoría 360° de marca', 'Optimización de perfiles y bio', 'Sesiones estratégicas quincenales'],
      },
      {
        id: 'growth',
        category: 'MARKETING DIGITAL',
        title: 'Sistemas de Contenido & Crecimiento',
        description:
          'Desde la ideación mensual hasta el análisis de retención, publicación multiplataforma y amplificación estratégica para transformar vistas en clientes cualificados.',
        deliverables: ['Calendario y banco de ideas', 'Reportes de retención y CTR', 'Soporte creativo continuo'],
      },
    ] as AgencyService[],
  },

  testimonials: {
    title: 'Creadores reales que confiaron su contenido a Neverand',
    scrollHint: 'Desliza para ver los 7 creadores',
    items: [
      {
        id: 't-tino',
        name: 'Tino Mossu',
        handle: '@tinomossu',
        role: 'Fundador · U del Closer & Factor Studios',
        quote: '«Delegar la edición con Neverand nos permitió sostener volumen diario sin bajar el estándar cinematográfico.»',
        fullStory:
          'Con un volumen masivo de entrevistas, reportajes de negocios y clips diarios, Neverand aportó ritmo, criterio visual y consistencia para escalar la retención en YouTube e Instagram.',
        metric: '+740K en YouTube · +1M IG',
        image: '/images/creators/tino-avatar.jpg',
        duration: '2:24',
      },
      {
        id: 't-teo',
        name: 'Teo Tinivelli',
        handle: '@teotinivelli',
        role: 'Emprendedor & Mentor de Ventas Digitales',
        quote: '«Cada pieza corta y cada clase larga sale lista para retener atención y generar conversaciones de venta reales.»',
        fullStory:
          'Estructuramos un flujo de edición y empaque visual enfocado en claridad educativa y dinamismo en los primeros 3 segundos, potenciando la autoridad comercial de Teo.',
        metric: 'x3.1 retención en Shorts',
        image: '/images/creators/teo-portrait.jpg',
        duration: '1:58',
      },
      {
        id: 't-alekai',
        name: 'Alekai',
        handle: '@alekaig',
        role: 'Creador · Desarrollo Personal & Heroes Academy',
        quote: '«Entendieron exactamente el ritmo narrativo que necesita YouTube hoy para mantener a la audiencia hasta el final.»',
        fullStory:
          'Elevamos el pacing de sus guías largas, el diseño sonoro y las miniaturas de alto impacto, liberando horas críticas de producción para escalar su comunidad.',
        metric: '+120K subs en YouTube',
        image: '/images/creators/alekai-portrait.jpg',
        duration: '2:40',
      },
      {
        id: 't-merkadiere',
        name: 'Merkadiere',
        handle: '@merkadiere',
        role: 'Estratega de Marca Personal & Orgánico',
        quote: '«Dirección visual limpia, narrativa afilada y un equipo que ejecuta con obsesión por cada detalle del encuadre.»',
        fullStory:
          'Acompañamos la producción de vlogs cinematográficos y piezas de posicionamiento orgánico manteniendo una estética sobria y aspiracional alineada al cliente high-ticket.',
        metric: '61% retención media',
        image: '/images/creators/merka-portrait.jpg',
        duration: '2:12',
      },
      {
        id: 't-torete',
        name: 'Torete (Christian Vidal)',
        handle: '@toretevidal',
        role: 'Creador & Empresario · Motor y Negocios',
        quote: '«Dieron el salto de calidad visual que necesitaba mi nueva etapa de motor de lujo y negocios.»',
        fullStory:
          'Evolucionamos el lenguaje visual hacia una edición de alto calibre, combinando sonido envolvente de superdeportivos, colorimetría cinematográfica y cortes rápidos de alta retención.',
        metric: 'Rebranding de marca',
        image: '/images/creators/torete-portrait.jpg',
        duration: '2:05',
      },
      {
        id: 't-izan',
        name: 'Izan Alonso',
        handle: '@izanalonso1',
        role: 'Fundador · Agencias Digitales & IA',
        quote: '«Pasamos de editar sin sistema a lanzar clases largas y miniaturas que disparan el CTR desde el día uno.»',
        fullStory:
          'Rediseñamos el empaque visual de sus tutoriales de negocio e IA, aplicando estructura de retención y derivación automática de piezas cortas para captación orgánica.',
        metric: 'CTR 9,2% en YouTube',
        image: '/images/creators/izan-avatar.jpg',
        duration: '2:15',
      },
      {
        id: 't-roger',
        name: 'Roger Blanco',
        handle: '@rogerblanco',
        role: 'Emprendedor · E-Commerce & Marca Personal',
        quote: '«Por fin el contenido orgánico acompaña y multiplica la autoridad de toda nuestra operación digital.»',
        fullStory:
          'Instalamos un sistema de piezas cortas y dirección visual sobria que convierte cada semana la atención orgánica en conversaciones de negocio cualificadas.',
        metric: '+38.000 €/mes orgánico',
        image: '/images/creators/roger-portrait.jpg',
        imagePosition: 'object-[48%_45%]',
        duration: '1:49',
      },
    ] as VideoTestimonial[],
  },

  step2: {
    badge: 'PASO 2 · ESCALA Y CONVERSIÓN',
    title: 'Multiplicar alcance, autoridad y ventas sin vivir editando.',
    subtitle:
      'Conectamos tu contenido largo en YouTube, tus piezas cortas diarias y la consultoría de marca en un solo motor que atrae y precalifica clientes cada semana.',
    growthCases: [
      {
        id: 'case-tino',
        author: 'Tino Mossu',
        category: 'Negocios & High-Ticket',
        avatar: '/images/creators/tino-avatar.jpg',
        headline: 'Sistema diario de Shorts y entrevistas largas superando +740K suscriptores y +1M en IG.',
        description:
          'Con una cadencia intensiva de contenido comercial y reportajes con empresarios, estructuramos edición ágil, hooks en los primeros 2 segundos y consistencia multiplataforma sin fricción.',
        beforeLabel: 'ANTES · RITMO IRREGULAR',
        beforeValue: '180K alcance base',
        midLabel: 'SISTEMA LARGO + CORTO',
        midValue: '30+ piezas/mes SLA 48h',
        afterLabel: 'ESCALA ACTUAL',
        afterValue: '+740K YT · +1M IG',
        timelineLabels: ['Auditoría', 'Mes 2 · Célula', 'Mes 4 · Tracción', 'Escala Masiva'],
        quote: '«Cuando tu edición tiene ritmo real y sale a tiempo cada semana, tu contenido deja de ser un gasto y se vuelve tu mejor canal comercial.»',
        quoteAuthor: 'Tino Mossu · Emprendedor & Creador',
        videoPreviewImage: '/images/creators/merkadiere-vid-2.jpg',
      },
      {
        id: 'case-roger',
        author: 'Roger Blanco',
        category: 'E-Commerce & Orgánico',
        avatar: '/images/creators/roger-portrait.jpg',
        headline: 'Contenido orgánico directo al grano que convierte espectadores en clientes.',
        description:
          'Transformamos su conocimiento técnico en Meta Ads y captación en piezas cortas de alta claridad visual, eliminando el ruido y generando demanda cualificada semanal para OrviaAds.',
        beforeLabel: 'ANTES · SIN ORGÁNICO',
        beforeValue: '100% prospección',
        midLabel: 'PIEZAS DE AUTORIDAD',
        midValue: '20 Shorts/mes optimizados',
        afterLabel: 'RESULTADO ORGÁNICO',
        afterValue: '+38.000 €/mes pipeline',
        timelineLabels: ['Mes 0', 'Mes 1', 'Mes 2', 'Mes 3'],
      },
    ] as GrowthCaseStudy[],
    contrastCase: {
      id: 'case-izan-contrast',
      author: 'Izan Alonso',
      category: 'Agencias & Negocios Digitales',
      avatar: '/images/creators/izan-avatar.jpg',
      headline: 'Cómo pasó de videos sin estructura a un sistema de YouTube + miniaturas que domina su nicho.',
      description:
        'Sin grabar más horas: cambiamos el enfoque hacia guiones de retención, diseño de miniaturas con intención clara y derivación de clips cortos pensados para convertir.',
      beforeBadge: 'Mucho esfuerzo, poca retención',
      beforePills: [
        { text: 'Editores lentos sin criterio', rotate: -4 },
        { text: 'Miniaturas sin contraste', rotate: 3 },
        { text: 'Intros lentas sin gancho', rotate: -2 },
        { text: 'Horas corrigiendo revisiones', rotate: 4 },
        { text: 'Vistas sin intención de compra', rotate: -3 },
      ],
      afterBadge: 'Claridad, ritmo y sistema Neverand',
      afterSteps: [
        {
          num: '01',
          title: 'Packaging y miniaturas de alto CTR',
          detail: 'Rediseñamos portadas, títulos y narrativa de entrada para multiplicar clics orgánicos.',
        },
        {
          num: '02',
          title: 'Célula de edición largo + corto',
          detail: 'Cada clase larga en YouTube se transforma además en decenas de Reels y Shorts con hook.',
        },
        {
          num: '03',
          title: 'Iteración semanal por retención real',
          detail: 'Medimos curvas de abandono y ajustamos pacing, motion y llamados a la acción cada semana.',
        },
      ],
      images: ['/images/creators/izan-vid-1.jpg', '/images/creators/izan-vid-2.jpg'],
      quote: '«El salto en calidad de miniaturas y ritmo de edición se notó desde el primer video publicado.»',
    } as ContrastCaseStudy,
  },

  productionLab: {
    pill: 'Neverand Lab',
    title: 'Producción, Edición & Dirección',
    period: 'Flujo 2026',
    cards: [
      {
        id: 'lab-1',
        label: 'Formato Largo & Vlogs',
        title: 'Estética cinematográfica como en Merkadiere',
        subtitle: 'Narrativa documental, color grading cálido/frío y ritmo que atrapa de principio a fin.',
        image: '/images/creators/merkadiere-vid-2.jpg',
      },
      {
        id: 'lab-2',
        label: 'Miniaturas & CTR',
        title: 'Packaging pensado para ganar el clic en YouTube',
        subtitle: 'Composición limpia, jerarquía inmediata y pruebas continuas como con Izan Alonso y Alekai.',
        image: '/images/creators/izan-vid-1.jpg',
      },
      {
        id: 'lab-3',
        label: 'Edición Short-Form',
        title: 'Hooks en 2 segundos para Reels, TikTok y Shorts',
        subtitle: 'Dinamismo, subtítulos de marca y sound design pensados para creadores de alto volumen.',
        image: '/images/creators/torete-real-vid-1.jpg',
      },
      {
        id: 'lab-4',
        label: 'Postproducción Senior',
        title: 'Suite dedicada de montaje, motion y color',
        subtitle: 'Procesos claros, entregas en 48h y dirección creativa que protege la voz de tu marca.',
        image: '/images/neverand/editing-suite.jpg',
      },
    ] as StudioLabCard[],
  },

  finalCta: {
    eyebrow: 'Agencia de Marketing & Contenido · Neverand Agency',
    title: '¿Listo para llevar tu marca y tu contenido al siguiente nivel?',
    buttonLabel: 'Aplicar',
    footnote: 'Escríbenos directo por WhatsApp y revisamos tu canal en menos de 24h.',
    thumbnails: [
      { image: '/images/creators/merkadiere-vid-3.jpg', label: 'MERKADIERE' },
      { image: '/images/creators/alekai-vid-1.jpg', label: 'ALEKAI' },
      { image: '/images/creators/izan-vid-1.jpg', label: 'IZAN ALONSO' },
      { image: '/images/creators/merkadiere-vid-2.jpg', label: 'MERKADIERE' },
      { image: '/images/creators/alekai-vid-3.jpg', label: 'ALEKAI' },
      { image: '/images/creators/izan-vid-3.jpg', label: 'IZAN ALONSO' },
      { image: '/images/creators/merkadiere-vid-1.jpg', label: 'MERKADIERE' },
      { image: '/images/creators/izan-vid-2.jpg', label: 'IZAN ALONSO' },
    ],
  },

  work: {
    label: 'Trabajos',
    title: 'Contenido real editado para retener.',
    subtitle:
      'Selección de piezas de YouTube y formato corto producidas junto a los creadores con los que trabajamos.',
    items: [
      {
        id: 'w-1',
        creator: 'Merkadiere',
        title: 'Así es crear una marca personal desde Rumania (Lock In)',
        format: 'youtube',
        formatLabel: 'YouTube · Largo',
        metric: '61% retención',
        image: '/images/creators/merkadiere-vid-3.jpg',
      },
      {
        id: 'w-2',
        creator: 'Izan Alonso',
        title: 'Cómo escalar una agencia digital con sistemas de IA',
        format: 'youtube',
        formatLabel: 'YouTube · Largo',
        metric: '9,2% CTR',
        image: '/images/creators/izan-vid-1.jpg',
      },
      {
        id: 'w-3',
        creator: 'Alekai',
        title: 'Guía definitiva de disciplina y enfoque diario',
        format: 'youtube',
        formatLabel: 'YouTube · Largo',
        metric: '+340K vistas',
        image: '/images/creators/alekai-vid-1.jpg',
      },
      {
        id: 'w-4',
        creator: 'Tino Mossu',
        title: 'Mentalidad comercial y cierre high-ticket en clips diarios',
        format: 'short',
        formatLabel: 'Reels & Shorts',
        metric: '+890K vistas',
        image: '/images/creators/tino-biz-1.jpg',
      },
      {
        id: 'w-5',
        creator: 'Torete',
        title: 'Bugatti Mistral al detalle — ritmo y diseño sonoro',
        format: 'short',
        formatLabel: 'Reels & TikTok',
        metric: '+520K vistas',
        image: '/images/creators/torete-real-vid-1.jpg',
      },
      {
        id: 'w-6',
        creator: 'Teo Tinivelli',
        title: 'Extractos de venta y objeciones en formato vertical',
        format: 'short',
        formatLabel: 'Shorts & Reels',
        metric: 'x3.1 retención',
        image: '/images/creators/teo-vid-1.jpg',
      },
    ] as WorkShowcaseItem[],
  },

  footer: {
    description:
      'Agencia de marketing digital, edición de video (formato largo y corto) y consultoría estratégica para creadores y marcas que convierten audiencia en negocio.',
    columns: [
      {
        title: 'Planes',
        links: [
          { label: 'Plan Esencial (Short-Form)', href: '#planes' },
          { label: 'Plan Escala (Largo + Corto)', href: '#planes' },
          { label: 'Plan Partner (Célula Full)', href: '#planes' },
          { label: 'Consultoría de Marca', href: '#transformacion' },
        ],
      },
      {
        title: 'Agencia',
        links: [
          { label: 'Inicio', href: '#inicio' },
          { label: 'El Mecanismo', href: '#sistema' },
          { label: 'Antes y Después', href: '#transformacion' },
          { label: 'Creadores', href: '#casos' },
        ],
      },
    ],
    socials: [
      { name: 'Instagram', href: 'https://instagram.com' },
      { name: 'YouTube', href: 'https://youtube.com' },
      { name: 'LinkedIn', href: 'https://linkedin.com' },
      { name: 'TikTok', href: 'https://tiktok.com' },
    ],
  },
};
