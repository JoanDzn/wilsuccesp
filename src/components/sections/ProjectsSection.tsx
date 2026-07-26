'use client';

import React, { useState } from 'react';
import { PORTFOLIO_DATA, CaseStudy } from '@/data/portfolioData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MetricBadge } from '@/components/ui/MetricBadge';
import { CodeArtCanvas } from '@/components/ui/CodeArtCanvas';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3"
          >
            Producción Audiovisual & Diseño Visual
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F1EA]"
          >
            Estudios de Caso de Proyectos Destacados
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#a1a3a8]"
          >
            Piezas publicitarias, documentales corporativos, motion graphics y diseño visual de
            alto rendimiento con estética minimalista.
          </motion.p>
        </div>

        {/* Tarjetas rectangulares grandes inspiradas en image_1.png y image_2.png */}
        <div className="space-y-12 sm:space-y-16">
          {PORTFOLIO_DATA.caseStudies.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <Card
                key={project.id}
                padding="lg"
                borderGlow={true}
                className="group border border-white/10 hover:border-[#2D726D]/50 transition-all duration-500"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    !isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Columna de Contenido (7 columnas) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F4F1EA] group-hover:text-[#49b5ae] transition-colors mb-4">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#a1a3a8] leading-relaxed mb-8 font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Bloque de métricas clave similar a image_1.png y image_2.png */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
                      {project.metrics.engagement && (
                        <MetricBadge
                          label="Engagement"
                          value={project.metrics.engagement}
                          accentColor="gold"
                        />
                      )}
                      {project.metrics.satisfaction && (
                        <MetricBadge
                          label="User Satisfaction"
                          value={project.metrics.satisfaction}
                          accentColor="teal"
                        />
                      )}
                      {project.metrics.conversion && (
                        <MetricBadge
                          label="Conversion Rate"
                          value={project.metrics.conversion}
                          accentColor="gold"
                        />
                      )}
                      {project.metrics.usability && (
                        <MetricBadge
                          label="Usability"
                          value={project.metrics.usability}
                          accentColor="teal"
                        />
                      )}
                      {project.metrics.retention && (
                        <MetricBadge
                          label="User Retention"
                          value={project.metrics.retention}
                          accentColor="white"
                        />
                      )}
                    </div>

                    {/* Botón minimalista 'Ver estudio de caso' rounded-full */}
                    <div>
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() => setSelectedCase(project)}
                        icon={<ArrowUpRight className="w-4 h-4 text-[#e2a868]" />}
                        className="rounded-full bg-[#1e2026] hover:bg-[#282a33] border border-white/10 text-xs sm:text-sm font-semibold"
                      >
                        Ver estudio de caso
                      </Button>
                    </div>
                  </div>

                  {/* Columna de Arte de Código / Visualización abstracta (5 columnas) */}
                  <div className="lg:col-span-5 w-full">
                    <CodeArtCanvas
                      artType={project.artType}
                      className="group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl"
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Modal interactivo de Detalle del Estudio de Caso */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#16171c] border border-white/15 p-6 sm:p-8 lg:p-10 text-[#F4F1EA] shadow-2xl"
            >
              <button
                onClick={() => setSelectedCase(null)}
                aria-label="Cerrar modal de caso de estudio"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#a1a3a8] hover:text-[#F4F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs uppercase tracking-widest text-[#49b5ae] font-semibold">
                {selectedCase.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mt-2 mb-4 text-[#F4F1EA]">
                {selectedCase.title}
              </h3>
              <p className="text-sm sm:text-base text-[#a1a3a8] leading-relaxed mb-8">
                {selectedCase.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
                {selectedCase.metrics.engagement && (
                  <MetricBadge
                    label="Engagement"
                    value={selectedCase.metrics.engagement}
                    accentColor="gold"
                  />
                )}
                {selectedCase.metrics.satisfaction && (
                  <MetricBadge
                    label="User Satisfaction"
                    value={selectedCase.metrics.satisfaction}
                    accentColor="teal"
                  />
                )}
                {selectedCase.metrics.conversion && (
                  <MetricBadge
                    label="Conversion Rate"
                    value={selectedCase.metrics.conversion}
                    accentColor="gold"
                  />
                )}
                {selectedCase.metrics.usability && (
                  <MetricBadge
                    label="Usability"
                    value={selectedCase.metrics.usability}
                    accentColor="teal"
                  />
                )}
                {selectedCase.metrics.retention && (
                  <MetricBadge
                    label="User Retention"
                    value={selectedCase.metrics.retention}
                    accentColor="white"
                  />
                )}
              </div>

              <div className="mb-8">
                <CodeArtCanvas artType={selectedCase.artType} className="h-56 sm:h-64" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 pt-6 border-t border-white/10 text-xs sm:text-sm">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 font-semibold text-[#49b5ae] mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Edición de Grado Cinemático</span>
                  </div>
                  <p className="text-[#a1a3a8]">
                    Montaje y ritmo narrativo con Adobe Premiere Pro y After Effects en resoluciones 4K
                    para el mayor impacto visual.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 font-semibold text-[#e2a868] mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Color Grading de Lujo</span>
                  </div>
                  <p className="text-[#a1a3a8]">
                    Etalonaje profesional en DaVinci Resolve inspirándose en estándares de cine y
                    publicidad premium.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 font-semibold text-[#49b5ae] mb-2">
                    <Zap className="w-4 h-4" />
                    <span>Diseño Sonoro & UI/UX</span>
                  </div>
                  <p className="text-[#a1a3a8]">
                    Sincronización milimétrica de audio espaciado e interfaces accesibles y modernas
                    para una experiencia total.
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setSelectedCase(null)} variant="primary" size="sm">
                  Cerrar estudio
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
