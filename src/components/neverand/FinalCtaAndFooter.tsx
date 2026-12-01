'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';
import { NeverandLogo } from './NeverandLogo';
import { TactileCtaButton, VerifiedCheck } from './VisualPrimitives';

interface FinalCtaAndFooterProps {
  onOpenDiagnostic: () => void;
}

export function FinalCtaAndFooter({ onOpenDiagnostic }: FinalCtaAndFooterProps) {
  const { finalCta, footer, brand } = NEVERAND_DATA;

  return (
    <>
      {/* Bloque CTA Final en Azul Noche Profundo con acento azul eléctrico */}
      <section id="aplicar" className="bg-[#09090B] pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 sm:px-8">
        <div
          className="max-w-[1160px] mx-auto rounded-[28px] sm:rounded-[38px] text-[#F5F6FA] border border-[#3B82F6]/30 pt-8 pb-14 sm:pt-12 sm:pb-20 px-5 sm:px-10 overflow-hidden shadow-[0_32px_90px_-24px_rgba(37,99,235,0.3)]"
          style={{
            background:
              'radial-gradient(90% 65% at 50% 0%, rgba(37,99,235,0.22) 0%, #0C1324 52%, #0B0D14 100%)',
          }}
        >
          {/* Tira superior de 5 miniaturas reales de los creadores clientes */}
          <div className="nv-edge-fade-mask grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4 max-w-[1040px] mx-auto">
            {finalCta.thumbnails.map((thumb, idx) => (
              <div
                key={thumb.label}
                className={`relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-[#111218] border border-white/14 ${
                  idx === 0 || idx === 4 ? 'hidden sm:block' : ''
                }`}
              >
                <Image
                  src={thumb.image}
                  alt={thumb.label}
                  fill
                  sizes="220px"
                  className="object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-[#09090B]/30" />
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

          <div className="mt-10 sm:mt-14 max-w-[780px] mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/6 border border-white/12 px-4 py-1.5">
              <NeverandLogo variant="dark" size="sm" showText={false} />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#D4D8E4]">
                {finalCta.eyebrow}
              </span>
              <VerifiedCheck tone="sky" className="w-4 h-4" />
            </div>

            <h2 className="mt-6 text-[34px] sm:text-[54px] lg:text-[66px] font-medium tracking-[-0.045em] leading-[1.03] text-white text-balance">
              {finalCta.title}
            </h2>

            <div className="mt-9 w-full max-w-[460px]">
              <TactileCtaButton
                size="xl"
                onClick={onOpenDiagnostic}
                className="w-full"
              >
                {finalCta.buttonLabel}
              </TactileCtaButton>
            </div>

            <p className="mt-4 text-[13px] text-[#A1A6B4]">
              {finalCta.footnote}
            </p>
          </div>
        </div>
      </section>

      {/* Footer minimalista estructurado sobre fondo negro profundo */}
      <footer className="bg-[#09090B] border-t border-white/8">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/8">
            <div className="md:col-span-5">
              <NeverandLogo variant="dark" size="md" />
              <p className="mt-4 max-w-[340px] text-[14px] font-normal leading-[1.6] text-[#A1A6B4]">
                {footer.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                {footer.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-normal text-[#A1A6B4] hover:text-[#F5F6FA] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#717787]" />
                  </a>
                ))}
              </div>
            </div>

            {footer.columns.map((col) => (
              <div key={col.title} className="md:col-span-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#717787]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[14px] font-normal text-[#A1A6B4] hover:text-[#F5F6FA] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#717787]">
                Contacto
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#A1A6B4]">
                <li>
                  <a
                    href={`mailto:${brand.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#60A5FA] transition-colors font-medium text-[#F5F6FA]"
                  >
                    <Mail className="w-4 h-4 text-[#60A5FA]" />
                    <span>{brand.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-[13px]">
                  <MapPin className="w-4 h-4 text-[#717787]" />
                  <span>{brand.location}</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#60A5FA] hover:text-white transition-colors cursor-pointer"
              >
                <span>Agendar llamada estratégica</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#717787]">
            <p>{brand.copyright}</p>
            <div className="flex items-center gap-6">
              <a href="#inicio" className="hover:text-[#F5F6FA] transition-colors">
                Volver arriba
              </a>
              <a href={`mailto:${brand.email}`} className="hover:text-[#F5F6FA] transition-colors">
                Privacidad y Términos
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
