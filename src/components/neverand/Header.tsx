'use client';

import React, { useState, useEffect } from 'react';
import { NeverandLogo } from './NeverandLogo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#09090B]/90 backdrop-blur-md border-b border-white/8'
          : 'bg-[#09090B]/65 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-center">
        <a
          href="#inicio"
          aria-label="Neverand Agency — Inicio"
          className="nv-enter-logo inline-flex items-center justify-center rounded-lg p-1 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
        >
          <NeverandLogo variant="dark" size="lg" showText={false} />
        </a>
      </div>
    </header>
  );
}
