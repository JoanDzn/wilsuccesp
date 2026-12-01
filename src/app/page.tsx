'use client';

import React from 'react';
import { Header } from '@/components/neverand/Header';
import { HeroSection } from '@/components/neverand/HeroSection';
import { MechanismSection } from '@/components/neverand/MechanismSection';
import { WorkSection } from '@/components/neverand/WorkSection';
import { ServicesSection } from '@/components/neverand/ServicesSection';
import { MetricsSection } from '@/components/neverand/MetricsSection';
import { FinalCtaAndFooter } from '@/components/neverand/FinalCtaAndFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--nv-bg)] text-[var(--nv-ink)]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <MechanismSection />
        <WorkSection />
        <ServicesSection />
        <MetricsSection />
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
