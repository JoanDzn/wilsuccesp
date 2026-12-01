'use client';

import React from 'react';
import { ArrowUpRight, Clapperboard, Film, Compass, TrendingUp } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';

interface ServicesSectionProps {
  onOpenDiagnostic: () => void;
}

const SERVICE_ICONS = [Clapperboard, Film, Compass, TrendingUp];

export function ServicesSection({ onOpenDiagnostic }: ServicesSectionProps) {
  const { services } = NEVERAND_DATA;

  return (
    <section
      id="servicios"
      className="bg-[#09090B] py-24 sm:py-32 border-t border-white/8"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#60A5FA]">
            Qué hacemos
          </p>
          <h2 className="mt-4 text-[32px] sm:text-[46px] lg:text-[52px] font-semibold tracking-[-0.045em] leading-[1.04] text-[#F5F6FA] text-balance">
            Donde los creadores que ya ganan escalan más rápido.
          </h2>
          <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#A1A6B4]">
            {services.subtitle}
          </p>
        </div>

        {/* 4 tarjetas ordenadas en una sola fila en escritorio con bordes 1px de bajo contraste */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <article
                key={service.id}
                className="group relative overflow-hidden rounded-[18px] border border-white/8 hover:border-[#3B82F6]/35 bg-[#0F1015] hover:bg-[#111218] transition-colors duration-200 p-6 xl:p-7 flex flex-col justify-between"
              >
                {/* Hilo superior azul ultradelgado que ilumina suavemente al interactuar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/55 to-transparent opacity-35 group-hover:opacity-100 transition-opacity duration-200"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 group-hover:border-[#3B82F6]/40 bg-[#111218] text-[#60A5FA] transition-colors duration-200">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-[12px] font-medium text-[#717787] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[19px] xl:text-[20px] font-semibold tracking-[-0.03em] leading-[1.2] text-[#F5F6FA]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[14px] font-normal leading-[1.6] text-[#A1A6B4]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/6 pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[13px] text-[#D4D8E4]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-[#3B82F6] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={onOpenDiagnostic}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#A1A6B4] group-hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    <span>Consultar disponibilidad</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
