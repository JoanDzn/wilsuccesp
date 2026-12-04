'use client';

import React from 'react';
import { ArrowRight, Check, Shield, Star, Zap } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl, type PricingPlan } from '@/data/neverandData';
import { ScrollReveal } from './ScrollReveal';

const PLAN_ORDER = ['local-sprint', 'local-retainer', 'intl-trimestral', 'intl-mensual'] as const;

const MARKET_TAG: Record<string, string> = {
  'local-venezuela': 'Local · Venezuela',
  internacional: 'Internacional · DFY',
};

function PlanIcon({ icon, featured }: { icon: PricingPlan['icon']; featured?: boolean }) {
  const Icon = icon === 'star' ? Star : icon === 'shield' ? Shield : Zap;

  return (
    <span
      className={`inline-flex items-center justify-center w-9 h-9 rounded-[12px] border transition-colors shrink-0 ${
        featured
          ? 'bg-[#1B64F2]/12 border-[#1B64F2]/30 text-[var(--nv-accent)]'
          : icon === 'shield'
            ? 'bg-[#1B64F2]/8 border-[#1B64F2]/22 text-[var(--nv-accent)]'
            : 'bg-[var(--nv-bg-studio)] border-[var(--nv-line)] text-[var(--nv-ink-2)]'
      }`}
    >
      <Icon className="w-4 h-4" strokeWidth={1.8} />
    </span>
  );
}

export function ServicesSection() {
  const { plans } = NEVERAND_DATA;

  const orderedPlans = plans.markets
    .flatMap((market) =>
      market.items.map((plan) => ({
        plan,
        marketTitle: market.title,
        marketTag: MARKET_TAG[market.id] ?? market.badge,
      }))
    )
    .sort((a, b) => {
      const idxA = PLAN_ORDER.indexOf(a.plan.id as (typeof PLAN_ORDER)[number]);
      const idxB = PLAN_ORDER.indexOf(b.plan.id as (typeof PLAN_ORDER)[number]);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

  return (
    <section
      id="planes"
      className="relative bg-[var(--nv-bg-studio)] py-20 sm:py-24 border-t border-[var(--nv-line)]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <ScrollReveal variant="heading" className="max-w-[700px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--nv-accent)]">
            {plans.label}
          </p>
          <h2 className="mt-3.5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.032em] leading-[1.06] text-[var(--nv-ink)] text-balance">
            {plans.title}
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-normal leading-[1.6] text-[var(--nv-ink-2)]">
            {plans.subtitle}
          </p>
        </ScrollReveal>

        {/* 4 planes compactos en una sola fila sin precios */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {orderedPlans.map(({ plan, marketTitle, marketTag }, idx) => {
            const isFeatured = Boolean(plan.recommended);
            const whatsappHref = getWhatsAppUrl(
              `Hola Neverand Agency, quiero aplicar a ${plan.name} (${marketTitle}).`
            );

            return (
              <ScrollReveal
                key={plan.id}
                variant="scale"
                delay={idx * 75}
                className="flex"
              >
                <article
                  className={`relative w-full rounded-[22px] p-5 flex flex-col transition-colors duration-200 ${
                    isFeatured
                      ? 'bg-[var(--nv-card)] border-[1.5px] border-[#1B64F2] shadow-[0_24px_60px_-24px_rgba(27,100,242,0.24)]'
                      : 'bg-[var(--nv-card)] border border-[var(--nv-line)] hover:border-[var(--nv-line-strong)] shadow-[0_2px_12px_-6px_rgba(17,17,17,0.04)]'
                  }`}
                >
                  {isFeatured && plan.recommendedLabel && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-[#1B64F2] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.11em] text-white shadow-[0_6px_18px_rgba(27,100,242,0.4)]">
                      {plan.recommendedLabel}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <PlanIcon icon={plan.icon} featured={isFeatured} />
                      <span className="rounded-full bg-[var(--nv-bg-studio)] border border-[var(--nv-line)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--nv-ink-2)] text-right leading-tight">
                        {marketTag}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[18px] xl:text-[19px] font-bold tracking-[-0.025em] leading-[1.22] text-[var(--nv-ink)] lg:min-h-[46px]">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.5] text-[var(--nv-ink-2)] lg:min-h-[60px]">
                      {plan.tagline}
                    </p>

                    {/* Botón CTA píldora directo a WhatsApp */}
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-center transition-all duration-200 ${
                        isFeatured
                          ? 'bg-[#1B64F2] hover:bg-[#1550C4] text-white shadow-[0_10px_26px_-8px_rgba(27,100,242,0.45)]'
                          : 'bg-white hover:bg-[var(--nv-bg-studio)] border border-[var(--nv-line-strong)] hover:border-[#9CA3AF] text-[var(--nv-ink)]'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      {(isFeatured || plan.icon === 'shield') && (
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                      )}
                    </a>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[var(--nv-line)] space-y-2.5 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[var(--nv-ink-soft)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-[17px] h-[17px] rounded-full shrink-0 inline-flex items-center justify-center bg-[#1B64F2]/12 text-[var(--nv-accent)]"
                        >
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>

                        <span className="flex flex-wrap items-center gap-1.5">
                          <span>{feature.text}</span>
                          {feature.badge && (
                            <span
                              className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] leading-none ${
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
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
