'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { NEVERAND_DATA, getWhatsAppUrl } from '@/data/neverandData';
import { NeverandLogo } from './NeverandLogo';

const NAV_REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

interface HeaderProps {
  revealed?: boolean;
}

export function Header({ revealed = true }: HeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const contactHref = getWhatsAppUrl();
  const showNav = Boolean(prefersReducedMotion || revealed);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 pointer-events-none transition-[padding] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'pt-3 sm:pt-4 px-3 sm:px-6' : 'pt-0 px-0'
        }`}
      >
        <motion.div
          initial={showNav ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
          animate={showNav ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: 0.65, ease: NAV_REVEAL_EASE }}
          className={`relative ${showNav ? 'pointer-events-auto' : 'pointer-events-none'} mx-auto flex items-center justify-between gap-4 transition-[max-width,height,padding,border-radius,background-color,border-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? 'max-w-[980px] h-[60px] px-4 sm:px-5 rounded-full bg-[var(--nv-nav-pill-bg)] backdrop-blur-xl border border-[var(--nv-nav-pill-border)] shadow-[var(--nv-nav-pill-shadow)]'
              : 'max-w-7xl h-[80px] px-5 sm:px-8 rounded-none bg-transparent border border-transparent shadow-none'
          }`}
        >
          {/* Izquierda: Logo geométrico Nv en negro */}
          <a
            href="#inicio"
            aria-label="Neverand Agency — Inicio"
            className="inline-flex items-center shrink-0 rounded-full py-1 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[var(--nv-accent)]"
          >
            <NeverandLogo
              variant="light"
              size={scrolled ? 'md' : 'lg'}
              showText={false}
            />
          </a>

          {/* Centro: 3 enlaces geométricamente centrados con independencia del ancho del CTA */}
          <nav
            aria-label="Navegación principal"
            className={`hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center transition-[gap] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled ? 'gap-7 lg:gap-9' : 'gap-9 lg:gap-11'
            }`}
          >
            {NEVERAND_DATA.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14.5px] font-medium text-[var(--nv-ink-2)] hover:text-[var(--nv-ink)] transition-colors duration-200 tracking-[-0.01em] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Derecha: Botón CTA píldora en #1B64F2 */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white font-medium tracking-[-0.01em] shadow-[0_6px_18px_-6px_rgba(27,100,242,0.45)] transition-all duration-200 whitespace-nowrap ${
                scrolled ? 'px-4.5 py-2 text-[13.5px]' : 'px-5.5 py-2.5 text-[14px]'
              }`}
            >
              <span>Contactar</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Móvil: Botón hamburguesa */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--nv-line-strong)] bg-[var(--nv-card)] text-[var(--nv-ink)] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <span className="flex flex-col gap-1 w-4" aria-hidden="true">
                <span className="block h-[1.5px] w-full bg-current rounded-full" />
                <span className="block h-[1.5px] w-full bg-current rounded-full" />
                <span className="block h-[1.5px] w-full bg-current rounded-full" />
              </span>
            )}
          </button>
        </motion.div>
      </header>

      {/* Menú móvil a pantalla completa (100dvh) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="md:hidden fixed inset-0 z-50 h-[100dvh] w-full flex flex-col justify-between bg-[var(--nv-bg)] text-[var(--nv-ink)] overflow-y-auto"
        >
          <div className="flex items-center justify-between px-5 h-[80px] border-b border-[var(--nv-line)] shrink-0">
            <a
              href="#inicio"
              onClick={() => setMobileOpen(false)}
              aria-label="Neverand Agency — Inicio"
              className="inline-flex items-center"
            >
              <NeverandLogo variant="light" size="lg" showText={false} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--nv-line-strong)] bg-[var(--nv-card)] text-[var(--nv-ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav
            aria-label="Navegación móvil"
            className="flex-1 flex flex-col justify-center px-6 py-8"
          >
            {NEVERAND_DATA.navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="nv-enter-up group flex items-center justify-between py-5 border-b border-[var(--nv-line)] first:border-t"
                style={{ '--nv-delay': `${idx * 45}ms` } as React.CSSProperties}
              >
                <span className="text-[30px] font-semibold tracking-[-0.035em] text-[var(--nv-ink)] group-hover:text-[var(--nv-accent-text)] transition-colors">
                  {link.label}
                </span>
                <span className="text-[12px] font-medium text-[var(--nv-ink-3)] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="px-6 pb-8 pt-5 border-t border-[var(--nv-line)] shrink-0">
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1B64F2] hover:bg-[#1550C4] text-white px-6 py-4 text-[15px] font-semibold transition-colors"
            >
              <span>Contactar</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 text-center text-[12px] text-[var(--nv-ink-3)]">
              {NEVERAND_DATA.brand.handle}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
