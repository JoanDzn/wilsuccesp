'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';

interface MetricsSectionProps {
  onOpenDiagnostic: () => void;
}

export function MetricsSection({ onOpenDiagnostic }: MetricsSectionProps) {
  const { metrics } = NEVERAND_DATA;

  return (
    <section
      id="resultados"
      className="bg-[#09090B] py-24 sm:py-32 border-t border-white/8"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Cabecera minimalista */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[620px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#60A5FA]">
              {metrics.label}
            </p>
            <h2 className="mt-4 text-[34px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.03] text-[#F5F6FA]">
              {metrics.title}
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] font-normal leading-[1.6] text-[#A1A6B4]">
            {metrics.subtitle}
          </p>
        </div>

        {/* 4 Números tipográficos monumentales en retícula plana 1px */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/8 divide-y sm:divide-y-0 sm:gap-px bg-white/8">
          {metrics.figures.map((fig) => (
            <div
              key={fig.value}
              className="bg-[#09090B] py-9 sm:py-10 px-2 sm:px-7 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between"
            >
              <p className="text-[46px] sm:text-[54px] lg:text-[60px] font-semibold tracking-[-0.045em] leading-none text-[#F5F6FA] tabular-nums">
                {fig.value}
              </p>
              <p className="mt-4 text-[14px] font-normal leading-[1.55] text-[#A1A6B4]">
                {fig.label}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Filas horizontales minimalistas de casos con resultado resaltado en blanco bold (inspiración Consulting.com) */}
        <div className="mt-14 sm:mt-16 divide-y divide-white/8 border-y border-white/8">
          {metrics.highlights.map((item) => (
            <article
              key={item.id}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/14 shrink-0 bg-[#111218]">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className={`object-cover ${'imagePosition' in item && item.imagePosition ? item.imagePosition : 'object-top'}`}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#F5F6FA] truncate">
                    {item.name}
                  </h3>
                  <p className="text-[13px] text-[#717787] truncate">{item.role}</p>
                </div>
              </div>

              <p className="md:col-span-8 text-[15px] sm:text-[16px] font-normal leading-[1.6] text-[#A1A6B4]">
                {item.before}{' '}
                <strong className="font-semibold text-[#F5F6FA]">{item.boldOutcome}</strong>{' '}
                {item.after}
              </p>
            </article>
          ))}
        </div>

        {/* CTA único coherente */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white px-8 py-4 text-[15px] font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Comprobar si encajo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
