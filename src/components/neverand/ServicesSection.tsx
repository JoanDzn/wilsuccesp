'use client';

import React from 'react';
import { ArrowRight, Check, Shield, Star, X, Zap } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl, type PricingPlan } from '@/data/neverandData';

function PlanIcon({ icon, featured }: { icon: PricingPlan['icon']; featured?: boolean }) {
  const Icon = icon === 'star' ? Star : icon === 'shield' ? Shield : Zap;

  return (
    <span
      className={`inline-flex items-center justify-center w-11 h-11 rounded-[14px] border transition-colors ${
        featured
          ? 'bg-[#1B64F2]/12 border-[#1B64F2]/30 text-[var(--nv-accent)]'
          : icon === 'shield'
            ? 'bg-[#1B64F2]/8 border-[#1B64F2]/22 text-[var(--nv-accent)]'
            : 'bg-[var(--nv-bg-studio)] border-[var(--nv-line)] text-[var(--nv-ink-2)]'
      }`}
    >
      <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
    </span>
  );
}

export function ServicesSection() {
  const { plans } = NEVERAND_DATA;

  return (
    <section
      id="planes"
      className="relative bg-[var(--nv-bg-studio)] py-24 sm:py-32 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-[680px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            {plans.label}
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            {plans.title}
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            {plans.subtitle}
          </p>
        </div>

        {/* Dos mercados diferenciados: Oferta Internacional (Done-For-You) y Oferta Local (Venezuela) */}
        <div className="mt-14 sm:mt-16 space-y-16 sm:space-y-20">
          {plans.markets.map((market, marketIdx) => (
            <div
              key={market.id}
              className={marketIdx > 0 ? 'pt-14 sm:pt-16 border-t border-[var(--nv-line)]' : ''}
            >
              <div className="max-w-3xl">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
                  {market.badge}
                </p>
                <h3 className="mt-2 text-[24px] sm:text-[28px] font-bold tracking-[-0.025em] leading-[1.15] text-[var(--nv-ink)]">
                  {market.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
                  {market.description}
                </p>
              </div>

              <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {market.items.map((plan) => {
                  const isFeatured = Boolean(plan.recommended);
                  const whatsappHref = getWhatsAppUrl(
                    `Hola Neverand Agency, quiero aplicar a ${plan.name} (${market.title}).`
                  );

                  return (
                    <article
                      key={plan.id}
                      className={`relative rounded-[26px] p-7 sm:p-8 flex flex-col transition-colors duration-200 ${
                        isFeatured
                          ? 'bg-[var(--nv-card)] border border-[#1B64F2]/75 shadow-[0_24px_60px_-24px_rgba(27,100,242,0.22)]'
                          : 'bg-[var(--nv-card)] border border-[var(--nv-line)] hover:border-[var(--nv-line-strong)] shadow-[0_2px_12px_-6px_rgba(17,17,17,0.04)]'
                      }`}
                    >
                      {isFeatured && plan.recommendedLabel && (
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1B64F2] px-4 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_20px_rgba(27,100,242,0.38)]">
                          {plan.recommendedLabel}
                        </span>
                      )}

                      {isFeatured && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent"
                        />
                      )}

                      <div>
                        <PlanIcon icon={plan.icon} featured={isFeatured} />

                        <h4 className="mt-5 text-[22px] sm:text-[24px] font-bold tracking-[-0.025em] text-[var(--nv-ink)]">
                          {plan.name}
                        </h4>
                        <p className="mt-2 text-[14px] leading-[1.55] text-[var(--nv-ink-2)] min-h-[42px]">
                          {plan.tagline}
                        </p>

                        <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
                          <span className="text-[30px] sm:text-[34px] font-bold tracking-[-0.03em] leading-none text-[var(--nv-ink)]">
                            {plan.price}
                          </span>
                          <span className="text-[14px] font-medium text-[var(--nv-ink-3)]">
                            {plan.period}
                          </span>
                        </div>
                        {plan.priceNote && (
                          <p className="mt-1.5 text-[12.5px] font-medium text-[var(--nv-ink-3)]">
                            {plan.priceNote}
                          </p>
                        )}

                        {/* Botón CTA píldora directo a WhatsApp */}
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[14px] font-medium tracking-[-0.01em] transition-all duration-200 ${
                            isFeatured
                              ? 'bg-[#1B64F2] hover:bg-[#1550C4] text-white shadow-[0_10px_26px_-8px_rgba(27,100,242,0.45)]'
                              : 'bg-white hover:bg-[var(--nv-bg-studio)] border border-[var(--nv-line-strong)] hover:border-[#9CA3AF] text-[var(--nv-ink)]'
                          }`}
                        >
                          <span>{plan.ctaLabel}</span>
                          {(isFeatured || plan.icon === 'shield') && (
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                          )}
                        </a>
                      </div>

                      <ul className="mt-7 pt-6 border-t border-[var(--nv-line)] space-y-3.5 flex-1">
                        {plan.features.map((feature) => (
                          <li
                            key={feature.text}
                            className={`flex items-start gap-3 text-[13.5px] leading-[1.45] ${
                              feature.included
                                ? 'text-[var(--nv-ink-soft)]'
                                : 'text-[var(--nv-ink-3)] opacity-60'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 w-[18px] h-[18px] rounded-full shrink-0 inline-flex items-center justify-center ${
                                feature.included
                                  ? 'bg-[#1B64F2]/12 text-[var(--nv-accent)]'
                                  : 'bg-[var(--nv-tile)] text-[var(--nv-ink-3)]'
                              }`}
                            >
                              {feature.included ? (
                                <Check className="w-2.5 h-2.5" strokeWidth={3} />
                              ) : (
                                <X className="w-2.5 h-2.5" strokeWidth={2.8} />
                              )}
                            </span>

                            <span className="flex flex-wrap items-center gap-1.5">
                              <span>{feature.text}</span>
                              {feature.badge && (
                                <span
                                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.06em] leading-none ${
                                    feature.badgeStyle === 'solid'
                                      ? 'bg-[#1B64F2] text-white'
                                      : 'bg-[#1B64F2]/12 border border-[#1B64F2]/25 text-[var(--nv-accent)]'
                                  }`}
                                >
                                  {feature.badge}
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-[13px] leading-[1.6] text-[var(--nv-ink-3)] max-w-4xl mx-auto">
          {plans.termsFootnote}
        </p>
      </div>
    </section>
  );
}
