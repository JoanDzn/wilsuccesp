'use client';

import React from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { Mail, ShieldCheck } from 'lucide-react';
import { LinkedinIcon, GithubIcon, TwitterIcon } from '@/components/ui/SocialIcons';

export const Footer: React.FC = () => {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Linkedin':
        return <LinkedinIcon className="w-4 h-4" />;
      case 'Github':
        return <GithubIcon className="w-4 h-4" />;
      case 'Twitter':
        return <TwitterIcon className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-white/10 py-12 sm:py-16 bg-[#0f1014] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/5">
          {/* Logotipo minimalista */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2D726D] to-[#1e4643] flex items-center justify-center border border-white/15">
              <span className="font-bold text-white text-sm">WA</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-[#F4F1EA]">
                {PORTFOLIO_DATA.personal.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#a1a3a8]">
                {PORTFOLIO_DATA.personal.name} • Video Editing & UI/UX
              </span>
            </div>
          </div>

          {/* Enlaces sociales (LinkedIn, GitHub, Twitter) requeridos */}
          <div className="flex items-center gap-3">
            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Perfil en ${social.name}`}
                className="p-3 rounded-full bg-[#16171c] hover:bg-[#2D726D]/20 text-[#a1a3a8] hover:text-[#e2a868] border border-white/10 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#49b5ae]"
              >
                {getSocialIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>

        {/* Breve texto de Contacto y accesibilidad */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6b6e78]">
          <p>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name} ({PORTFOLIO_DATA.personal.brandName}). Todos los
            derechos reservados.
          </p>

          <div className="flex items-center gap-2 text-[#a1a3a8]">
            <ShieldCheck className="w-4 h-4 text-[#49b5ae]" />
            <span>Diseño accesible WCAG 2.1 AA • Next.js 15 SSR/SSG</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
