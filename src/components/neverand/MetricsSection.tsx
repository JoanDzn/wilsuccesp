'use client';

import React from 'react';
import Image from 'next/image';
import { NEVERAND_DATA } from '@/data/neverandData';
import { ScrollReveal } from './ScrollReveal';

export function MetricsSection() {
  const { metrics } = NEVERAND_DATA;

  return (
    <section
      id="resultados"
      className="bg-[var(--nv-bg)] py-20 sm:py-24 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* 3 Comentarios reales de creadores sobre Neverand (Merka, Roger, Izan) */}
        <ScrollReveal variant="heading" className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            Testimonios
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            Lo que dicen los creadores.
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            {metrics.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-12 sm:mt-14 divide-y divide-[var(--nv-line)]">
          {metrics.highlights.map((item, idx) => (
            <ScrollReveal key={item.id} variant="up" delay={idx * 90}>
              <article className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-4 flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[var(--nv-line-strong)] shrink-0 bg-[var(--nv-card)]">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={56}
                      height={56}
                      loading="eager"
                      className={`w-full h-full object-cover ${'imagePosition' in item && item.imagePosition ? item.imagePosition : 'object-top'}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--nv-ink)] truncate">
                      {item.name}
                    </h3>
                    <p className="text-[13px] text-[var(--nv-ink-3)] truncate">{item.role}</p>
                  </div>
                </div>

                <blockquote className="md:col-span-8 text-[15px] sm:text-[16px] font-normal leading-[1.65] text-[var(--nv-ink-2)]">
                  {item.before}{' '}
                  <strong className="font-semibold text-[var(--nv-ink)]">{item.boldOutcome}</strong>{' '}
                  {item.after}
                </blockquote>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
