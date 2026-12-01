'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Play, X, ArrowUpRight } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl, type WorkShowcaseItem } from '@/data/neverandData';

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'youtube', label: 'YouTube · Largo' },
  { id: 'short', label: 'Short-Form' },
] as const;

export function WorkSection() {
  const { work } = NEVERAND_DATA;
  const [filter, setFilter] = useState<'all' | 'youtube' | 'short'>('all');
  const [activeItem, setActiveItem] = useState<WorkShowcaseItem | null>(null);

  const items =
    filter === 'all' ? work.items : work.items.filter((item) => item.format === filter);

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  return (
    <section
      id="trabajos"
      className="bg-[var(--nv-bg)] py-24 sm:py-32 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
              {work.label}
            </p>
            <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
              {work.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
              {work.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar trabajos por formato"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--nv-bg-studio)] p-1 border border-[var(--nv-line)] self-start lg:self-end shrink-0"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1B64F2] text-white shadow-[0_4px_12px_rgba(27,100,242,0.28)]'
                      : 'text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Galería de piezas reales editadas */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group rounded-[22px] border border-[var(--nv-line)] hover:border-[#1B64F2]/40 bg-[var(--nv-card)] overflow-hidden transition-colors duration-200 flex flex-col shadow-[0_2px_12px_-6px_rgba(17,17,17,0.05)]"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`Ver pieza de ${item.creator}: ${item.title}`}
                className="relative aspect-video w-full overflow-hidden bg-[#111218] cursor-pointer text-left"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

                <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  {item.formatLabel}
                </span>

                <span className="absolute top-3 right-3 rounded-full bg-[#1B64F2] px-2.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                  {item.metric}
                </span>

                <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-[#111111] shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--nv-accent)]">
                    {item.creator}
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.02em] leading-[1.35] text-[var(--nv-ink)]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal de vista previa de pieza */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-[780px] rounded-[24px] bg-[#111218] text-white border border-white/14 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-full bg-[#1B64F2] px-2.5 py-0.5 text-[11px] font-semibold text-white shrink-0">
                  {activeItem.creator}
                </span>
                <span className="text-[13px] text-[#A1A6B4] truncate">
                  {activeItem.formatLabel} · {activeItem.metric}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Cerrar vista previa"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#1B64F2] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-[#09090B]">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="780px"
                className="object-cover"
              />
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[15px] font-medium text-white">{activeItem.title}</p>
              <a
                href={getWhatsAppUrl(`Hola Neverand Agency, me interesa producir contenido estilo ${activeItem.creator} (${activeItem.formatLabel}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-5 py-2.5 text-[13.5px] font-medium shrink-0 transition-colors"
              >
                <span>Quiero algo así</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
