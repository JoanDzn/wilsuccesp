'use client';

import React from 'react';
import Image from 'next/image';
import { NEVERAND_DATA } from '@/data/neverandData';
import { VerifiedCheck } from './VisualPrimitives';
import { ScrollReveal } from './ScrollReveal';

const INSTAGRAM_STORY_RING =
  'linear-gradient(45deg, #FFD600 0%, #FF7A00 28%, #FF0069 62%, #D300C5 100%)';

export function MechanismSection() {
  const { mechanism } = NEVERAND_DATA;
  // Cada mitad contiene 2 ciclos (14 tarjetas) para garantizar un bucle 100% infinito sin huecos incluso en monitores ultrawide
  const halfTrackCards = [...mechanism.fanCards, ...mechanism.fanCards];

  return (
    <section
      id="creadores"
      className="relative bg-[var(--nv-bg)] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal variant="heading" className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            Creadores
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            Referentes que escalan su contenido con Neverand.
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            Creadores y fundadores reales con los que producimos piezas largas y cortas cada semana.
          </p>
        </ScrollReveal>
      </div>

      {/* Carrusel infinito estilo Historias de Instagram (sin difuminado lateral en móvil y enlace directo a Instagram) */}
      <ScrollReveal variant="scale" delay={100} className="mt-14 sm:mt-16 nv-edge-fade-mask overflow-hidden py-2">
        <div
          className="nv-marquee-track"
          style={{ '--nv-marquee-duration': '148s' } as React.CSSProperties}
        >
          {[0, 1].map((groupIdx) => (
            <div
              key={groupIdx}
              aria-hidden={groupIdx === 1}
              className="flex shrink-0 items-start gap-4 sm:gap-5 lg:gap-6 pr-4 sm:pr-5 lg:pr-6"
            >
              {halfTrackCards.map((card, idx) => {
                const isDuplicate = groupIdx === 1 || idx >= mechanism.fanCards.length;
                return (
                  <a
                    key={`${groupIdx}-${card.id}-${idx}`}
                    href={card.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-label={`Abrir perfil de Instagram de ${card.name} (${card.handle})`}
                    className="group flex flex-col items-center shrink-0 w-[160px] sm:w-[188px] lg:w-[204px] rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nv-accent)] cursor-pointer"
                  >
                    {/* Aro degradado exacto de Historias de Instagram */}
                    <div
                      className="w-[156px] h-[156px] sm:w-[184px] sm:h-[184px] lg:w-[200px] lg:h-[200px] rounded-full p-[4px] transition-transform duration-300 group-hover:scale-[1.03]"
                      style={{ background: INSTAGRAM_STORY_RING }}
                    >
                      <div className="w-full h-full rounded-full bg-[var(--nv-bg)] p-[4px]">
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--nv-tile)]">
                          <Image
                            src={card.image}
                            alt={`${card.name} (${card.handle})`}
                            fill
                            sizes="320px"
                            quality={92}
                            className="object-cover"
                            style={
                              card.imageCrop
                                ? {
                                    objectPosition: card.imageCrop.objectPosition,
                                    transformOrigin: card.imageCrop.transformOrigin,
                                    transform: `scale(${card.imageCrop.scale})`,
                                  }
                                : { objectPosition: '50% 35%' }
                            }
                          />
                        </div>
                      </div>
                    </div>

                    {/* Usuario estilo historia de Instagram debajo del círculo */}
                    <div className="mt-3.5 inline-flex items-center justify-center gap-1.5 max-w-full">
                      <span className="text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-[var(--nv-ink)] group-hover:text-[var(--nv-accent)] transition-colors truncate">
                        {card.handle}
                      </span>
                      <VerifiedCheck tone="blue" className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
