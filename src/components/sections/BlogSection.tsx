'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight, BookOpen } from 'lucide-react';

export const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs uppercase tracking-widest text-[#49b5ae] font-semibold mb-3"
          >
            Artículos & Insights
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F1EA]"
          >
            Reflexiones Creativas & Audiovisuales
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-[#a1a3a8]"
          >
            Perspectivas sobre edición de video, color grading, motion graphics y diseño visual de
            alto nivel.
          </motion.p>
        </div>

        {/* Cuadrícula de Artículos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {PORTFOLIO_DATA.blogPosts.map((post, idx) => (
            <Card
              key={post.id}
              padding="lg"
              borderGlow={true}
              className="group flex flex-col justify-between border border-white/10 hover:border-[#2D726D]/50 transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#a1a3a8] mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/5 font-semibold text-[#49b5ae] border border-white/10">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#e2a868]" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#F4F1EA] group-hover:text-[#e2a868] transition-colors mb-3 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-[#a1a3a8] leading-relaxed mb-6 font-normal">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#a1a3a8]">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#6b6e78]" />
                  <span>{post.date}</span>
                </div>
                <a
                  href={`#blog-${post.id}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#49b5ae] hover:text-[#e2a868] transition-colors"
                >
                  <span>Leer artículo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
