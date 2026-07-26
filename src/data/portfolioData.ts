export interface Metric {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  dateRange: string;
  description: string;
  keyMetric: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  metrics: {
    engagement?: string;
    satisfaction?: string;
    conversion?: string;
    usability?: string;
    retention?: string;
  };
  artType: 'waveform' | '3d-mesh' | 'cyber-ring' | 'aurora';
  featured: boolean;
}

export interface Testimonial {
  id: string;
  company: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  category: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Wilson Alvarado',
    brandName: 'Wilsuccesp',
    title: 'Diseñador Visual & Editor de Video Senior',
    experienceYears: '10+',
    location: 'Global / Remoto',
    heroIntro:
      'Como Diseñador y Editor de Video Senior de primer nivel, creo experiencias visuales cinematográficas y piezas de alto rendimiento que cautivan audiencias. Con una sólida base en UI/UX y ritmo narrativo, mis piezas audiovisuales transforman conceptos complejos en obras memorables.',
    heroSubtext:
      'Con más de una década de experiencia dirigiendo producciones audiovisuales, edición de video comercial, motion graphics y diseño de interfaces para marcas tecnológicas de lujo y estudios creativos líderes.',
    ctaText: 'Agendar Llamada',
    ctaUrl: '#contact',
    email: 'contacto@wilsuccesp.com',
  },

  socials: [
    { name: 'LinkedIn', url: 'https://linkedin.com/in/wilsuccesp', icon: 'Linkedin' },
    { name: 'GitHub', url: 'https://github.com/wilsuccesp', icon: 'Github' },
    { name: 'Twitter', url: 'https://twitter.com/wilsuccesp', icon: 'Twitter' },
    { name: 'Email', url: 'mailto:contacto@wilsuccesp.com', icon: 'Mail' },
  ] as SocialLink[],

  navLinks: [
    { label: 'Work', href: '#projects' },
    { label: 'Expertise', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Blog', href: '#blog' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],

  primaryTechStack: [
    { name: 'Premiere Pro', category: 'Video Editing' },
    { name: 'After Effects', category: 'Motion Graphics' },
    { name: 'DaVinci Resolve', category: 'Color Grading' },
    { name: 'Cinema 4D', category: '3D & VFX' },
    { name: 'Figma', category: 'UI/UX Design' },
    { name: 'Final Cut Pro', category: 'Editing' },
    { name: 'Sound Design', category: 'Audio' },
    { name: 'Blender', category: '3D Design' },
    { name: 'Illustrator', category: 'Vector Art' },
    { name: 'Photoshop', category: 'Visual Retouch' },
  ],

  experiences: [
    {
      id: 'exp-1',
      role: 'Lead Video Editor & Motion Designer',
      company: 'Geonode',
      location: 'San Francisco, CA / Remoto',
      dateRange: 'Jan 2020 – Jan 2023',
      description:
        'Dirigí la producción audiovisual y la identidad gráfica en video para el lanzamiento de suites corporativas de alta tecnología. Creación de piezas de marca cinematográficas, motion graphics en 3D y edición al ritmo del diseño sonoro.',
      keyMetric: 'Aumento de la retención de audiencia en un 35% y más de 2.5M de reproducciones en campañas',
    },
    {
      id: 'exp-2',
      role: 'Senior Creative Designer & Video Editor',
      company: 'Truly',
      location: 'Nueva York, NY / Remoto',
      dateRange: 'Jan 2018 – Jan 2020',
      description:
        'Diseñé sistemas visuales y dirigí la edición de piezas publicitarias comerciales para redes sociales, documentales corporativos y presentaciones de producto de alta fidelidad.',
      keyMetric: 'Incremento del 45% en la tasa de finalización (completion rate) de videos promocionales',
    },
    {
      id: 'exp-3',
      role: 'Creative Director & Founder',
      company: 'Wilsuccesp Studio',
      location: 'Global',
      dateRange: 'Jun 2016 – Presente',
      description:
        'Dirección creativa, edición de video publicitario de nivel cinematográfico y consultoría de diseño visual para firmas tecnológicas de lujo, creadores de contenido líderes y agencias internacionales.',
      keyMetric: 'Más de 150 proyectos audiovisuales entregados con un 98% de satisfacción y viralidad',
    },
    {
      id: 'exp-4',
      role: 'Lead UI/UX & Video Specialist',
      company: 'BrandingEsq',
      location: 'Austin, TX',
      dateRange: 'May 2013 – May 2016',
      description:
        'Creación de piezas de video interactivo e integración de dirección de arte visual para campañas corporativas y plataformas digitales institucionales.',
      keyMetric: 'Mejora del 40% en conversión comercial mediante storytelling en video de precisión',
    },
  ] as ExperienceItem[],

  skills: [
    'Video Editing',
    'Motion Graphics',
    'Color Grading',
    'Sound Design',
    'UI Design',
    'UX Design',
    'Product Design',
    'Art Direction',
    'Visual Storytelling',
    'Commercial Editing',
    'Brand Films',
    'Adobe Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Cinema 4D & 3D VFX',
    'Figma & Design Systems',
    'Typography & Rhythm',
    'Creative Direction',
    'Workshops',
    'Mentoring',
    '+ More',
  ],

  caseStudies: [
    {
      id: 'case-1',
      title: 'Campaña Audiovisual para Lanzamiento de E-Commerce',
      category: 'Commercial Film & Motion Graphics / Luxury Retail',
      description:
        'Edición cinemática y motion graphics 3D para la presentación global de una marca de e-commerce de alta gama, enfocándonos en un ritmo visual dinámico y corrección de color de lujo.',
      metrics: {
        engagement: '88%',
        satisfaction: '4.9★',
        usability: '94%',
        retention: '78%',
        conversion: '28%',
      },
      artType: 'waveform',
      featured: true,
    },
    {
      id: 'case-2',
      title: 'Rebranding Audiovisual & Serie Documental Tech',
      category: 'Brand Film & Color Grading / HealthTech',
      description:
        'Dirección de postproducción, diseño sonoro envolvente y edición narrativa de una serie documental de 4 episodios sobre innovación biométrica, capturando la esencia de la marca.',
      metrics: {
        conversion: '22%',
        satisfaction: '4.8★',
        engagement: '92%',
        usability: '95%',
        retention: '84%',
      },
      artType: '3d-mesh',
      featured: true,
    },
    {
      id: 'case-3',
      title: 'Identidad Visual & Showreel Animado Corporativo',
      category: 'Motion Systems & Explainer Video / Enterprise',
      description:
        'Creación de un paquete de gráficos en movimiento (motion pack) e identidad audiovisual interactiva para optimizar la comunicación corporativa y presentaciones ejecutivas.',
      metrics: {
        conversion: '30%',
        satisfaction: '96%',
        engagement: '91%',
        usability: '98%',
        retention: '89%',
      },
      artType: 'cyber-ring',
      featured: true,
    },
    {
      id: 'case-4',
      title: 'Piezas Comerciales de Alta Tasa de Conversión para SaaS',
      category: 'Social Advertising & Visual FX / AI Tech',
      description:
        'Edición ágil con transiciones dinámicas, diseño sonoro espacial y efectos visuales para campañas publicitarias digitales que posicionan marcas tecnológicas de vanguardia.',
      metrics: {
        engagement: '94%',
        satisfaction: '4.9★',
        conversion: '35%',
        usability: '96%',
        retention: '91%',
      },
      artType: 'aurora',
      featured: true,
    },
  ] as CaseStudy[],

  testimonials: [
    {
      id: 'test-1',
      company: 'PerkUp',
      quote: 'Su sentido del ritmo en la edición y la calidad cinematográfica que imprime a cada pieza audiovisual superan siempre nuestras expectativas.',
      author: 'Goran Vance',
      role: 'VP of Marketing & Creative',
    },
    {
      id: 'test-2',
      company: 'Stripe Partner Suite',
      quote: 'Recomiendo a Wilson de todo corazón. Sus piezas de video y motion graphics elevaron la narrativa visual de nuestra marca a un estándar de lujo.',
      author: 'Elena Rostova',
      role: 'Director of Brand Studio',
    },
    {
      id: 'test-3',
      company: 'ISMS Connect',
      quote: 'Fue un absoluto placer trabajar con Wilson. Transformó conceptos técnicos complejos en un video de presentación dinámico, claro y cautivador.',
      author: 'Marcus Thorne',
      role: 'Head of Communications',
    },
    {
      id: 'test-4',
      company: 'FLYR Hospitality',
      quote: 'Su capacidad para unir dirección de arte visual de lujo con una edición de video de precisión milimétrica es realmente excepcional.',
      author: 'Sarah Jenkins',
      role: 'Creative Director',
    },
  ] as Testimonial[],

  faqs: [
    {
      id: 'faq-1',
      question: '¿Qué diferencia a tu enfoque como Diseñador Visual y Editor de Video Senior?',
      answer:
        'Combino una sólida formación en diseño visual y arquitectura de interfaces (UI/UX) con más de una década de experiencia en edición audiovisual, color grading y motion graphics. Esto me permite no solo editar videos con un ritmo perfecto, sino construir experiencias visuales coherentes y de grado cinematográfico que respaldan la estrategia comercial de tu marca.',
    },
    {
      id: 'faq-2',
      question: '¿Con qué herramientas y plataformas creativas trabajas habitualmente?',
      answer:
        'Domino Adobe Premiere Pro, After Effects y DaVinci Resolve para postproducción y etalonaje, complementado con Cinema 4D y Blender para 3D/VFX, además de Figma e Illustrator para sistemas de diseño visual e interfaces.',
    },
    {
      id: 'faq-3',
      question: '¿Cómo garantizas un ritmo narrativo eficaz y alta retención de audiencia?',
      answer:
        'Aplico principios narrativos clásicos junto con técnicas avanzadas de diseño sonoro envolvente (sound design), transiciones orgánicas motivadas por la acción y corrección de color emotiva. Cada corte está pensado milimétricamente para mantener al espectador cautivado hasta el segundo final.',
    },
    {
      id: 'faq-4',
      question: '¿Cuál es el proceso para iniciar una nueva producción o proyecto de video?',
      answer:
        'Iniciamos con una sesión de dirección creativa para entender los objetivos estratégicos y el tono de marca. Luego desarrollamos el guion visual, storyboard y moodboard de color, procediendo al montaje, motion graphics, diseño de sonido y mastering final en 4K.',
    },
  ] as FaqItem[],

  blogPosts: [
    {
      id: 'blog-1',
      title: 'El Ritmo Oculto: Cómo el Diseño Sonoro y la Edición Transforman un Video Comercial',
      date: '18 Jul 2026',
      readTime: '6 min de lectura',
      excerpt:
        'Análisis técnico de cómo la sincronización milimétrica entre frecuencias de audio y cortes visuales aumenta la tasa de finalización en campañas publicitarias.',
      category: 'Edición Audiovisual',
    },
    {
      id: 'blog-2',
      title: 'Color Grading de Lujo: Emulación Cinemática en DaVinci Resolve para Marcas Tech',
      date: '05 Jun 2026',
      readTime: '8 min de lectura',
      excerpt:
        'El secreto de los estudios líderes: curvas de contraste tonal, manejo de luces especulares y paletas cálidas apagadas inspiradas en el cine moderno.',
      category: 'Color & Estética',
    },
    {
      id: 'blog-3',
      title: 'Sistemas de Motion Graphics Modulares: De Figma a After Effects',
      date: '21 May 2026',
      readTime: '5 min de lectura',
      excerpt:
        'Cómo crear bibliotecas visuales reutilizables e intros animadas para estandarizar la identidad audiovisual en empresas y agencias creativas.',
      category: 'Motion Design',
    },
  ] as BlogPost[],
};
