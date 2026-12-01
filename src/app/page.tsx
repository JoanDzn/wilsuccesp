'use client';

import React, { useState } from 'react';
import { Header } from '@/components/neverand/Header';
import { HeroSection } from '@/components/neverand/HeroSection';
import { ManifestoSection } from '@/components/neverand/ManifestoSection';
import { MechanismSection } from '@/components/neverand/MechanismSection';
import { ServicesSection } from '@/components/neverand/ServicesSection';
import { BeforeAfterSection } from '@/components/neverand/BeforeAfterSection';
import { MetricsSection } from '@/components/neverand/MetricsSection';
import { TestimonialsSection } from '@/components/neverand/TestimonialsSection';
import { FinalCtaAndFooter } from '@/components/neverand/FinalCtaAndFooter';
import { DiagnosticModal } from '@/components/neverand/DiagnosticModal';

export default function HomePage() {
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F5F6FA]">
      <Header />

      <main className="flex-1">
        <HeroSection onOpenDiagnostic={() => setDiagnosticOpen(true)} />
        <ManifestoSection />
        {/* Módulo conservado intacto: El Mecanismo */}
        <MechanismSection />
        <ServicesSection onOpenDiagnostic={() => setDiagnosticOpen(true)} />
        {/* Módulo conservado intacto: Paso 1 Comparador Antes / Después */}
        <BeforeAfterSection />
        <MetricsSection onOpenDiagnostic={() => setDiagnosticOpen(true)} />
        {/* Módulo conservado intacto: Carrusel de Creadores Reales */}
        <TestimonialsSection />
      </main>

      {/* Bloque #aplicar conservado intacto + Footer minimalista */}
      <FinalCtaAndFooter onOpenDiagnostic={() => setDiagnosticOpen(true)} />

      <DiagnosticModal
        isOpen={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
      />
    </div>
  );
}
