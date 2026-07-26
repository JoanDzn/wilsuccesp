'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Building, Layers, Shield, Compass } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const getCompanyLogo = (company: string) => {
    if (company.includes('PerkUp')) {
      return (
        <div className="flex items-center gap-2 font-bold text-lg text-[#F4F1EA]">
          <span className="p-1.5 rounded-lg bg-gradient-to-br from-[#2D726D] to-[#1e4643] text-white">
            <Sparkles className="w-4 h-4" />
          </span>
          <span>PerkUp</span>
        </div>
      );
    }
    if (company.includes('Stripe')) {
      return (
        <div className="flex items-center gap-2 font-bold text-lg text-[#F4F1EA]">
          <span className="p-1.5 rounded-lg bg-[#e2a868]/20 text-[#e2a868]">
            <Layers className="w-4 h-4" />
          </span>
          <span>Stripe Partner Suite</span>
        </div>
      );
    }
    if (company.includes('ISMS')) {
      return (
        <div className="flex items-center gap-2 font-bold text-lg text-[#F4F1EA]">
          <span className="p-1.5 rounded-lg bg-[#2D726D]/20 text-[#49b5ae]">
            <Shield className="w-4 h-4" />
          </span>
          <span>ISMS Connect</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 font-bold text-lg text-[#F4F1EA]">
        <span className="p-1.5 rounded-lg bg-white/10 text-white">
          <Compass className="w-4 h-4" />
        </span>
        <span>FLYR Hospitality</span>
      </div>
    );
  };

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3"
          >
            Confianza & Excelencia
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F1EA]"
          >
            Lo que dicen mis clientes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#a1a3a8]"
          >
            Colaboraciones de éxito con empresas tecnológicas de alto rendimiento.
          </motion.p>
        </div>

        {/* Cuadrícula de testimonios inspirada en image_0.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PORTFOLIO_DATA.testimonials.map((test, index) => (
            <Card
              key={test.id}
              padding="lg"
              borderGlow={true}
              className="flex flex-col justify-between border border-white/10 hover:border-[#2D726D]/50 transition-all duration-500 bg-[#16171c]/70"
            >
              <div>
                {/* Logotipo/emblema de compañía */}
                <div className="flex items-center justify-between mb-6">
                  {getCompanyLogo(test.company)}
                  <Quote className="w-6 h-6 text-[#2D726D]/40" />
                </div>

                {/* Cita corta y poderosa */}
                <p className="text-base sm:text-lg text-[#F4F1EA] font-normal leading-relaxed mb-8 italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Nombre y cargo del autor */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#F4F1EA]">{test.author}</h4>
                  <p className="text-xs text-[#a1a3a8] mt-0.5">{test.role}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#e2a868] px-3 py-1 rounded-full bg-[#e2a868]/10">
                  {test.company}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
