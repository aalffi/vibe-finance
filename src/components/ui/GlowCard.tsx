'use client';

import React from 'react';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  color?: 'emerald' | 'rose' | 'blue' | 'default';
  onClick?: () => void;
}

const glowStyles = {
  emerald: {
    border: 'border-emerald-500/20 dark:border-emerald-500/30',
    glow: 'shadow-[0_0_24px_rgba(16,185,129,0.08)] dark:shadow-[0_0_24px_rgba(16,185,129,0.12)]',
    hover:
      'hover:shadow-[0_0_32px_rgba(16,185,129,0.18)] dark:hover:shadow-[0_0_32px_rgba(16,185,129,0.22)] hover:border-emerald-500/40 dark:hover:border-emerald-500/50',
  },
  rose: {
    border: 'border-rose-500/20 dark:border-rose-500/30',
    glow: 'shadow-[0_0_24px_rgba(244,63,94,0.08)] dark:shadow-[0_0_24px_rgba(244,63,94,0.12)]',
    hover:
      'hover:shadow-[0_0_32px_rgba(244,63,94,0.18)] dark:hover:shadow-[0_0_32px_rgba(244,63,94,0.22)] hover:border-rose-500/40 dark:hover:border-rose-500/50',
  },
  blue: {
    border: 'border-blue-500/20 dark:border-blue-500/30',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.08)] dark:shadow-[0_0_24px_rgba(59,130,246,0.12)]',
    hover:
      'hover:shadow-[0_0_32px_rgba(59,130,246,0.18)] dark:hover:shadow-[0_0_32px_rgba(59,130,246,0.22)] hover:border-blue-500/40 dark:hover:border-blue-500/50',
  },
  default: {
    border: 'border-slate-200 dark:border-white/10',
    glow: 'shadow-sm dark:shadow-[0_0_16px_rgba(255,255,255,0.04)]',
    hover:
      'hover:shadow-md dark:hover:shadow-[0_0_24px_rgba(255,255,255,0.08)] hover:border-slate-300 dark:hover:border-white/20',
  },
};

export default function GlowCard({
  children,
  className = '',
  color = 'default',
  onClick,
}: GlowCardProps) {
  const styles = glowStyles[color];
  return (
    <div
      onClick={onClick}
      className={`
        relative rounded-2xl border
        bg-white dark:bg-white/[0.03]
        backdrop-blur-sm
        transition-all duration-300 ease-out
        ${styles.border} ${styles.glow} ${styles.hover}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-900/[0.02] dark:from-white/[0.04] to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
