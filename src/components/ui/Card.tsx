'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  borderGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = true,
  padding = 'lg',
  borderGlow = false,
  ...props
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-5 sm:p-6',
    md: 'p-6 sm:p-8',
    lg: 'p-8 sm:p-10 lg:p-12',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        hoverEffect
          ? {
              y: -5,
              transition: { duration: 0.3, ease: 'easeOut' },
            }
          : undefined
      }
      className={twMerge(
        clsx(
          'relative rounded-3xl overflow-hidden glass-card transition-shadow duration-500',
          paddingStyles[padding],
          borderGlow && 'hover:border-[#2D726D]/60 hover:shadow-[0_0_30px_-5px_rgba(45,114,109,0.25)]',
          className
        )
      )}
      {...props}
    >
      {/* Luz ambiental difusa en la parte superior del card */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#2D726D]/15 to-transparent blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
