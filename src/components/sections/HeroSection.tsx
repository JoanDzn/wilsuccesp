'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Tag } from '@/components/ui/Tag';
import { HeroWavesCanvas } from '@/components/ui/HeroWavesCanvas';
import { motion } from 'framer-motion';
import {
  Film,
  Video,
  Sliders,
  Layers,
  Wand2,
  Palette,
  Music,
  Play,
  Pause,
  Activity,
  CheckCircle2,
  ArrowDown,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [isPlayingShowreel, setIsPlayingShowreel] = useState(false);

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
    <>
      {/* 1. SECCIÓN HEADER/HERO 100% DE PANTALLA — ESTILO OLIVER LATTA (extraweg - Imagen 1) */}
      <section className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 lg:p-16 overflow-hidden">
        {/* Fondo animado de olas sedosas con un poquito de color de lujo */}
        <HeroWavesCanvas />

        {/* Luz ambiental y gradientes de fondo minimalistas */}
        <div
          className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[800px] h-[380px] bg-gradient-to-r from-[#2D726D]/20 via-[#e2a868]/10 to-transparent blur-[140px] pointer-events-none rounded-full"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[320px] h-[320px] bg-[#2D726D]/10 blur-[120px] pointer-events-none rounded-full"
          aria-hidden="true"
        />

        {/* Espaciador superior para compensar el header flotante fijo */}
        <div className="h-16 sm:h-20" />

        {/* Marca principal 'wilsuccesp' movida un poco más al centro y con tamaño reducido en un 25% */}
        <div className="my-auto z-10 flex items-center justify-start max-w-6xl pl-6 sm:pl-16 lg:pl-28 xl:pl-36">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="select-none text-left"
          >
            <h1 className="text-5xl sm:text-7xl lg:text-[6rem] font-black lowercase tracking-tight text-main leading-none">
              wilsuccesp
            </h1>
          </motion.div>
        </div>

        {/* Pie inferior del Hero 100% — Redes Sociales abajo a la derecha */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 flex items-end justify-between w-full pt-6 border-t border-white/5"
        >
          {/* Indicador discreto para hacer scroll hacia abajo */}
          <a
            href="#showreel-section"
            aria-label="Desplazarse hacia el showreel audiovisual"
            className="group flex items-center gap-2 text-xs uppercase tracking-widest text-muted hover:text-main transition-colors"
          >
            <span>scroll</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
          </a>

          {/* Redes sociales en la esquina inferior derecha del hero 100% */}
          <div className="flex items-center gap-6 sm:gap-8 select-none">
            {PORTFOLIO_DATA.socials
              .filter((social) => social.name !== 'Email')
              .map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm uppercase tracking-widest font-medium text-muted hover:text-[#49b5ae] transition-colors"
                >
                  {social.name}
                </a>
              ))}
          </div>
        </motion.div>
      </section>

      {/* 2. SECCIÓN DE SHOWREEL Y HERRAMIENTAS ("lo de la segunda imagen un poco más abajo") */}
      <section id="showreel-section" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        {/* Titular cinematográfico que introduce el Showreel */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-main max-w-4xl mx-auto mb-6 leading-[1.08]"
        >
          Historias visuales de{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#49b5ae] via-[#75d4ce] to-[#e2a868]">
            nivel cinematográfico.
          </span>
        </motion.h2>

        {/* Subtítulo descriptivo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-base sm:text-lg text-muted max-w-2xl mx-auto mb-14 leading-relaxed"
        >
          {PORTFOLIO_DATA.personal.heroSubtext}
        </motion.p>

        {/* Módulo Interactivo de Showreel Audiovisual de Lujo */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-20 rounded-3xl bg-[#16171c] border border-white/10 overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]"
        >
          {/* Barra superior de estudio de video */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#121317] border-b border-white/10 text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-500/15 border border-red-500/30 text-red-400 font-semibold tracking-wider text-[11px]">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>REC • 4K HDR</span>
              </div>
              <span className="hidden sm:inline-block text-[#6b6e78]">|</span>
              <span className="text-[#a1a3a8] font-mono tracking-widest text-[11px]">
                00:01:24:18 / 00:02:45:00
              </span>
            </div>

            <div className="flex items-center gap-3 text-[#a1a3a8]">
              <span className="hidden sm:inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                REC.709 • DAVINCI GRADED
              </span>
              <div className="flex items-center gap-1.5 text-[#49b5ae]">
                <Activity className="w-3.5 h-3.5" />
                <span className="font-semibold text-[11px]">60 FPS PRO</span>
              </div>
            </div>
          </div>

          {/* Área de Visualización Audiovisual (Simulador de Showreel Interactivo) */}
          <div className="relative p-6 sm:p-12 flex flex-col items-center justify-center min-h-[260px] sm:min-h-[300px] bg-gradient-to-b from-transparent to-[#101115]/80">
            {/* Ondas sonoras animadas en fondo */}
            <div className="absolute inset-x-8 bottom-6 flex items-end justify-between gap-1.5 opacity-25 pointer-events-none h-16">
              {[40, 65, 30, 85, 90, 45, 60, 75, 50, 95, 70, 40, 80, 55, 65, 85, 35, 70, 90, 60].map(
                (h, idx) => (
                  <div
                    key={idx}
                    className="w-full rounded-t bg-gradient-to-t from-[#2D726D] to-[#e2a868] transition-all duration-300"
                    style={{
                      height: isPlayingShowreel ? `${Math.max(20, (h * (idx % 3 + 1)) % 100)}%` : `${h}%`,
                    }}
                  />
                )
              )}
            </div>

            {/* Contenido principal de la tarjeta de Showreel */}
            <div className="relative z-10 text-center max-w-lg">
              <button
                onClick={() => setIsPlayingShowreel(!isPlayingShowreel)}
                aria-label={isPlayingShowreel ? 'Pausar Showreel' : 'Reproducir Showreel'}
                className="group w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#2D726D] to-[#1e4643] text-white flex items-center justify-center mx-auto mb-5 border border-white/25 shadow-[0_0_35px_-5px_rgba(45,114,109,0.7)] hover:scale-105 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
              >
                {isPlayingShowreel ? (
                  <Pause className="w-7 h-7 sm:w-8 sm:h-8" />
                ) : (
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 translate-x-0.5" />
                )}
              </button>

              <h3 className="text-lg sm:text-xl font-bold text-main mb-2">
                {isPlayingShowreel
                  ? 'Showreel 2026 • Reproduciendo Montaje & Color'
                  : 'Showreel 2026 • Commercials, Color Grading & Motion Design'}
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                {isPlayingShowreel
                  ? 'Sincronización milimétrica, diseño sonoro envolvente y etalonaje de lujo.'
                  : 'Haz clic para previsualizar el montaje de campañas globales, documentales y piezas de alto impacto.'}
              </p>
            </div>
          </div>

          {/* Barra inferior de créditos creativos de la tarjeta */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#121317] border-t border-white/10 text-xs text-muted">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#49b5ae]" />
                <span>Edición No Lineal 4K</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e2a868]" />
                <span>Etalonaje Cinemático</span>
              </div>
            </div>
            <div className="text-subtle">
              Disponible para proyectos publicitarios & corporativos
            </div>
          </div>
        </motion.div>

        {/* Barra de Herramientas creativas y postproducción minimalista */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pt-8 border-t border-white/10"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-widest text-subtle mb-6 font-semibold">
            Herramientas Creativas & Postproducción
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {PORTFOLIO_DATA.primaryTechStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <Tag icon={getTechIcon(tech.name)} variant="default">
                  {tech.name}
                </Tag>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
};
