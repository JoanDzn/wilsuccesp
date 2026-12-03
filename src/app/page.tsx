'use client';

import React, { useState, useCallback } from 'react';
import { Header } from '@/components/neverand/Header';
import { HeroSection } from '@/components/neverand/HeroSection';
import { MechanismSection } from '@/components/neverand/MechanismSection';
import { WorkSection } from '@/components/neverand/WorkSection';
import { ServicesSection } from '@/components/neverand/ServicesSection';
import { MetricsSection } from '@/components/neverand/MetricsSection';
import { FaqSection } from '@/components/neverand/FaqSection';
import { FinalCtaAndFooter } from '@/components/neverand/FinalCtaAndFooter';

export default function HomePage() {
  const [heroRevealed, setHeroRevealed] = useState(false);
  const handleHeroRevealDone = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--nv-bg)] text-[var(--nv-ink)]">
      <Header revealed={heroRevealed} />

      <main className="flex-1">
        <HeroSection onRevealDone={handleHeroRevealDone} />
        <MechanismSection />
        <WorkSection />
        <ServicesSection />
        <MetricsSection />
        <FaqSection />
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}
