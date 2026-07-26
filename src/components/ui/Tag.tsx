'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface TagProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'accent' | 'outlined';
  icon?: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({
  children,
  className,
  variant = 'default',
  icon,
}) => {
  const variantStyles = {
    default:
      'bg-[#1e2026] text-[#F4F1EA] border border-white/10 hover:border-white/25 hover:bg-[#272a33]',
    accent:
      'bg-[#2D726D]/20 text-[#49b5ae] border border-[#2D726D]/40 hover:bg-[#2D726D]/30',
    outlined:
      'bg-transparent text-[#F4F1EA] border border-white/15 hover:border-white/30 hover:bg-white/5',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={twMerge(
        clsx(
          'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 select-none shadow-sm',
          variantStyles[variant],
          className
        )
      )}
    >
      {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </motion.span>
  );
};
