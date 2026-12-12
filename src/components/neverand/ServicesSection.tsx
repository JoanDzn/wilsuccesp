'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  NEVERAND_DATA,
  QUALIFICATION_CONFIG,
  getWhatsAppUrl,
} from '@/data/neverandData';
import type { QualificationMarket } from '@/lib/qualification';
import { ScrollReveal } from './ScrollReveal';
import { QualificationModal } from './QualificationModal';

const MARKET_TABS = [
  {
    id: 'internacional' as const,
    title: 'Marcas Personales',
    mobileSubtitle: 'Internacional · DFY',
    desktopSubtitle: 'Internacional · Done-For-You',
    qualificationMarket: 'internacional' as QualificationMarket,
  },
  {
    id: 'local-venezuela' as const,
    title: 'Empresas y Negocios',
    mobileSubtitle: 'Local · Venezuela',
    desktopSubtitle: 'Local · Venezuela',
    qualificationMarket: 'venezuela' as QualificationMarket,
  },
] as const;

type MarketTabId = (typeof MARKET_TABS)[number]['id'];

const TAB_EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesSection() {
  const { plans } = NEVERAND_DATA;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [activeMarketId, setActiveMarketId] = useState<MarketTabId>('internacional');
  const [modalState, setModalState] = useState<{
    open: boolean;
    market: QualificationMarket;
    planName: string;
  }>({
    open: false,
    market: 'internacional',
    planName: '',
  });

  const activeTabMeta =
    MARKET_TABS.find((t) => t.id === activeMarketId) ?? MARKET_TABS[0];
  const activeMarket =
    plans.markets.find((m) => m.id === activeMarketId) ?? plans.markets[0];

  const openQualification = (market: QualificationMarket, planName: string) => {
    setModalState({ open: true, market, planName });
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const currentIndex = MARKET_TABS.findIndex((t) => t.id === activeMarketId);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % MARKET_TABS.length
        : (currentIndex - 1 + MARKET_TABS.length) % MARKET_TABS.length;
    setActiveMarketId(MARKET_TABS[nextIndex].id);
  };

  return (
    <>
      <section
        id="planes"
        className="relative bg-[var(--nv-bg-studio)] py-20 sm:py-28 border-t border-[var(--nv-line)]"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          {/* Encabezado centrado */}
          <ScrollReveal variant="heading" className="max-w-[740px] mx-auto text-center">
            <h2 className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.06] text-[var(--nv-ink)] text-balance">
              {plans.title}
            </h2>
            <p className="mt-4 max-w-[580px] mx-auto text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
              {plans.subtitle}
            </p>
          </ScrollReveal>

          {/* Switch de mercados centrado */}
          <ScrollReveal variant="fade" delay={80} className="mt-9 sm:mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Seleccionar mercado de planes"
              onKeyDown={handleTabKeyDown}
              className="grid grid-cols-2 w-full max-w-[540px] rounded-[22px] sm:rounded-full bg-white p-1.5 border border-[#D8E0EB] shadow-[0_14px_34px_-16px_rgba(12,19,36,0.14)]"
            >
              {MARKET_TABS.map((tab) => {
                const isActive = activeMarketId === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveMarketId(tab.id)}
                    className={`relative rounded-[16px] sm:rounded-full px-3 sm:px-6 py-3 text-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B64F2] ${
                      isActive ? 'text-white' : 'text-[var(--nv-ink)] hover:text-[#1B64F2]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nv-plans-market-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.01 }
                            : { duration: 0.34, ease: TAB_EASE }
                        }
                        className="absolute inset-0 rounded-[16px] sm:rounded-full bg-[#0C1324] shadow-[0_10px_24px_-10px_rgba(12,19,36,0.55)] ring-1 ring-inset ring-white/10"
                      />
                    )}
                    <span className="relative z-10 block text-[13.5px] sm:text-[14.5px] font-semibold tracking-[-0.015em] leading-tight">
                      {tab.title}
                    </span>
                    <span
                      className={`relative z-10 mt-0.5 block text-[11px] sm:text-[11.5px] font-medium leading-tight transition-colors duration-200 ${
                        isActive ? 'text-[#93C5FD]' : 'text-[#5B6576]'
                      }`}
                    >
                      <span className="sm:hidden">{tab.mobileSubtitle}</span>
                      <span className="hidden sm:inline">{tab.desktopSubtitle}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Bloque activo: contexto centrado + 2 tarjetas editoriales */}
          <ScrollReveal variant="up" delay={110} className="mt-5 sm:mt-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMarket.id}
                id={`panel-${activeMarket.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeMarket.id}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0.14 : 0.28, ease: TAB_EASE }}
              >
                <h3 className="sr-only">
                  {activeMarket.title} ({activeTabMeta.desktopSubtitle})
                </h3>
                <p className="max-w-[600px] mx-auto text-center text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[var(--nv-ink-2)]">
                  {activeMarket.description}
                </p>

                <div className="mt-9 sm:mt-11 max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch">
                  {activeMarket.items.map((plan) => {
                    const isMidnight = plan.surface === 'midnight';
                    const isDirectWhatsApp = plan.id === 'local-sprint';
                    const requiresQualification = !isDirectWhatsApp;

                    const directWhatsappHref = getWhatsAppUrl(
                      `Hola Neverand Agency, quiero iniciar el ${plan.name} para mi empresa en Venezuela.`
                    );

                    const ctaClassName = `group w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 min-h-[52px] text-[14.5px] font-semibold tracking-[-0.012em] text-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B64F2] ${
                      isMidnight
                        ? 'bg-[#1B64F2] hover:bg-[#1550C4] text-white shadow-[0_14px_30px_-10px_rgba(27,100,242,0.65)] hover:shadow-[0_18px_36px_-10px_rgba(27,100,242,0.75)]'
                        : 'bg-[#0C1324] hover:bg-[#1B64F2] text-white shadow-[0_12px_26px_-12px_rgba(12,19,36,0.38)]'
                    }`;

                    return (
                      <article
                        key={plan.id}
                        style={
                          isMidnight
                            ? {
                                backgroundImage:
                                  'radial-gradient(85% 55% at 50% 0%, rgba(27,100,242,0.22) 0%, rgba(12,19,36,0) 68%), linear-gradient(180deg, #0D1528 0%, #090D18 100%)',
                              }
                            : undefined
                        }
                        className={`relative w-full rounded-[28px] p-7 sm:p-9 flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-300 ${
                          isMidnight
                            ? 'bg-[#090D18] border border-[#1B64F2]/40 shadow-[0_30px_70px_-24px_rgba(12,19,36,0.52)] text-white'
                            : 'bg-white border border-[#DCE3EE] hover:border-[#BCC7D8] shadow-[0_18px_46px_-26px_rgba(15,23,42,0.14)] text-[var(--nv-ink)]'
                        }`}
                      >
                        {isMidnight && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/65 to-transparent"
                          />
                        )}

                        {/* Cabecera de nivel + etiqueta de posicionamiento */}
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.11em] ${
                              isMidnight ? 'text-[#93C5FD]' : 'text-[#1B64F2]'
                            }`}
                          >
                            {plan.tierLabel}
                          </span>

                          {plan.recommended && plan.recommendedLabel ? (
                            <span className="inline-flex items-center rounded-full bg-[#1B64F2] px-3 py-1 text-[11px] font-semibold tracking-[0.01em] text-white shadow-[0_6px_16px_-4px_rgba(27,100,242,0.55)]">
                              {plan.recommendedLabel}
                            </span>
                          ) : plan.highlightTag ? (
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium ${
                                isMidnight
                                  ? 'bg-white/10 border border-white/15 text-[#D8E2F2]'
                                  : 'bg-[#F4F6F9] border border-[#E2E8F0] text-[#475569]'
                              }`}
                            >
                              {plan.highlightTag}
                            </span>
                          ) : null}
                        </div>

                        {/* Título y propuesta del plan */}
                        <h4
                          className={`mt-5 text-[24px] sm:text-[27px] font-bold tracking-[-0.03em] leading-[1.15] text-balance ${
                            isMidnight ? 'text-white' : 'text-[var(--nv-ink)]'
                          }`}
                        >
                          {plan.name}
                        </h4>
                        <p
                          className={`mt-3 text-[14.5px] sm:text-[15px] leading-[1.58] md:min-h-[48px] ${
                            isMidnight ? 'text-[#B8C4DA]' : 'text-[var(--nv-ink-2)]'
                          }`}
                        >
                          {plan.tagline}
                        </p>

                        {/* Tira escaneable de especificaciones clave */}
                        {plan.specs && plan.specs.length > 0 && (
                          <dl
                            className={`mt-6 grid grid-cols-2 gap-4 py-4 border-y ${
                              isMidnight ? 'border-white/10' : 'border-[#E6EBF2]'
                            }`}
                          >
                            {plan.specs.map((spec, idx) => (
                              <div
                                key={spec.label}
                                className={
                                  idx === 1
                                    ? `pl-4 border-l ${
                                        isMidnight ? 'border-white/10' : 'border-[#E6EBF2]'
                                      }`
                                    : undefined
                                }
                              >
                                <dt
                                  className={`text-[11px] font-medium uppercase tracking-[0.08em] ${
                                    isMidnight ? 'text-[#94A6C4]' : 'text-[#5B6576]'
                                  }`}
                                >
                                  {spec.label}
                                </dt>
                                <dd
                                  className={`mt-1 text-[13.5px] sm:text-[14.5px] font-semibold tracking-[-0.015em] tabular-nums ${
                                    isMidnight ? 'text-white' : 'text-[var(--nv-ink)]'
                                  }`}
                                >
                                  {spec.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {/* Lista clara de entregables */}
                        <div className="mt-6 flex-1">
                          <p
                            className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${
                              isMidnight ? 'text-[#94A6C4]' : 'text-[#5B6576]'
                            }`}
                          >
                            Qué incluye
                          </p>
                          <ul className="mt-4 space-y-3.5">
                            {plan.features.map((feature) => (
                              <li
                                key={`${feature.lead ?? ''}-${feature.text}`}
                                className="flex items-start gap-3 text-[14px] leading-[1.52]"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 w-5 h-5 rounded-full shrink-0 inline-flex items-center justify-center ${
                                    isMidnight
                                      ? 'bg-[#1B64F2]/25 text-[#93C5FD]'
                                      : 'bg-[#1B64F2]/10 text-[#1B64F2]'
                                  }`}
                                >
                                  <Check className="w-3 h-3" strokeWidth={2.75} />
                                </span>
                                <span
                                  className={
                                    isMidnight ? 'text-[#C3CEE0]' : 'text-[var(--nv-ink-2)]'
                                  }
                                >
                                  {feature.lead && (
                                    <strong
                                      className={`font-semibold ${
                                        isMidnight ? 'text-white' : 'text-[var(--nv-ink)]'
                                      }`}
                                    >
                                      {feature.lead}{' '}
                                    </strong>
                                  )}
                                  {feature.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Zona de acción anclada al pie */}
                        <div
                          className={`mt-8 pt-6 border-t ${
                            isMidnight ? 'border-white/10' : 'border-[#EAEFF5]'
                          }`}
                        >
                          {isDirectWhatsApp ? (
                            <a
                              href={directWhatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={ctaClassName}
                            >
                              <span>{plan.ctaLabel}</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                openQualification(activeTabMeta.qualificationMarket, plan.name)
                              }
                              className={ctaClassName}
                            >
                              <span>{plan.ctaLabel}</span>
                              {isMidnight && (
                                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                              )}
                            </button>
                          )}

                          <p
                            className={`mt-3 text-center text-[11.5px] leading-[1.45] ${
                              isMidnight ? 'text-[#94A6C4]' : 'text-[#5B6576]'
                            }`}
                          >
                            {requiresQualification
                              ? QUALIFICATION_CONFIG.qualificationMicrocopy
                              : 'Oferta de entrada · Inicio directo por WhatsApp.'}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </section>

      <QualificationModal
        open={modalState.open}
        initialMarket={modalState.market}
        planName={modalState.planName}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
