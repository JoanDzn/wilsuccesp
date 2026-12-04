'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl } from '@/data/neverandData';
import { NeverandLogo } from './NeverandLogo';
import { VerifiedCheck } from './VisualPrimitives';
import { ScrollReveal } from './ScrollReveal';

export function FinalCtaAndFooter() {
  const { finalCta, brand } = NEVERAND_DATA;

  return (
    <>
      {/* Bloque CTA Final en Azul Noche Profundo con carrusel continuo de miniaturas YouTube */}
      <section id="aplicar" className="bg-[var(--nv-bg)] pt-10 pb-20 sm:pt-14 sm:pb-24 px-5 sm:px-8">
        <ScrollReveal variant="scale" className="max-w-7xl mx-auto">
          <div
            className="rounded-[28px] sm:rounded-[36px] text-[#F5F6FA] border border-[#1B64F2]/30 pt-8 pb-14 sm:pt-12 sm:pb-20 px-5 sm:px-10 overflow-hidden shadow-[0_32px_90px_-24px_rgba(27,100,242,0.28)]"
          style={{
            background:
              'radial-gradient(90% 65% at 50% 0%, rgba(27,100,242,0.22) 0%, #0C1324 52%, #0B0D14 100%)',
          }}
        >
          {/* Carrusel infinito solo de miniaturas de YouTube (16:9) sin pausa al hover */}
          <div className="nv-edge-fade-mask overflow-hidden max-w-[1060px] mx-auto">
            <div
              className="nv-marquee-track"
              style={{ '--nv-marquee-duration': '48s' } as React.CSSProperties}
            >
              {[0, 1].map((groupIdx) => (
                <div
                  key={groupIdx}
                  aria-hidden={groupIdx === 1}
                  className="flex shrink-0 gap-3 sm:gap-4 pr-3 sm:pr-4"
                >
                  {finalCta.thumbnails.map((thumb, idx) => (
                    <div
                      key={`${groupIdx}-${thumb.image}-${idx}`}
                      className="relative w-[176px] sm:w-[216px] shrink-0 aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-[#111218] border border-white/14"
                    >
                      <Image
                        src={thumb.image}
                        alt={thumb.label}
                        fill
                        sizes="220px"
                        className="object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-[#09090B]/30" />
                      <span className="absolute top-2 left-2 text-[9px] sm:text-[10px] font-bold tracking-[0.12em] uppercase text-white/90">
                        {thumb.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 left-2 inline-flex items-center justify-center w-6 h-4 rounded bg-[#FF0033]"
                      >
                        <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-white">
                          <path d="M4 2.8L9.2 6L4 9.2V2.8Z" />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 sm:mt-14 max-w-[780px] mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/6 border border-white/12 px-4 py-1.5">
              <NeverandLogo variant="dark" size="sm" showText={false} />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#D4D8E4]">
                {finalCta.eyebrow}
              </span>
              <VerifiedCheck tone="sky" className="w-4 h-4" />
            </div>

            <h2 className="mt-6 text-[34px] sm:text-[52px] lg:text-[62px] font-bold tracking-[-0.032em] leading-[1.06] text-white text-balance">
              {finalCta.title}
            </h2>

            <div className="mt-9 w-full max-w-[420px]">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group nv-cta-3d w-full inline-flex items-center justify-center gap-2.5 font-semibold tracking-[-0.015em] rounded-full px-10 py-4 text-[16px] min-h-[58px] select-none"
              >
                <span>{finalCta.buttonLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <p className="mt-4 text-[13px] text-[#A1A6B4]">
              {finalCta.footnote}
            </p>
          </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer minimalista: @NeverandAgency (izq) · Logo (centro) · Instagram (der) */}
      <footer className="bg-[var(--nv-bg)] border-t border-[var(--nv-line)]">
        <ScrollReveal
          variant="fade"
          className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex items-center justify-between gap-4"
        >
          <span className="text-[14px] font-medium tracking-[-0.01em] text-[var(--nv-ink-2)]">
            {brand.handle}
          </span>

          <a
            href="#inicio"
            aria-label="Neverand Agency — Volver arriba"
            className="inline-flex items-center justify-center"
          >
            <NeverandLogo variant="light" size="md" showText={false} />
          </a>

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] transition-colors"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--nv-ink-3)]" />
          </a>
        </ScrollReveal>
      </footer>
    </>
  );
}
