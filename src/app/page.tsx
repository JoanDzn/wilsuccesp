'use client';

import React, { useState } from 'react';
import { Header } from '@/components/header/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactModal';
import { Footer } from '@/components/footer/Footer';

export default function HomePage() {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-bg-dark text-text-main selection:bg-[#2D726D]/40 selection:text-[#F4F1EA]">
      {/* Navegación Principal del Portafolio */}
      <Header onOpenContact={() => setContactModalOpen(true)} />

      {/* Contenido Principal con Semántica HTML WCAG 2.1 AA */}
      <main className="flex-1 overflow-x-hidden">
        {/* Presentación Principal (Hero) */}
        <HeroSection />

        {/* Estudios de Caso de Proyectos Destacados */}
        <ProjectsSection />

        {/* Experiencia Profesional y Métricas Clave de Logros */}
        <ExperienceSection />

        {/* Cuadrícula Minimalista de Habilidades Técnicas */}
        <SkillsSection />

        {/* Testimonios de Clientes y Logos de Marcas */}
        <TestimonialsSection />

        {/* Artículos Creativos y Blog */}
        <BlogSection />

        {/* Acordeón de Preguntas Frecuentes */}
        <FaqSection />

        {/* Sección Principal de Contacto y Formulario */}
        <ContactSection
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
      </main>

      {/* Pie de Página */}
      <Footer />
    </div>
  );
}
