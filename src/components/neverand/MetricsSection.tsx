'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl } from '@/data/neverandData';

export function MetricsSection() {
  const { metrics } = NEVERAND_DATA;

  return (
    <section
      id="resultados"
      className="bg-[var(--nv-bg)] py-24 sm:py-32 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            {metrics.label}
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            {metrics.title}
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            {metrics.subtitle}
          </p>
        </div>

        {/* 4 Números tipográficos monumentales */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--nv-line)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--nv-line)]">
          {metrics.figures.map((fig) => (
            <div
              key={fig.value}
              className="bg-[var(--nv-bg)] py-9 sm:py-10 px-2 sm:px-7 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between"
            >
              <p className="text-[44px] sm:text-[52px] lg:text-[58px] font-bold tracking-[-0.035em] leading-none text-[var(--nv-ink)] tabular-nums">
                {fig.value}
              </p>
              <p className="mt-4 text-[14px] font-normal leading-[1.55] text-[var(--nv-ink-2)]">
                {fig.label}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Comentarios reales de creadores sobre Neverand (Merka, Roger, Izan) */}
        <div className="mt-14 sm:mt-16">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-ink-3)]">
            Lo que dicen los creadores
          </p>
          <div className="divide-y divide-[var(--nv-line)] border-y border-[var(--nv-line)]">
            {metrics.highlights.map((item) => (
              <article
                key={item.id}
                className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
              >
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
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] shadow-[0_8px_22px_-6px_rgba(27,100,242,0.42)] transition-all duration-200"
          >
            <span>Aplicar</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
