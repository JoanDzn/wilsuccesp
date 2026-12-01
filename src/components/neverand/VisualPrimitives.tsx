'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export function VerifiedCheck({
  tone = 'blue',
  className = 'w-4 h-4',
}: {
  tone?: 'blue' | 'sky' | 'cobalt';
  className?: string;
}) {
  const fill =
    tone === 'sky' ? '#38BDF8' : tone === 'cobalt' ? '#2563EB' : '#3B82F6';
  const checkColor = tone === 'sky' ? '#09090B' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path
        d="M12 2.2l2.36 1.72 2.91-.05.87 2.79 2.38 1.69-.92 2.77.92 2.77-2.38 1.69-.87 2.79-2.91-.05L12 21.8l-2.36-1.72-2.91.05-.87-2.79-2.38-1.69.92-2.77-.92-2.77 2.38-1.69.87-2.79 2.91.05L12 2.2z"
        fill={fill}
      />
      <path
        d="M8.6 12.2l2.2 2.2 4.7-4.8"
        stroke={checkColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlatformIcons({ compact = false }: { compact?: boolean }) {
  const size = compact ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
      {/* Instagram */}
      <svg viewBox="0 0 24 24" className={`${size} shrink-0`} fill="none">
        <defs>
          <linearGradient id="nvIgGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="45%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#515BD4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#nvIgGrad)" />
        <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="2.6" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="15.8" cy="8.2" r="0.9" fill="#FFFFFF" />
      </svg>

      {/* YouTube */}
      <svg viewBox="0 0 24 24" className={`${size} shrink-0`} fill="none">
        <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0033" />
        <path d="M10 9.2L15.4 12L10 14.8V9.2Z" fill="#FFFFFF" />
      </svg>
    </span>
  );
}

export function OrganicUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 22"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full ${className || 'h-[14px] sm:h-[18px]'}`}
    >
      <path
        d="M4 11.5C82 4.5 232 3.2 356 9.8"
        stroke="#1B64F2"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M24 18.2C118 12.6 244 12.2 342 16.5"
        stroke="#60A5FA"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
    </svg>
  );
}

export function CurvedFormulaArrow({
  direction,
  className = '',
}: {
  direction: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 46 44"
      fill="none"
      aria-hidden="true"
      className={`w-8 h-8 sm:w-10 sm:h-10 shrink-0 ${
        direction === 'right' ? '-scale-x-100' : ''
      } ${className}`}
    >
      <path
        d="M11 4C8 20 16 33 38 35"
        stroke="#3B82F6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M31.5 29.5L39 35.2L31.2 40.2"
        stroke="#3B82F6"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TactileCtaButton({
  children,
  onClick,
  size = 'lg',
  className = '',
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  size?: 'sm' | 'lg' | 'xl';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const sizing = {
    sm: 'nv-cta-3d-sm px-4 py-2 text-[13px] rounded-[12px] min-h-[38px]',
    lg: 'nv-cta-3d px-8 py-3.5 text-[16px] sm:text-[17px] rounded-[16px] min-h-[54px] sm:min-h-[56px]',
    xl: 'nv-cta-3d px-10 py-4 text-[17px] rounded-[18px] min-h-[58px] sm:min-h-[60px]',
  }[size];

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] cursor-pointer select-none ${sizing} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.3} />
    </button>
  );
}
