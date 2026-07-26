'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Modo Claro' : 'Modo Oscuro'}
      className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-[#1e2025]/80 hover:bg-[#282a32] text-sm text-[#F4F1EA] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#49b5ae] group"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{
            scale: isDark ? 1 : 0,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : 90,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute text-[#e2a868]"
        >
          <Moon className="w-4 h-4 fill-[#e2a868]/20" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            scale: isDark ? 0 : 1,
            opacity: isDark ? 0 : 1,
            rotate: isDark ? -90 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute text-[#e2a868]"
        >
          <Sun className="w-4 h-4 fill-[#e2a868]/20" />
        </motion.div>
      </div>
      <span className="text-xs font-medium tracking-wide hidden sm:inline-block">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};
