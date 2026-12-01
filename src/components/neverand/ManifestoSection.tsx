'use client';

import React from 'react';
import Image from 'next/image';
import { NEVERAND_DATA } from '@/data/neverandData';

export function ManifestoSection() {
  const { manifesto } = NEVERAND_DATA;

  return (
    <section
      id="manifiesto"
      className="bg-[#09090B] py-24 sm:py-32 border-t border-white/8"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Columna izquierda: fotografía editorial limpia */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#111218]">
              <Image
                src={manifesto.image}
                alt="Dirección creativa y producción audiovisual en Neverand Agency"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-[66%_15%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
              />
              <p className="absolute bottom-5 left-5 right-5 text-[12px] font-normal text-[#A1A6B4] leading-snug">
                {manifesto.imageCaption}
              </p>
            </div>
          </div>

          {/* Columna derecha: postura editorial y principios escaneables */}
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#60A5FA]">
              {manifesto.label}
            </p>

            <h2 className="mt-4 text-[32px] sm:text-[44px] lg:text-[50px] font-semibold tracking-[-0.045em] leading-[1.05] text-[#F5F6FA] text-balance">
              {manifesto.title}
            </h2>

            <div className="mt-7 space-y-5 max-w-[580px] text-[16px] sm:text-[17px] font-normal leading-[1.65] text-[#A1A6B4]">
              {manifesto.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-8 text-[14px] font-medium tracking-[-0.01em] text-[#F5F6FA]">
              — {manifesto.signature}
            </p>

            {/* 3 principios en retícula plana con divisores 1px */}
            <div className="mt-10 pt-8 border-t border-white/8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {manifesto.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#F5F6FA]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A1A6B4]">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
