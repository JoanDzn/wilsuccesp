'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { TrendingUp, MapPin, Calendar, Building2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3"
          >
            Trayectoria & Impacto
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F1EA]"
          >
            Experiencia Profesional
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#a1a3a8]"
          >
            Liderando la producción audiovisual, el diseño visual y la edición de video en marcas
            tecnológicas y creativas de vanguardia.
          </motion.p>
        </div>

        {/* Tarjetas rectangulares para cada puesto inspiradas en image_0.png */}
        <div className="space-y-6 sm:space-y-8">
          {PORTFOLIO_DATA.experiences.map((item, idx) => (
            <Card
              key={item.id}
              padding="lg"
              borderGlow={true}
              className="group border border-white/10 hover:border-[#2D726D]/50 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Información principal de la posición */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F4F1EA] group-hover:text-[#49b5ae] transition-colors">
                      {item.role}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1 rounded-full bg-white/5 text-[#e2a868] border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-[#e2a868]" />
                      <span>{item.dateRange}</span>
                    </div>
                  </div>

                  {/* Compañía y ubicación */}
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#a1a3a8] mb-5">
                    <div className="flex items-center gap-1.5 font-medium text-[#F4F1EA]/90">
                      <Building2 className="w-4 h-4 text-[#49b5ae]" />
                      <span>{item.company}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#6b6e78]" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Breve párrafo de logros y responsabilidades */}
                  <p className="text-sm sm:text-base text-[#a1a3a8] leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>

                  {/* Pequeña sección requerida de "Métricas Clave de Logros" */}
                  <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#121317]/80 border border-white/10 text-xs sm:text-sm font-medium text-[#F4F1EA]">
                    <span className="flex items-center gap-1.5 text-[#49b5ae] font-semibold uppercase tracking-wider text-[11px]">
                      <TrendingUp className="w-4 h-4 text-[#e2a868]" />
                      Métricas Clave de Logros:
                    </span>
                    <span className="text-[#F4F1EA] font-semibold">{item.keyMetric}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
