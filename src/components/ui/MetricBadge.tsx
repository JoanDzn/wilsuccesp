'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MetricBadgeProps {
  label: string;
  value: string;
  accentColor?: 'teal' | 'gold' | 'white';
}

export const MetricBadge: React.FC<MetricBadgeProps> = ({
  label,
  value,
  accentColor = 'gold',
}) => {
  const valueColorMap = {
    teal: 'text-[#49b5ae]',
    gold: 'text-[#e2a868]',
    white: 'text-[#F4F1EA]',
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-1 p-3.5 sm:p-4 rounded-2xl bg-[#15161a]/80 border border-white/5 hover:border-white/15 transition-all duration-300"
    >
      <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#a1a3a8]">
        {label}
      </span>
      <span
        className={`text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight ${valueColorMap[accentColor]}`}
      >
        {value}
      </span>
    </motion.div>
  );
};
