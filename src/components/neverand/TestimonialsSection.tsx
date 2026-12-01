'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { NEVERAND_DATA, type VideoTestimonial } from '@/data/neverandData';
import { VerifiedCheck } from './VisualPrimitives';

export function TestimonialsSection() {
  const { testimonials } = NEVERAND_DATA;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeStory, setActiveStory] = useState<VideoTestimonial | null>(null);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.85, 620);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!activeStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStory]);

  return (
    <section
      id="casos"
      className="bg-[#09090B] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="max-w-[660px] text-[34px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.02] text-[#F5F6FA]">
            {testimonials.title}
          </h2>

          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#A1A6B4] self-start sm:self-end pb-1">
            <span className="w-6 h-6 rounded-full bg-[#191B24] border border-white/12 flex items-center justify-center">
              <Play className="w-3 h-3 fill-[#60A5FA] text-[#60A5FA] ml-0.5" />
            </span>
            <span>{testimonials.scrollHint}</span>
          </div>
        </div>

        {/* Carrusel horizontal de los 7 creadores reales */}
        <div
          ref={scrollRef}
          className="mt-10 flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3"
        >
          {testimonials.items.map((item) => (
            <article
              key={item.id}
              className="group relative w-[270px] sm:w-[285px] lg:w-[272px] shrink-0 aspect-[9/14] rounded-[24px] overflow-hidden bg-[#111218] snap-start border border-white/12 shadow-[0_22px_48px_-20px_rgba(0,0,0,0.85)]"
            >
              <Image
                src={item.image}
                alt={`Caso real de ${item.name}`}
                fill
                sizes="300px"
                className={`object-cover ${item.imagePosition ?? 'object-top'} transition-transform duration-700 ease-out group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/48 to-transparent"
              />

              <button
                type="button"
                onClick={() => setActiveStory(item)}
                className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090B]/65 hover:bg-[#2563EB] backdrop-blur-md border border-white/18 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>Ver</span>
              </button>

              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
                <span className="self-start mb-2.5 rounded-full bg-[#2563EB]/90 border border-[#93C5FD]/35 px-2.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                  {item.metric}
                </span>

                <p className="text-[15px] sm:text-[16px] font-medium leading-[1.35] tracking-[-0.015em] text-white">
                  {item.quote}
                </p>

                <div className="mt-4 pt-3 border-t border-white/12">
                  <p className="text-[13px] font-semibold text-white leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-[#A1A6B4]">
                    <span>{item.handle}</span>
                    <VerifiedCheck tone="blue" className="w-3.5 h-3.5" />
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Controles circulares */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCards('prev')}
            aria-label="Ver creadores anteriores"
            className="w-11 h-11 rounded-full border border-white/12 bg-[#111218] text-[#F5F6FA] hover:bg-[#2563EB] hover:border-[#3B82F6] active:scale-95 transition-all flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards('next')}
            aria-label="Ver siguientes creadores"
            className="w-11 h-11 rounded-full border border-white/12 bg-[#111218] text-[#F5F6FA] hover:bg-[#2563EB] hover:border-[#3B82F6] active:scale-95 transition-all flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Modal de historia */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="relative w-full max-w-[540px] rounded-[28px] bg-[#111218] text-[#F5F6FA] border border-white/14 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[260px] w-full">
              <Image
                src={activeStory.image}
                alt={activeStory.name}
                fill
                sizes="540px"
                className={`object-cover ${activeStory.imagePosition ?? 'object-[50%_18%]'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111218] via-[#111218]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Cerrar testimonio"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#09090B]/80 border border-white/15 text-white flex items-center justify-center hover:bg-[#2563EB] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-4 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1 text-[12px] font-semibold text-white">
                {activeStory.metric} · {activeStory.duration}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <h3
                id="story-modal-title"
                className="text-[20px] font-semibold tracking-[-0.02em] text-white"
              >
                {activeStory.name}{' '}
                <span className="text-[14px] font-normal text-[#A1A6B4]">
                  · {activeStory.role}
                </span>
              </h3>
              <p className="mt-3 text-[16px] font-medium text-[#93C5FD] leading-snug">
                {activeStory.quote}
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#A1A6B4]">
                {activeStory.fullStory}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
