'use client';

import { useState } from 'react';
import { Trash2, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface HeaderProps {
  onClearAll: () => void;
  transactionCount: number;
}

export default function Header({ onClearAll, transactionCount }: HeaderProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleClear = () => {
    if (showConfirm) {
      onClearAll();
      setShowConfirm(false);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-white/[0.06] bg-slate-50/80 dark:bg-[#0a0a0a]/80 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/30 to-blue-500/20 border border-emerald-500/20 flex items-center justify-center">
            <Sparkles size={18} className="text-emerald-500 dark:text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-white/60 bg-clip-text text-transparent leading-none">
              VibeFinance
            </h1>
            <p className="text-[10px] text-slate-400 dark:text-white/30 mt-0.5 leading-none">
              Lacak keuangan pribadimu
            </p>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            id="btn-theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="p-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-slate-500 dark:text-white/40 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-400/40 dark:hover:border-emerald-400/30 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all duration-200"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Clear All */}
          {transactionCount > 0 && (
            <button
              id="btn-clear-all"
              onClick={handleClear}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium
                transition-all duration-200
                ${showConfirm
                  ? 'bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                  : 'text-slate-400 dark:text-white/30 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-transparent'
                }
              `}
            >
              <Trash2 size={13} />
              {showConfirm ? 'Yakin? Klik lagi' : 'Hapus Semua'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
