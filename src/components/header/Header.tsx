'use client';

import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onOpenContact?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // Bloquear scroll de fondo cuando el menú fullscreen está abierto
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  // Cerrar menú con tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { label: 'home', href: '#' },
    { label: 'work', href: '#projects' },
    { label: 'skills', href: '#skills' },
    { label: 'about', href: '#experience' },
    { label: 'blog', href: '#blog' },
    { label: 'faq', href: '#faq' },
    { label: 'contact', href: '#contact' },
  ];

  return (
    <>
      {/* Header flotante ultra-minimalista estilo Oliver Latta (extraweg) */}
      <header className="fixed top-0 left-0 right-0 z-40 py-6 sm:py-10 px-6 sm:px-12 pointer-events-none flex items-start justify-between">
        {/* Disparador del menú (Izquierda) - Icono minimalista de 2 líneas */}
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú de navegación editorial"
            className="group flex flex-col justify-center gap-1.5 w-10 h-10 p-2 rounded-full hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
          >
            <span className="w-6 h-0.5 bg-[#F4F1EA] group-hover:bg-[#49b5ae] transition-colors" />
            <span className="w-4 h-0.5 bg-[#F4F1EA] group-hover:w-6 group-hover:bg-[#e2a868] transition-all duration-300" />
          </button>
        </div>

        {/* Firma editorial superior derecha (Derecha) */}
        <div className="pointer-events-auto text-right select-none">
          <p className="text-sm sm:text-base font-normal text-[#F4F1EA] tracking-tight">
            The work of <span className="font-bold">Wilson Alvarado</span>
          </p>
          <p className="text-xs sm:text-sm text-[#a1a3a8] tracking-wide">
            Visual Designer, Video Editor.
          </p>
        </div>
      </header>

      {/* Menú Desplegable Fullscreen estilo extraweg (Imagen 2) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#0e0f12]/98 backdrop-blur-3xl flex flex-col justify-between p-6 sm:p-12"
          >
            {/* Cabecera superior del modal de menú */}
            <div className="flex items-start justify-between">
              {/* Botón de cierre en el mismo lugar que el trigger */}
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú de navegación"
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#F4F1EA] hover:text-[#49b5ae] hover:bg-white/5 transition-colors text-2xl focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Mismo crédito a la derecha para consistencia visual */}
              <div className="text-right select-none">
                <p className="text-sm sm:text-base font-normal text-[#F4F1EA] tracking-tight">
                  The work of <span className="font-bold">Wilson Alvarado</span>
                </p>
                <p className="text-xs sm:text-sm text-[#a1a3a8] tracking-wide">
                  Visual Designer, Video Editor.
                </p>
              </div>
            </div>

            {/* Cuadrícula central de navegación editorial (estilo Imagen 2) */}
            <div className="my-auto max-w-5xl mx-auto w-full py-8">
              <nav aria-label="Navegación principal editorial">
                <div className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-16 gap-y-6 sm:gap-y-10 text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-center">
                  {navItems.map((item, index) => {
                    const isActive = activeLink === item.label;

                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        onClick={() => {
                          setActiveLink(item.label);
                          setMenuOpen(false);
                          if (item.label === 'contact') {
                            onOpenContact?.();
                          }
                        }}
                        className={`lowercase transition-all duration-300 hover:scale-105 ${
                          isActive
                            ? 'text-[#e2a868] underline decoration-[#e2a868]/40 decoration-2 underline-offset-8'
                            : 'text-[#F4F1EA] hover:text-[#49b5ae]'
                        }`}
                      >
                        {item.label}
                      </motion.a>
                    );
                  })}
                </div>

                {/* Línea de acción — connect — al estilo de la referencia */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="mt-12 sm:mt-16 flex items-center justify-center"
                >
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenContact?.();
                    }}
                    className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-[#49b5ae] hover:text-[#e2a868] transition-colors"
                  >
                    <span>— connect —</span>
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </motion.div>
              </nav>
            </div>

            {/* Pie inferior del menú con redes sociales y conmutador de tema */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-[#a1a3a8]">
              <div className="flex items-center gap-6">
                {PORTFOLIO_DATA.socials
                  .filter((social) => social.name !== 'Email')
                  .map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F4F1EA] transition-colors uppercase tracking-widest font-medium"
                    >
                      {social.name}
                    </a>
                  ))}
              </div>

              <div className="flex items-center gap-4">
                <span className="text-[#6b6e78] uppercase tracking-widest">Tema</span>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
