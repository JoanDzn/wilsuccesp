'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, Play, X, Pause, RotateCcw } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';
import { NeverandLogo } from './NeverandLogo';

interface HeroSectionProps {
  onOpenDiagnostic: () => void;
}

const SPEEDS = ['1.0×', '1.2×', '1.5×'] as const;

export function HeroSection({ onOpenDiagnostic }: HeroSectionProps) {
  const { hero } = NEVERAND_DATA;
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoModalOpen]);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#09090B] pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
    >
      {/* Fondo satinado minimalista en seda oscura + apertura lumínica de entrada */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="nv-enter-beam absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />
        <div
          className="nv-enter-glow absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 48% at 50% -6%, rgba(37, 99, 235, 0.16) 0%, rgba(12, 19, 36, 0.3) 42%, rgba(9, 9, 11, 0) 76%)',
          }}
        />
        <svg
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 w-full h-[540px] opacity-[0.16]"
        >
          <path
            d="M-80 420 C 260 260, 560 520, 920 340 C 1180 210, 1340 280, 1520 190"
            stroke="url(#nvSilk1)"
            strokeWidth="1.2"
            className="nv-draw-silk"
            style={{ '--nv-delay': '60ms' } as React.CSSProperties}
          />
          <path
            d="M-80 470 C 310 310, 620 560, 980 390 C 1220 275, 1370 330, 1520 250"
            stroke="url(#nvSilk2)"
            strokeWidth="1"
            className="nv-draw-silk"
            style={{ '--nv-delay': '180ms' } as React.CSSProperties}
          />
          <defs>
            <linearGradient id="nvSilk1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="35%" stopColor="#60A5FA" stopOpacity="0.65" />
              <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="nvSilk2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        {/* Línea de posicionamiento sobria */}
        <p
          className="nv-enter-up inline-flex items-center justify-center gap-2 text-[11px] sm:text-[13px] font-medium tracking-[0.02em] text-[#A1A6B4]"
          style={{ '--nv-delay': '90ms' } as React.CSSProperties}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" aria-hidden="true" />
          <span>{hero.eyebrow}</span>
        </p>

        {/* Titular H1 directo, tipográfico y monumental */}
        <h1
          className="nv-enter-hero mt-7 max-w-[900px] text-[38px] sm:text-[56px] lg:text-[68px] font-semibold tracking-[-0.045em] leading-[1.03] text-[#F5F6FA] text-balance"
          style={{ '--nv-delay': '170ms' } as React.CSSProperties}
        >
          {hero.headlineTop}
          <br className="hidden sm:inline" /> {hero.headlineMid}{' '}
          <span className="text-[#A1A6B4]">{hero.headlineMuted}</span>
        </h1>

        {/* Subtítulo limpio y escaneable */}
        <p
          className="nv-enter-up mt-7 max-w-[600px] text-[16px] sm:text-[18px] font-normal leading-[1.6] tracking-[-0.01em] text-[#A1A6B4]"
          style={{ '--nv-delay': '280ms' } as React.CSSProperties}
        >
          {hero.subtitle}
        </p>

        {/* Prueba social sobria en una sola línea (inspiración Consulting.com) */}
        <div
          className="nv-enter-up mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-[13px] text-[#A1A6B4]"
          style={{ '--nv-delay': '370ms' } as React.CSSProperties}
        >
          <div className="flex items-center -space-x-2">
            {hero.proofAvatars.map((src, i) => (
              <span
                key={src}
                className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-[#09090B] bg-[#191B24]"
              >
                <Image
                  src={src}
                  alt={`Creador cliente Neverand ${i + 1}`}
                  width={28}
                  height={28}
                  priority
                  className={`w-full h-full object-cover ${src.includes('roger-portrait') ? 'object-[48%_46%]' : 'object-top'}`}
                />
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[12px] sm:text-[13px] tabular-nums">
            {hero.credibilityItems.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={idx === 2 ? 'hidden sm:inline text-white/20' : 'text-white/20'}
                  >
                    |
                  </span>
                )}
                <span
                  className={
                    idx === 0
                      ? 'font-medium text-[#F5F6FA]'
                      : idx === 2
                        ? 'basis-full sm:basis-auto text-[#A1A6B4]'
                        : 'text-[#A1A6B4]'
                  }
                >
                  {item}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Acciones: CTA principal sólido azul + acción ghost minimalista al Showreel */}
        <div
          className="nv-enter-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
          style={{ '--nv-delay': '450ms' } as React.CSSProperties}
        >
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white px-8 py-4 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer"
          >
            <span>{hero.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(true);
              setVideoModalOpen(true);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-white/14 hover:border-white/30 bg-transparent hover:bg-white/[0.03] text-[#F5F6FA] px-7 py-4 text-[15px] font-normal tracking-[-0.01em] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-[#60A5FA] text-[#60A5FA]" />
            <span>{hero.secondaryCtaLabel}</span>
          </button>
        </div>

        {/* Tira tipográfica minimalista de creadores clientes */}
        <div className="mt-20 sm:mt-24 w-full pt-8 relative">
          <div
            aria-hidden="true"
            className="nv-enter-line absolute inset-x-0 top-0 h-px bg-white/8"
            style={{ '--nv-delay': '520ms' } as React.CSSProperties}
          />
          <div
            className="nv-enter-up"
            style={{ '--nv-delay': '560ms' } as React.CSSProperties}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#717787]">
              Creadores y marcas con los que hemos trabajado
            </p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-11 gap-y-3">
              {hero.clientNames.map((client) => (
                <li
                  key={client}
                  className="text-[14px] sm:text-[15px] font-medium tracking-[-0.02em] text-[#A1A6B4]/85 hover:text-[#F5F6FA] transition-colors"
                >
                  {client}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modal limpio de presentación VSL bajo demanda (mantiene el Hero 100% despejado) */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Presentación del sistema Neverand Agency"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[820px] rounded-[24px] bg-[#111218] border border-white/12 p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-2">
                <NeverandLogo variant="dark" size="sm" showText={false} />
                <span className="text-[12px] font-medium text-[#A1A6B4]">
                  {hero.vslHeadline}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Cerrar presentación"
                className="w-8 h-8 rounded-full border border-white/12 text-[#F5F6FA] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[#09090B]">
              <Image
                src={hero.vslImage}
                alt="Presentación del sistema Neverand Agency"
                fill
                sizes="820px"
                className="object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7 text-left">
                <div className="flex justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/90 px-3 py-1 text-[11px] font-medium text-white tabular-nums">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                    {isPlaying ? `Reproduciendo · ${SPEEDS[speedIdx]}` : 'En pausa'}
                  </span>
                </div>

                <div className="max-w-[520px] rounded-2xl bg-[#09090B]/88 border border-white/10 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#60A5FA]">
                    Sistema Neverand · 90 días
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#F5F6FA]/90">
                    <li>• Semana 1–2: Auditoría de posicionamiento, línea visual y perfil embudo.</li>
                    <li>• Semana 3–6: Célula dedicada (YouTube largo + 20–30 piezas cortas/mes).</li>
                    <li>• Semana 7–12: Iteración por retención, CTR y flujo constante de clientes.</li>
                  </ul>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-[#09090B]/90 border border-white/10 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pausar presentación' : 'Reanudar presentación'}
                    className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#3B82F6]"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-white" />
                    ) : (
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    )}
                  </button>
                  <div className="flex-1 h-1 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full w-2/5 rounded-full bg-[#3B82F6]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSpeedIdx((prev) => (prev + 1) % SPEEDS.length)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A1A6B4] hover:text-white tabular-nums cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{SPEEDS[speedIdx]}</span>
                  </button>
                  <span className="text-[11px] text-[#717787] tabular-nums">{hero.vslDuration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
