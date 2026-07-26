'use client';

import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onOpenContact?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-header py-3 sm:py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-5 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logotipo minimalista a la izquierda */}
        <a
          href="#"
          aria-label="Inicio - Wilson Alvarado Wilsuccesp"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#49b5ae] rounded-xl"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2D726D] to-[#1e4643] flex items-center justify-center border border-white/15 shadow-[0_0_15px_-3px_rgba(45,114,109,0.4)] group-hover:scale-105 transition-transform duration-300">
            <span className="font-bold text-white text-sm tracking-tighter">WA</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-base tracking-tight text-[#F4F1EA] group-hover:text-[#49b5ae] transition-colors">
              {PORTFOLIO_DATA.personal.brandName}
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest text-[#a1a3a8] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 font-medium">
              Video & UI/UX
            </span>
          </div>
        </a>

        {/* Menú de navegación a la derecha (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-[#16171c]/60 backdrop-blur-md">
          {PORTFOLIO_DATA.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-xs lg:text-sm font-medium text-[#F4F1EA]/80 hover:text-[#e2a868] transition-colors duration-200 rounded-full hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Acciones derecha: Conmutador de tema y Botón CTA */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button
            size="sm"
            onClick={onOpenContact}
            href="#contact"
            icon={<ArrowUpRight className="w-3.5 h-3.5" />}
          >
            {PORTFOLIO_DATA.personal.ctaText}
          </Button>
        </div>

        {/* Botón menú móvil */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            className="p-2.5 rounded-full border border-white/10 bg-[#1e2026] text-[#F4F1EA] hover:bg-[#282a32] transition-colors focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil plegable */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden glass-header border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {PORTFOLIO_DATA.navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#F4F1EA] hover:text-[#e2a868] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10">
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact?.();
                  }}
                  href="#contact"
                  className="w-full"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  {PORTFOLIO_DATA.personal.ctaText}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
