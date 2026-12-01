'use client';

import React from 'react';
import Image from 'next/image';

interface NeverandLogoProps {
  variant?: 'light' | 'dark';
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function NeverandLogo({
  variant = 'dark',
  showText = true,
  size = 'md',
  className = '',
}: NeverandLogoProps) {
  const isDark = variant === 'dark';
  const src = isDark ? '/images/neverand/logo-dark.png' : '/images/neverand/logo-light.png';

  const dimensions = {
    sm: { box: 'w-7 h-7', text: 'text-[14px]', sub: 'text-[9px]' },
    md: { box: 'w-10 h-10', text: 'text-[16px]', sub: 'text-[10px]' },
    lg: { box: 'w-12 h-12', text: 'text-[19px]', sub: 'text-[11px]' },
  }[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative ${dimensions.box} shrink-0 flex items-center justify-center ${
          isDark ? '' : 'overflow-hidden rounded-lg bg-white'
        }`}
      >
        <Image
          src={src}
          alt="Logo Neverand Agency"
          width={96}
          height={96}
          priority
          className={`w-full h-full object-contain ${
            isDark ? 'scale-[1.18]' : 'object-cover scale-[1.28] mix-blend-multiply'
          }`}
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`${dimensions.text} font-semibold tracking-[-0.03em] uppercase ${
              isDark ? 'text-[#F5F6FA]' : 'text-[#0E0E10]'
            }`}
          >
            Neverand
          </span>
          <span
            className={`${dimensions.sub} font-medium tracking-[0.14em] uppercase mt-0.5 ${
              isDark ? 'text-[#A1A6B4]' : 'text-[#5D5D66]'
            }`}
          >
            Agency
          </span>
        </span>
      )}
    </span>
  );
}
