'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className,
  href,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 font-medium tracking-wide transition-all duration-300 rounded-full focus-visible:outline-2 focus-visible:outline-[#49b5ae] select-none disabled:opacity-50 disabled:pointer-events-none';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#2D726D] to-[#388D87] hover:from-[#388D87] hover:to-[#49b5ae] text-white shadow-[0_0_20px_-5px_rgba(45,114,109,0.5)] hover:shadow-[0_0_25px_-2px_rgba(45,114,109,0.7)] border border-white/10',
    secondary:
      'bg-[#1e2026] hover:bg-[#282a33] text-[#F4F1EA] border border-white/15 hover:border-white/30 shadow-sm',
    outline:
      'bg-transparent hover:bg-white/5 text-[#F4F1EA] border border-white/20 hover:border-white/40',
    ghost:
      'bg-transparent hover:bg-white/5 text-[#F4F1EA] border border-transparent',
  };

  const sizeStyles = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="w-4 h-4 flex items-center justify-center">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="w-4 h-4 flex items-center justify-center">{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}
      {...props}
    >
      {content}
    </motion.button>
  );
};
