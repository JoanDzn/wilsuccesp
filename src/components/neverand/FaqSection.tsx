'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { NEVERAND_DATA } from '@/data/neverandData';
import { ScrollReveal } from './ScrollReveal';

const FAQ_EASE = [0.16, 1, 0.3, 1] as const;

export function FaqSection() {
  const { faq } = NEVERAND_DATA;
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section
      id="preguntas"
      className="bg-[var(--nv-bg)] py-24 sm:py-32 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Columna izquierda: encabezado editorial fijo */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <ScrollReveal variant="heading">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
                {faq.label}
              </p>
              <h2 className="mt-3.5 text-[32px] sm:text-[42px] lg:text-[44px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
                {faq.title}
              </h2>
              <p className="mt-4 text-[15.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
                {faq.subtitle}
              </p>
            </ScrollReveal>
          </div>

          {/* Columna derecha: acordeón minimalista con líneas limpias */}
          <div className="lg:col-span-8 divide-y divide-[var(--nv-line)] border-y border-[var(--nv-line)]">
            {faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <ScrollReveal key={item.id} variant="up" delay={Math.min(idx * 45, 180)}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nv-accent)] rounded-sm"
                  >
                    <span className="text-[16.5px] sm:text-[18px] font-semibold tracking-[-0.02em] leading-[1.35] text-[var(--nv-ink)] group-hover:text-[var(--nv-accent)] transition-colors duration-200">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'border-[var(--nv-accent)] bg-[var(--nv-accent-tint)] text-[var(--nv-accent)] rotate-45'
                          : 'border-[var(--nv-line-strong)] bg-[var(--nv-card)] text-[var(--nv-ink-2)] group-hover:border-[var(--nv-ink-3)]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: FAQ_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 sm:pb-7 pr-8 sm:pr-12 text-[15px] sm:text-[15.5px] font-normal leading-[1.65] text-[var(--nv-ink-2)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
