'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Tag } from '@/components/ui/Tag';
import { motion } from 'framer-motion';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3"
          >
            Capacidades & Dominio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F1EA]"
          >
            Habilidades Técnicas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#a1a3a8]"
          >
            Una combinación de maestría en edición de video, color grading y excelencia en el diseño
            visual de interfaces.
          </motion.p>
        </div>

        {/* Nube de etiquetas minimalistas inspirada en image_0.png */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-8 sm:p-12 rounded-3xl bg-[#16171c]/40 border border-white/5 backdrop-blur-xl"
        >
          {PORTFOLIO_DATA.skills.map((skill, index) => {
            const isMore = skill === '+ More';
            const isCreativeCore =
              skill.includes('Premiere') ||
              skill.includes('After') ||
              skill.includes('DaVinci') ||
              skill.includes('Cinema') ||
              skill.includes('UI Design') ||
              skill.includes('Motion');

            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
              >
                <Tag
                  variant={isMore || isCreativeCore ? 'accent' : 'default'}
                  className={
                    isCreativeCore
                      ? 'border-[#2D726D]/50 bg-[#2D726D]/15 text-[#49b5ae] font-semibold'
                      : ''
                  }
                >
                  {skill}
                </Tag>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
