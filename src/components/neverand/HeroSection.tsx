'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, X, Pause, RotateCcw } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl } from '@/data/neverandData';
import { NeverandLogo } from './NeverandLogo';
import { OrganicUnderline } from './VisualPrimitives';
import type { HeroMotionFrame } from './NvMountainScene';

const NvMountainScene = dynamic(
  () => import('./NvMountainScene').then((mod) => mod.NvMountainScene),
  { ssr: false }
);

const SPEEDS = ['1.0×', '1.2×', '1.5×'] as const;
const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

interface HeroSectionProps {
  onRevealDone?: () => void;
}

export function HeroSection({ onRevealDone }: HeroSectionProps) {
  const { hero } = NEVERAND_DATA;
  const prefersReducedMotion = useReducedMotion();

  const [sceneReady, setSceneReady] = useState(false);
  const [revealDone, setRevealDone] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);

  // Refs directas para actualizar la entrada en el mismo frame RAF que el WebGL (0 re-renders)
  const textStageRef = useRef<HTMLDivElement>(null);
  const badgeLayerRef = useRef<HTMLDivElement>(null);
  const subtitleLayerRef = useRef<HTMLParagraphElement>(null);
  const backMountainHostRef = useRef<HTMLDivElement>(null);
  const frontMountainHostRef = useRef<HTMLDivElement>(null);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleRevealComplete = useCallback(() => {
    setRevealDone(true);
  }, []);

  // Sincronizado con la animación inicial y el scroll:
  // Al scrollear bajan con relación exacta de paralaje 0.5 (montaña frontal) : 1.7 (texto escondiéndose detrás) : 2.5 (montaña del fondo).
  const handleMotionFrame = useCallback(
    ({ revealProgress, scrollPx }: HeroMotionFrame) => {
      if (prefersReducedMotion) return;

      const remaining = 1 - revealProgress;
      const baseScrollShift = scrollPx * 0.36;
      const frontScrollY = baseScrollShift * 0.5;
      const textScrollY = baseScrollShift * 1.7;
      const backScrollY = baseScrollShift * 2.5;

      if (frontMountainHostRef.current) {
        frontMountainHostRef.current.style.transform =
          frontScrollY > 0.1 ? `translate3d(0px, ${frontScrollY.toFixed(2)}px, 0px)` : 'none';
      }

      if (backMountainHostRef.current) {
        backMountainHostRef.current.style.transform =
          backScrollY > 0.1 ? `translate3d(0px, ${backScrollY.toFixed(2)}px, 0px)` : 'none';
      }

      if (textStageRef.current) {
        if (remaining <= 0.0005) {
          textStageRef.current.style.visibility = 'visible';
          textStageRef.current.style.transform =
            textScrollY > 0.1 ? `translate3d(0px, ${textScrollY.toFixed(2)}px, 0px)` : 'none';
          textStageRef.current.style.opacity = '1';
          textStageRef.current.style.filter = 'none';
        } else {
          // Oculto al 100% durante el inicio del difuminado largo del preloader
          const textOpacity = Math.max(0, Math.min(1, (revealProgress - 0.3) / 0.52));
          const ty = remaining * 250 + textScrollY;
          const rotX = remaining * 10;
          const sc = 0.92 + revealProgress * 0.08;
          const blurPx = remaining * 3.5;

          textStageRef.current.style.visibility = textOpacity > 0.005 ? 'visible' : 'hidden';
          textStageRef.current.style.transform = `perspective(1150px) translate3d(0px, ${ty.toFixed(2)}px, 0px) rotateX(${rotX.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          textStageRef.current.style.opacity = textOpacity.toFixed(3);
          textStageRef.current.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        }
      }

      if (badgeLayerRef.current) {
        badgeLayerRef.current.style.transform =
          remaining <= 0.0005 ? 'none' : `translate3d(0px, ${(remaining * 42).toFixed(2)}px, 0px)`;
      }

      if (subtitleLayerRef.current) {
        subtitleLayerRef.current.style.transform =
          remaining <= 0.0005 ? 'none' : `translate3d(0px, ${(remaining * 68).toFixed(2)}px, 0px)`;
      }
    },
    [prefersReducedMotion]
  );

  // Bloquea el scroll hasta que la montaña 3D esté cargada y renderizada al 100%
  useEffect(() => {
    if (sceneReady) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const safetyTimer = window.setTimeout(() => {
      setSceneReady(true);
      setRevealDone(true);
    }, 5000);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(safetyTimer);
    };
  }, [sceneReady]);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoModalOpen]);

  const showCtas = Boolean(prefersReducedMotion || revealDone);

  // Si se activa movimiento reducido o fallback sin WebGL, asegurar visibilidad del texto
  useEffect(() => {
    if (!prefersReducedMotion && !revealDone) return;
    if (prefersReducedMotion && textStageRef.current) {
      textStageRef.current.style.visibility = 'visible';
      textStageRef.current.style.opacity = '1';
      textStageRef.current.style.transform = 'none';
      textStageRef.current.style.filter = 'none';
    }
  }, [prefersReducedMotion, revealDone]);

  useEffect(() => {
    if (showCtas) {
      onRevealDone?.();
    }
  }, [showCtas, onRevealDone]);

  return (
    <>
      {/* Pantalla de carga minimalista: solo el logo con difuminado largo y suave hacia la montaña */}
      <AnimatePresence>
        {!sceneReady && (
          <motion.div
            key="nv-3d-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
            aria-label="Cargando Neverand Agency"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFFFFF] pointer-events-none"
          >
            <NeverandLogo variant="light" size="lg" showText={false} decorative />
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="inicio"
        className="relative h-[100svh] min-h-[680px] w-full overflow-hidden"
        style={{ background: 'var(--nv-hero-studio)' }}
      >
        {/* CAPA 1 (z-[5]): Segunda cordillera 3D lejana, más clara y lenta, DETRÁS del texto */}
        <div
          ref={backMountainHostRef}
          aria-hidden="true"
          className="absolute inset-0 z-[5] w-full h-full pointer-events-none select-none opacity-65 will-change-transform"
        />

        {/* CAPA 2 (z-10): Texto 2D emergiendo desde abajo POR EN MEDIO de ambas montañas 3D */}
        <div className="absolute inset-x-0 top-[13.8%] sm:top-[max(108px,calc(47svh-270px))] lg:top-[max(108px,calc(48.5svh-280px))] z-10 flex flex-col items-center text-center px-5 sm:px-8 pointer-events-none">
          <div
            ref={textStageRef}
            style={{ transformStyle: 'preserve-3d' }}
            className={`w-full max-w-[1320px] mx-auto flex flex-col items-center will-change-transform ${
              showCtas ? '' : 'opacity-0 invisible'
            }`}
          >
            {/* 1. Badge superior de prueba social (plano Z adelantado dentro del texto) */}
            <div
              ref={badgeLayerRef}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[12px] sm:text-[13px] text-[var(--nv-ink-2)] will-change-transform"
            >
              <div className="flex items-center -space-x-2 shrink-0">
                {hero.proofAvatars.map((src, i) => (
                  <span
                    key={src}
                    className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-white bg-[var(--nv-tile)]"
                  >
                    <Image
                      src={src}
                      alt={`Creador cliente Neverand ${i + 1}`}
                      width={28}
                      height={28}
                      priority
                      className={`w-full h-full object-cover ${
                        src.includes('roger-portrait') ? 'object-[48%_46%]' : 'object-top'
                      }`}
                    />
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center text-center gap-x-2.5 sm:gap-x-3 gap-y-0.5 tabular-nums">
                {hero.credibilityItems.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className={
                          idx === 2
                            ? 'hidden sm:inline text-[var(--nv-line-strong)]'
                            : 'text-[var(--nv-line-strong)]'
                        }
                      >
                        |
                      </span>
                    )}
                    <span
                      className={
                        idx === 0
                          ? 'font-medium text-[#111111]'
                          : idx === 2
                            ? 'basis-full sm:basis-auto text-[#4B5563]'
                            : 'text-[#4B5563]'
                      }
                    >
                      {item}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 2. Titular H1 2D grande con doble subrayado azul pegado en "la estrategia sí." */}
            <h1
              className="mt-4 sm:mt-5 w-full font-extrabold tracking-[-0.042em] leading-[1.04] text-[#111111] text-[clamp(2.25rem,5.0vw,4.95rem)] select-none"
              style={{
                textShadow:
                  '0 18px 38px rgba(15, 23, 42, 0.1), 0 2px 6px rgba(15, 23, 42, 0.04)',
              }}
            >
              <span className="block">{hero.headlineTop}</span>
              <span className="block">
                La autoridad y{' '}
                <span className="relative inline-block">
                  la estrategia sí.
                  <OrganicUnderline className="absolute left-0 right-0 -bottom-[4px] sm:-bottom-[6px] h-[11px] sm:h-[15px]" />
                </span>
              </span>
            </h1>

            {/* 3. Subtítulo */}
            <p
              ref={subtitleLayerRef}
              className="mt-5 sm:mt-6 max-w-[560px] 2xl:max-w-[660px] text-[15px] sm:text-[17px] 2xl:text-[19px] font-normal leading-[1.55] tracking-[-0.012em] text-[#4B5563] will-change-transform"
            >
              {hero.subtitle}
            </p>
          </div>
        </div>

        {/* CAPA 3 (z-20): Montaña frontal "Nv" 3D DELANTE del texto */}
        <div
          ref={frontMountainHostRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 w-full h-full pointer-events-none select-none will-change-transform"
        />

        {/* Controlador WebGL sincronizado para ambas cordilleras 3D (trasera y frontal) */}
        <NvMountainScene
          backContainerRef={backMountainHostRef}
          frontContainerRef={frontMountainHostRef}
          onReady={handleReady}
          onRevealComplete={handleRevealComplete}
          onMotionFrame={handleMotionFrame}
        />

        {/* Calado / difuminado inferior amplio hacia el blanco puro de las siguientes secciones (sin línea divisoria) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-44 sm:h-56 lg:h-64"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 34%, rgba(255,255,255,0.68) 70%, #ffffff 100%)',
          }}
        />

        {/* CAPA 3 (z-30): Botones CTA al frente inferior */}
        <div className="absolute inset-x-0 bottom-[7%] sm:bottom-[8.5%] lg:bottom-[9%] z-30 flex justify-center px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <motion.a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={showCtas ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.65, delay: 0.05, ease: REVEAL_EASE }}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] shadow-[0_10px_28px_-6px_rgba(27,100,242,0.45)] transition-colors duration-200"
            >
              <span>Aplicar</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => {
                setIsPlaying(true);
                setVideoModalOpen(true);
              }}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              animate={showCtas ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.65, delay: 0.16, ease: REVEAL_EASE }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white/92 hover:bg-white backdrop-blur-md border border-[#D1D5DB] hover:border-[#9CA3AF] text-[#111111] px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] shadow-[0_6px_20px_-6px_rgba(17,17,17,0.1)] transition-colors duration-200 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" />
              <span>{hero.secondaryCtaLabel}</span>
            </motion.button>
          </div>
        </div>

        {/* Modal limpio de presentación VSL bajo demanda */}
        {videoModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Presentación del sistema Neverand Agency"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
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
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B64F2]/90 px-3 py-1 text-[11px] font-medium text-white tabular-nums">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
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
                      className="w-8 h-8 rounded-full bg-[#1B64F2] text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#1550C4]"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-white" />
                      ) : (
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      )}
                    </button>
                    <div className="flex-1 h-1 rounded-full bg-white/15 overflow-hidden">
                      <div className="h-full w-2/5 rounded-full bg-[#1B64F2]" />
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
    </>
  );
}
