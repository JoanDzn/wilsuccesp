'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Button } from '@/components/ui/Button';
import { Tag } from '@/components/ui/Tag';
import { motion } from 'framer-motion';
import {
  Film,
  Video,
  Sliders,
  Layers,
  Sparkles,
  Wand2,
  Palette,
  Music,
  ArrowDown,
  ArrowRight,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const getTechIcon = (name: string) => {
    if (name.includes('Premiere') || name.includes('Final Cut')) return <Film className="w-4 h-4 text-[#49b5ae]" />;
    if (name.includes('After') || name.includes('Motion')) return <Wand2 className="w-4 h-4 text-[#e2a868]" />;
    if (name.includes('DaVinci') || name.includes('Color')) return <Sliders className="w-4 h-4 text-[#49b5ae]" />;
    if (name.includes('Cinema') || name.includes('Blender') || name.includes('3D')) return <Video className="w-4 h-4 text-[#e2a868]" />;
    if (name.includes('Figma') || name.includes('UI/UX')) return <Layers className="w-4 h-4 text-[#49b5ae]" />;
    if (name.includes('Sound') || name.includes('Audio')) return <Music className="w-4 h-4 text-[#e2a868]" />;
    return <Palette className="w-4 h-4 text-[#49b5ae]" />;
  };

  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-48 pb-20 sm:pb-28 lg:pb-36 overflow-hidden">
      {/* Luz ambiental y gradientes de fondo inspirados en tecnología de lujo */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[350px] bg-gradient-to-r from-[#2D726D]/20 via-[#e2a868]/10 to-transparent blur-[130px] pointer-events-none rounded-full"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-[#2D726D]/10 blur-[100px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Insignias de encabezado al estilo de image_0.png */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10 text-xs sm:text-sm text-[#a1a3a8]"
        >
          <span>Diseñador Visual y experto en</span>
          <span className="px-3 py-1 rounded-full bg-[#1e2026] text-[#F4F1EA] border border-white/10 font-semibold shadow-sm">
            Edición de Video & UI/UX
          </span>
          <span>con más de</span>
          <span className="px-3 py-1 rounded-full bg-[#2D726D]/20 text-[#49b5ae] border border-[#2D726D]/30 font-semibold">
            {PORTFOLIO_DATA.personal.experienceYears} años
          </span>
          <span>de experiencia audiovisual y creativa.</span>
        </motion.div>

        {/* Declaración audaz y centrada */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.2] sm:leading-[1.18] text-[#F4F1EA] max-w-4xl mx-auto mb-6 sm:mb-8"
        >
          &ldquo;Como Diseñador y Editor de Video Senior de primer nivel,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4F1EA] via-[#49b5ae] to-[#e2a868]">
            creo experiencias visuales cinematográficas y piezas de alto rendimiento
          </span>{' '}
          que cautivan audiencias. Con una sólida base en UI/UX y ritmo narrativo, mis piezas audiovisuales transforman
          conceptos complejos en obras memorables.&rdquo;
        </motion.h1>

        {/* Bloque de texto secundario opcional */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base lg:text-lg text-[#a1a3a8] max-w-2xl mx-auto mb-10 sm:mb-12 font-normal leading-relaxed"
        >
          {PORTFOLIO_DATA.personal.heroSubtext}
        </motion.p>

        {/* Botones de acción principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14 sm:mb-16"
        >
          <Button href="#contact" size="lg" icon={<Sparkles className="w-4 h-4" />}>
            {PORTFOLIO_DATA.personal.ctaText}
          </Button>
          <Button
            href="#projects"
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explorar Proyectos y Videos
          </Button>
        </motion.div>

        {/* Barra de Herramientas creativas y postproducción */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-8 border-t border-white/10"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#6b6e78] mb-5 font-semibold">
            Herramientas Creativas & Postproducción
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {PORTFOLIO_DATA.primaryTechStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              >
                <Tag icon={getTechIcon(tech.name)} variant="default">
                  {tech.name}
                </Tag>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Indicador suave de desplazamiento */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
        <a
          href="#experience"
          aria-label="Desplazarse a experiencia"
          className="p-2 rounded-full border border-white/10 hover:border-white/30 text-[#F4F1EA] transition-colors"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
