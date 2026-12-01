'use client';

import React from 'react';
import Image from 'next/image';
import { NEVERAND_DATA } from '@/data/neverandData';
import { VerifiedCheck, PlatformIcons } from './VisualPrimitives';

export function MechanismSection() {
  const { mechanism } = NEVERAND_DATA;

  return (
    <section
      id="sistema"
      className="relative bg-[#09090B] py-20 sm:py-28 border-t border-white/8"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        <span className="nv-section-pill">{mechanism.badge}</span>

        <h2 className="mt-6 max-w-[780px] text-[32px] sm:text-[46px] lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.03] text-[#F5F6FA] text-balance">
          {mechanism.title}
        </h2>

        {/* Ecuación compacta con resultado €€€ en azul eléctrico 3D */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <span className="inline-flex items-center gap-2 rounded-2xl bg-[#111218] border border-white/14 px-4 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.4)] text-[16px] sm:text-[20px] font-bold tracking-[-0.03em] text-[#F5F6FA]">
            <VerifiedCheck tone="blue" className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>{mechanism.formulaLeft}</span>
          </span>

          <span aria-hidden="true" className="text-[18px] font-bold text-[#60A5FA]">
            +
          </span>

          <span className="inline-flex items-center gap-2 rounded-2xl bg-[#2563EB]/15 border border-[#60A5FA]/35 px-4 py-2.5 -rotate-[1.5deg] shadow-[0_6px_22px_rgba(37,99,235,0.2)] text-[16px] sm:text-[20px] font-bold tracking-[-0.03em] text-[#F5F6FA]">
            <PlatformIcons compact />
            <span>{mechanism.formulaRight}</span>
          </span>

          <svg
            viewBox="0 0 36 16"
            fill="none"
            aria-hidden="true"
            className="w-7 h-4 text-[#60A5FA]"
          >
            <path
              d="M2 8H32M26 2.5L32.5 8L26 13.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span
            className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.04em] text-[#3B82F6] select-none"
            style={{ textShadow: '0 3px 0 #1E3A8A' }}
            aria-label="Crecimiento en ingresos"
          >
            €€€
          </span>
        </div>

        {/* Abanico de los 7 creadores reales */}
        <div className="mt-14 sm:mt-16 w-full">
          {/* Desktop & Tablet arched fan */}
          <div className="hidden md:flex items-end justify-center pt-10 pb-8">
            <div className="flex items-center justify-center -space-x-5 lg:-space-x-6">
              {mechanism.fanCards.map((card, idx) => (
                <div
                  key={card.id}
                  style={{
                    transform: `translateY(${card.offsetY}px) rotate(${card.rotateDeg}deg)`,
                    zIndex: idx === 3 ? 20 : 10 + (3 - Math.abs(3 - idx)),
                  }}
                  className="group relative w-[124px] h-[124px] lg:w-[162px] lg:h-[162px] shrink-0 transition-transform duration-300 ease-out hover:z-30 hover:-translate-y-3 hover:scale-[1.06]"
                >
                  {card.calloutTop && (
                    <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111218] border border-white/15 px-3 py-1 text-[12px] font-medium text-[#F5F6FA] shadow-[0_8px_22px_rgba(0,0,0,0.5)]">
                      {card.calloutTop}
                    </span>
                  )}

                  <div className="relative w-full h-full rounded-[20px] overflow-hidden border border-white/14 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)] bg-[#111218]">
                    <Image
                      src={card.image}
                      alt={`${card.name} — ${card.role}`}
                      fill
                      sizes="180px"
                      className={`object-cover ${card.imagePosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#09090B]/80 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white truncate max-w-full">
                        <span className="truncate">{card.handle}</span>
                        <VerifiedCheck tone="blue" className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile clean scrollable fan strip */}
          <div className="md:hidden flex gap-3.5 overflow-x-auto no-scrollbar pb-4 pt-2 snap-x snap-mandatory px-1">
            {mechanism.fanCards.map((card) => (
              <div
                key={card.id}
                className="relative w-[148px] h-[168px] shrink-0 snap-center rounded-[18px] overflow-hidden border border-white/14 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.6)] bg-[#111218]"
              >
                <Image
                  src={card.image}
                  alt={`${card.name} — ${card.role}`}
                  fill
                  sizes="150px"
                  className={`object-cover ${card.imagePosition ?? 'object-top'}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-2.5 left-2 right-2 flex justify-center">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#09090B]/80 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white truncate">
                    <span className="truncate">{card.handle}</span>
                    <VerifiedCheck tone="blue" className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 3 Tarjetas de métricas inferiores conectadas con flechas azules SVG */}
          <div className="mt-6 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-[920px] mx-auto">
            {mechanism.metrics.map((metric, idx) => (
              <div key={metric.id} className="flex flex-col items-center">
                <svg
                  viewBox="0 0 40 34"
                  fill="none"
                  aria-hidden="true"
                  className="hidden md:block w-8 h-7 mb-2 text-[#60A5FA]"
                >
                  {idx === 1 ? (
                    <>
                      <path
                        d="M28 31C20 22 14 14 10 4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M6.5 9.5L9.8 3.2L15.2 7.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </>
                  ) : (
                    <>
                      <path
                        d="M20 31V5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M15 10L20 4L25 10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </>
                  )}
                </svg>

                <div className="w-full rounded-2xl bg-[#111218] border border-white/10 px-5 py-4 text-left shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]">
                  <p className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.02em] text-[#60A5FA] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[13px] text-[#A1A6B4]">{metric.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
