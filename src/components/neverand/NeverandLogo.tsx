'use client';

import React from 'react';
import Image from 'next/image';

interface NeverandLogoProps {
  variant?: 'auto' | 'light' | 'dark';
  showText?: boolean;
  collapsed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  decorative?: boolean;
  className?: string;
}

export function NeverandLogo({
  variant = 'auto',
  showText = true,
  collapsed = false,
  size = 'md',
  decorative = false,
  className = '',
}: NeverandLogoProps) {
  const isForcedDark = variant === 'dark';
  const isForcedLight = variant === 'light';

  const dimensions = {
    sm: { box: 'w-7 h-7', text: 'text-[14px]', sub: 'text-[9px]' },
    md: { box: 'w-11 h-11', text: 'text-[15px]', sub: 'text-[9px]' },
    lg: { box: 'w-14 h-14', text: 'text-[18px]', sub: 'text-[10px]' },
  }[size];

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <span className={`relative ${dimensions.box} shrink-0 flex items-center justify-center`}>
        <Image
          src="/images/neverand/logo-dark.png"
          alt={decorative ? '' : 'Logo Neverand Agency'}
          width={96}
          height={96}
          priority
          className={`w-full h-full object-contain scale-[1.18] transition-[filter] duration-200 ${
            isForcedDark
              ? ''
              : isForcedLight
                ? 'brightness-0'
                : 'nv-logo-mark'
          }`}
        />
      </span>
      {showText && (
        <span
          className={`flex flex-col leading-none overflow-hidden whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            collapsed
              ? 'max-w-0 opacity-0 ml-0 -translate-x-1'
              : 'max-w-[140px] opacity-100 ml-2.5 translate-x-0'
          }`}
        >
          <span
            className={`${dimensions.text} font-semibold tracking-[-0.03em] uppercase ${
              isForcedDark
                ? 'text-[#F5F6FA]'
                : isForcedLight
                  ? 'text-[#0E1117]'
                  : 'text-[var(--nv-ink)]'
            }`}
          >
            Neverand
          </span>
          <span
            className={`${dimensions.sub} font-medium tracking-[0.14em] uppercase mt-0.5 ${
              isForcedDark
                ? 'text-[#A1A6B4]'
                : isForcedLight
                  ? 'text-[#4C5363]'
                  : 'text-[var(--nv-ink-2)]'
            }`}
          >
            Agency
          </span>
        </span>
      )}
    </span>
  );
}
