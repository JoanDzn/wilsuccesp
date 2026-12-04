'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { preconnect } from 'react-dom';
import Image from 'next/image';
import { motion, LayoutGroup, useReducedMotion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { NEVERAND_DATA, type WorkShowcaseItem } from '@/data/neverandData';
import { ScrollReveal } from './ScrollReveal';

const BLOB_CDN_ORIGIN = 'https://6fvbtmranf9azghv.public.blob.vercel-storage.com';
const DEFAULT_VOLUME = 0.45;
const SWAP_EASE = [0.16, 1, 0.3, 1] as const;
const SLIDE_SETTLE_MS = 520;
const VERTICAL_GRID_PAGE_SIZE = 10; // Matriz exacta 5x2

function isSafeVideoSrc(src?: string): src is string {
  if (!src) return false;
  return src.startsWith('/') || src.startsWith('https://');
}

interface FeaturedVideoPlayerProps {
  item: WorkShowcaseItem;
  variant: 'horizontal' | 'vertical';
  layoutId: string;
  isPlayingAllowed: boolean;
  isUnmuted: boolean;
  shouldPreload: boolean;
  reducedMotion: boolean;
  onManualPause: () => void;
  onManualPlay: () => void;
  onToggleUnmute: (id: string) => void;
}

function FeaturedVideoPlayer({
  item,
  variant,
  layoutId,
  isPlayingAllowed,
  isUnmuted,
  shouldPreload,
  reducedMotion,
  onManualPause,
  onManualPlay,
  onToggleUnmute,
}: FeaturedVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isFrameReady, setIsFrameReady] = useState(false);

  const isHorizontal = variant === 'horizontal';
  const hasValidVideo = isSafeVideoSrc(item.videoSrc);
  const shouldPlay = isPlayingAllowed && !isPaused;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasValidVideo) return;

    video.volume = DEFAULT_VOLUME;
    video.muted = !isUnmuted;

    if (!shouldPlay) {
      video.pause();
      return;
    }

    void video.play().catch(() => {
      video.muted = true;
      void video.play().catch(() => {});
    });
  }, [shouldPlay, isUnmuted, hasValidVideo]);

  const handleTogglePlay = () => {
    if (!hasValidVideo) return;

    if (!isPlayingAllowed) {
      setIsPaused(false);
      onManualPlay();
      return;
    }

    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    if (nextPaused) {
      onManualPause();
    } else {
      onManualPlay();
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    const willUnmute = !isUnmuted;
    onToggleUnmute(item.id);
    videoRef.current.volume = DEFAULT_VOLUME;
    videoRef.current.muted = !willUnmute;
    if (willUnmute && (isPaused || !isPlayingAllowed)) {
      setIsPaused(false);
      onManualPlay();
    }
  };

  const showCover = !isFrameReady;
  const isBuffering = shouldPlay && !isFrameReady;

  return (
    <motion.article
      layout
      layoutId={layoutId}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { layout: { duration: 0.56, ease: SWAP_EASE } }
      }
      style={{ borderRadius: isHorizontal ? 24 : 22 }}
      data-work-featured={variant}
      data-video-id={item.id}
      className="relative z-20 w-full h-full border-0 bg-transparent overflow-hidden shadow-[0_24px_60px_-24px_rgba(17,17,17,0.22)]"
    >
      <div
        className={`relative isolate ${
          isHorizontal ? 'aspect-video' : 'aspect-[9/16]'
        } w-full h-full overflow-hidden bg-transparent select-none`}
      >
        {hasValidVideo && (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.image}
            playsInline
            loop
            muted={!isUnmuted}
            preload={shouldPlay || shouldPreload ? 'auto' : 'metadata'}
            disablePictureInPicture
            onPlaying={() => setIsFrameReady(true)}
            onCanPlay={() => {
              if (shouldPlay) setIsFrameReady(true);
            }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Portada HD limpia (desaparece en 150ms justo al pintar el primer frame real) */}
        <div
          className={`absolute inset-0 z-[5] transition-opacity duration-150 ${
            showCover ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Image
            src={item.image}
            alt={`${item.creator} — ${item.title}`}
            fill
            priority={false}
            sizes={isHorizontal ? '(max-width: 1024px) 96vw, 960px' : '(max-width: 1024px) 360px, 420px'}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        {/* Área clicable para pausar o reanudar el video principal */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            shouldPlay
              ? `Pausar video destacado de ${item.creator}: ${item.title}`
              : `Reproducir video destacado de ${item.creator}: ${item.title}`
          }
          className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
        />

        {/* Controles inferiores: botón de Sonido (volumen 45%) y Play/Pausa */}
        <motion.div
          layout="position"
          className="absolute bottom-4 right-4 z-20 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={!isUnmuted ? 'Activar sonido' : 'Silenciar video'}
            aria-pressed={isUnmuted}
            title={!isUnmuted ? 'Activar sonido' : 'Silenciar'}
            className={`inline-flex items-center justify-center h-10 px-3.5 gap-1.5 rounded-full backdrop-blur-md shadow-lg transition-colors duration-200 cursor-pointer ${
              !isUnmuted
                ? 'bg-black/72 hover:bg-black/88 text-white'
                : 'bg-[#1B64F2] hover:bg-[#1550C4] text-white'
            }`}
          >
            {!isUnmuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
            <span className="text-[12px] font-medium whitespace-nowrap">
              {!isUnmuted ? 'Sonido' : 'Con sonido'}
            </span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePlay();
            }}
            aria-label={shouldPlay ? `Pausar ${item.title}` : `Reproducir ${item.title}`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#111111] shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            {isBuffering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : shouldPlay ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>
        </motion.div>
      </div>
    </motion.article>
  );
}

interface ThumbnailTileProps {
  item: WorkShowcaseItem;
  variant: 'horizontal' | 'vertical';
  layoutId: string;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
}

function ThumbnailTile({
  item,
  variant,
  layoutId,
  reducedMotion,
  onSelect,
}: ThumbnailTileProps) {
  const isHorizontal = variant === 'horizontal';

  return (
    <motion.button
      type="button"
      layout
      layoutId={layoutId}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { layout: { duration: 0.56, ease: SWAP_EASE } }
      }
      style={{ borderRadius: isHorizontal ? 14 : 13 }}
      onClick={() => onSelect(item.id)}
      data-work-thumb={variant}
      data-video-id={item.id}
      aria-label={`Ver video de ${item.creator}: ${item.title}`}
      className={`group relative z-10 block w-full ${
        isHorizontal ? 'aspect-video' : 'aspect-[9/16]'
      } overflow-hidden border-0 bg-transparent shadow-[0_6px_18px_-10px_rgba(17,17,17,0.18)] hover:shadow-[0_14px_28px_-12px_rgba(17,17,17,0.28)] transition-shadow duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]`}
    >
      <Image
        src={item.image}
        alt={`${item.creator} — ${item.title}`}
        fill
        loading="eager"
        sizes={
          isHorizontal
            ? '(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 210px'
            : '(max-width: 640px) 32vw, (max-width: 1024px) 20vw, 190px'
        }
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-200" />
      <span
        aria-hidden="true"
        className={`absolute bottom-2 right-2 inline-flex items-center justify-center ${
          isHorizontal ? 'w-7 h-7' : 'w-6 h-6'
        } rounded-full bg-white/92 text-[#111111] shadow-md opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-200`}
      >
        <Play className={`${isHorizontal ? 'w-3 h-3' : 'w-2.5 h-2.5'} fill-current ml-0.5`} />
      </span>
    </motion.button>
  );
}

function useSlideState(reducedMotion: boolean) {
  const [isSliding, setIsSliding] = useState(false);
  const timerRef = useRef<number | null>(null);

  const finishSlide = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsSliding(false);
  }, []);

  const startSlide = useCallback(() => {
    if (reducedMotion) return;
    setIsSliding(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsSliding(false);
    }, SLIDE_SETTLE_MS);
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { isSliding, startSlide, finishSlide };
}

interface HorizontalShowcaseProps {
  items: WorkShowcaseItem[];
  unmutedId: string | null;
  onToggleUnmute: (id: string) => void;
  onClearUnmuteForSet: (ids: Set<string>) => void;
}

function HorizontalShowcase({
  items,
  unmutedId,
  onToggleUnmute,
  onClearUnmuteForSet,
}: HorizontalShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const userPausedRef = useRef(false);

  const [orderIds, setOrderIds] = useState<string[]>(() => items.map((item) => item.id));
  const [isInView, setIsInView] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [manualPlayActive, setManualPlayActive] = useState(true);

  const itemMap = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);

  const orderedItems = useMemo(() => {
    const valid = orderIds
      .map((id) => itemMap.get(id))
      .filter((item): item is WorkShowcaseItem => Boolean(item));
    const seen = new Set(valid.map((item) => item.id));
    for (const item of items) {
      if (!seen.has(item.id)) valid.push(item);
    }
    return valid;
  }, [orderIds, itemMap, items]);

  const featured = orderedItems[0];
  const allThumbnails = orderedItems.slice(1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const rowIds = new Set(items.map((item) => item.id));

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          prewarmObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px 500px 0px', threshold: 0 }
    );
    prewarmObserver.observe(el);

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          setIsInView(true);
          if (!userPausedRef.current) setManualPlayActive(true);
        } else {
          setIsInView(false);
          onClearUnmuteForSet(rowIds);
        }
      },
      { threshold: 0.25 }
    );
    playObserver.observe(el);

    return () => {
      prewarmObserver.disconnect();
      playObserver.disconnect();
    };
  }, [items, onClearUnmuteForSet]);

  const handleSwapWithFeatured = useCallback(
    (clickedId: string) => {
      const rowIds = new Set(items.map((item) => item.id));
      const wasRowUnmuted = Boolean(unmutedId && rowIds.has(unmutedId));

      setOrderIds((prev) => {
        const base = prev.length === items.length ? [...prev] : items.map((i) => i.id);
        const clickedIdx = base.indexOf(clickedId);
        if (clickedIdx <= 0) return base;
        const previousFeatured = base[0];
        base[0] = clickedId;
        base[clickedIdx] = previousFeatured;
        return base;
      });

      userPausedRef.current = false;
      setManualPlayActive(true);
      if (wasRowUnmuted) {
        onToggleUnmute(clickedId);
      }
    },
    [items, unmutedId, onToggleUnmute]
  );

  if (!featured) return null;

  return (
    <ScrollReveal variant="up" className="mt-12 sm:mt-14">
      <div ref={stageRef}>
        <LayoutGroup id="work-horizontal">
          {/* Izquierda: Video horizontal grande (2.1fr) | Derecha: Matriz 2x4 exacta (1fr) sin scroll */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
            <div className="w-full">
              <FeaturedVideoPlayer
                key={featured.id}
                item={featured}
                variant="horizontal"
                layoutId={`work-h-${featured.id}`}
                isPlayingAllowed={isInView && manualPlayActive}
                isUnmuted={unmutedId === featured.id}
                shouldPreload={isNearViewport}
                reducedMotion={prefersReducedMotion}
                onManualPause={() => {
                  userPausedRef.current = true;
                  setManualPlayActive(false);
                }}
                onManualPlay={() => {
                  userPausedRef.current = false;
                  setManualPlayActive(true);
                }}
                onToggleUnmute={onToggleUnmute}
              />
            </div>

            {allThumbnails.length > 0 && (
              <div
                data-horizontal-columns
                className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3"
              >
                {allThumbnails.map((item) => (
                  <ThumbnailTile
                    key={item.id}
                    item={item}
                    variant="horizontal"
                    layoutId={`work-h-${item.id}`}
                    reducedMotion={prefersReducedMotion}
                    onSelect={handleSwapWithFeatured}
                  />
                ))}
              </div>
            )}
          </div>
        </LayoutGroup>
      </div>
    </ScrollReveal>
  );
}

interface VerticalShowcaseProps {
  items: WorkShowcaseItem[];
  unmutedId: string | null;
  onToggleUnmute: (id: string) => void;
  onClearUnmuteForSet: (ids: Set<string>) => void;
}

function VerticalShowcase({
  items,
  unmutedId,
  onToggleUnmute,
  onClearUnmuteForSet,
}: VerticalShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const userPausedRef = useRef(false);

  const [orderIds, setOrderIds] = useState<string[]>(() => items.map((item) => item.id));
  const [page, setPage] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [manualPlayActive, setManualPlayActive] = useState(true);
  const [isSwapping, setIsSwapping] = useState(false);
  const swapTimerRef = useRef<number | null>(null);
  const { isSliding, startSlide, finishSlide } = useSlideState(prefersReducedMotion);

  const cancelSwapOverflow = useCallback(() => {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    setIsSwapping(false);
  }, []);

  useEffect(() => cancelSwapOverflow, [cancelSwapOverflow]);

  const itemMap = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);

  const orderedItems = useMemo(() => {
    const valid = orderIds
      .map((id) => itemMap.get(id))
      .filter((item): item is WorkShowcaseItem => Boolean(item));
    const seen = new Set(valid.map((item) => item.id));
    for (const item of items) {
      if (!seen.has(item.id)) valid.push(item);
    }
    return valid;
  }, [orderIds, itemMap, items]);

  const featured = orderedItems[0];
  const allThumbnails = orderedItems.slice(1);
  const pages = useMemo(() => {
    const chunks: WorkShowcaseItem[][] = [];
    for (let i = 0; i < allThumbnails.length; i += VERTICAL_GRID_PAGE_SIZE) {
      chunks.push(allThumbnails.slice(i, i + VERTICAL_GRID_PAGE_SIZE));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [allThumbnails]);

  const totalPages = pages.length;
  const safePage = Math.min(page, totalPages - 1);
  const canPrev = safePage > 0;
  const canNext = safePage < totalPages - 1;

  const slidePage = (dir: -1 | 1) => {
    const nextPage = Math.max(0, Math.min(totalPages - 1, safePage + dir));
    if (nextPage === safePage) return;
    cancelSwapOverflow();
    startSlide();
    setPage(nextPage);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const rowIds = new Set(items.map((item) => item.id));

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          prewarmObserver.disconnect();
        }
      },
      { rootMargin: '500px 0px 500px 0px', threshold: 0 }
    );
    prewarmObserver.observe(el);

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          setIsInView(true);
          if (!userPausedRef.current) setManualPlayActive(true);
        } else {
          setIsInView(false);
          onClearUnmuteForSet(rowIds);
        }
      },
      { threshold: 0.2 }
    );
    playObserver.observe(el);

    return () => {
      prewarmObserver.disconnect();
      playObserver.disconnect();
    };
  }, [items, onClearUnmuteForSet]);

  const handleSwapWithFeatured = useCallback(
    (clickedId: string) => {
      const rowIds = new Set(items.map((item) => item.id));
      const wasRowUnmuted = Boolean(unmutedId && rowIds.has(unmutedId));

      finishSlide();
      if (!prefersReducedMotion) {
        setIsSwapping(true);
        if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
        swapTimerRef.current = window.setTimeout(() => {
          swapTimerRef.current = null;
          setIsSwapping(false);
        }, 620);
      }

      setOrderIds((prev) => {
        const base = prev.length === items.length ? [...prev] : items.map((i) => i.id);
        const clickedIdx = base.indexOf(clickedId);
        if (clickedIdx <= 0) return base;
        const previousFeatured = base[0];
        base[0] = clickedId;
        base[clickedIdx] = previousFeatured;
        return base;
      });

      userPausedRef.current = false;
      setManualPlayActive(true);
      if (wasRowUnmuted) {
        onToggleUnmute(clickedId);
      }
    },
    [items, unmutedId, onToggleUnmute, finishSlide, prefersReducedMotion]
  );

  if (!featured) return null;

  return (
    <ScrollReveal variant="up" className="mt-12 sm:mt-14">
      <div ref={stageRef} className="border-t border-[var(--nv-line)] pt-12 sm:pt-14">
        <LayoutGroup id="work-vertical">
          {/* Izquierda: Reel protagonista grande (1.74fr) | Derecha: Matriz 5x2 deslizable con flechas laterales */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.74fr)_minmax(0,5fr)] gap-5 items-start">
            <div className="w-full max-w-[360px] mx-auto lg:max-w-none">
              <FeaturedVideoPlayer
                key={featured.id}
                item={featured}
                variant="vertical"
                layoutId={`work-v-${featured.id}`}
                isPlayingAllowed={isInView && manualPlayActive}
                isUnmuted={unmutedId === featured.id}
                shouldPreload={isNearViewport}
                reducedMotion={prefersReducedMotion}
                onManualPause={() => {
                  userPausedRef.current = true;
                  setManualPlayActive(false);
                }}
                onManualPlay={() => {
                  userPausedRef.current = false;
                  setManualPlayActive(true);
                }}
                onToggleUnmute={onToggleUnmute}
              />
            </div>

            <div className="relative md:flex md:items-center md:gap-3">
              {totalPages > 1 && (
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => slidePage(-1)}
                  aria-label="Desplazar reels a la izquierda"
                  className={`relative z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-black/10 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all shrink-0 max-md:absolute max-md:left-2 max-md:top-1/2 max-md:-translate-y-1/2 ${
                    canPrev
                      ? 'text-[#111111] hover:bg-[#1B64F2] hover:text-white cursor-pointer'
                      : 'text-[#111111]/30 opacity-40 cursor-default'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              <div
                className={`flex-1 min-w-0 py-2 -my-2 ${
                  isSwapping && !isSliding ? 'overflow-visible' : 'overflow-x-clip'
                }`}
              >
                <div
                  data-vertical-track
                  onTransitionEnd={(e) => {
                    if (e.target === e.currentTarget && e.propertyName === 'transform') {
                      finishSlide();
                    }
                  }}
                  style={{
                    transform: `translate3d(calc(-${safePage * 100}% - ${safePage * 16}px), 0, 0)`,
                  }}
                  className="pointer-events-none flex flex-nowrap gap-4 transition-transform duration-[480ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none will-change-transform"
                >
                  {pages.map((pageItems, pageIdx) => {
                    const isCurrent = pageIdx === safePage;
                    return (
                      <div
                        key={pageIdx}
                        data-vertical-matrix={isCurrent ? 'active' : 'inactive'}
                        className={`w-full shrink-0 grid grid-cols-2 sm:grid-cols-5 gap-3 ${
                          isCurrent
                            ? 'pointer-events-auto'
                            : isSliding
                              ? 'pointer-events-none'
                              : 'opacity-0 invisible pointer-events-none'
                        }`}
                      >
                        {pageItems.map((item) => (
                          <ThumbnailTile
                            key={item.id}
                            item={item}
                            variant="vertical"
                            layoutId={`work-v-${item.id}`}
                            reducedMotion={prefersReducedMotion}
                            onSelect={handleSwapWithFeatured}
                          />
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>

              {totalPages > 1 && (
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => slidePage(1)}
                  aria-label="Desplazar reels a la derecha"
                  className={`relative z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-black/10 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all shrink-0 max-md:absolute max-md:right-2 max-md:top-1/2 max-md:-translate-y-1/2 ${
                    canNext
                      ? 'text-[#111111] hover:bg-[#1B64F2] hover:text-white cursor-pointer'
                      : 'text-[#111111]/30 opacity-40 cursor-default'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </LayoutGroup>
      </div>
    </ScrollReveal>
  );
}

export function WorkSection() {
  preconnect(BLOB_CDN_ORIGIN);

  const { work } = NEVERAND_DATA;
  const [unmutedId, setUnmutedId] = useState<string | null>(null);

  const horizontalItems = useMemo(
    () => work.items.filter((item) => item.format === 'youtube'),
    [work.items]
  );
  const verticalItems = useMemo(
    () => work.items.filter((item) => item.format === 'short'),
    [work.items]
  );

  const handleToggleUnmute = useCallback((id: string) => {
    setUnmutedId((prev) => (prev === id ? null : id));
  }, []);

  const handleClearUnmuteForSet = useCallback((ids: Set<string>) => {
    setUnmutedId((prev) => (prev && ids.has(prev) ? null : prev));
  }, []);

  return (
    <section
      id="trabajos"
      className="bg-[var(--nv-bg)] py-20 sm:py-28 border-t border-[var(--nv-line)] overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <ScrollReveal variant="heading" className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            {work.label}
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            {work.title}
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            {work.subtitle}
          </p>
        </ScrollReveal>

        {horizontalItems.length > 0 && (
          <HorizontalShowcase
            items={horizontalItems}
            unmutedId={unmutedId}
            onToggleUnmute={handleToggleUnmute}
            onClearUnmuteForSet={handleClearUnmuteForSet}
          />
        )}

        {verticalItems.length > 0 && (
          <VerticalShowcase
            items={verticalItems}
            unmutedId={unmutedId}
            onToggleUnmute={handleToggleUnmute}
            onClearUnmuteForSet={handleClearUnmuteForSet}
          />
        )}
      </div>
    </section>
  );
}
