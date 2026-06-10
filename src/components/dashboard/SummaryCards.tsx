'use client';

import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import GlowCard from '@/components/ui/GlowCard';
import AnimatedNumber from '@/components/ui/AnimatedNumber';
import { FinanceSummary } from '@/types/finance';

interface SummaryCardsProps {
  summary: FinanceSummary;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Total Saldo',
      value: summary.balance,
      icon: Wallet,
      color: 'blue' as const,
      textColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-600 dark:text-blue-400',
      description: 'Pemasukan - Pengeluaran',
    },
    {
      label: 'Total Pemasukan',
      value: summary.totalIncome,
      icon: TrendingUp,
      color: 'emerald' as const,
      textColor: 'text-emerald-600 dark:text-emerald-400',
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      description: 'Semua pemasukan',
    },
    {
      label: 'Total Pengeluaran',
      value: summary.totalExpense,
      icon: TrendingDown,
      color: 'rose' as const,
      textColor: 'text-rose-600 dark:text-rose-400',
      iconBg: 'bg-rose-500/10',
      iconColor: 'text-rose-600 dark:text-rose-400',
      description: 'Semua pengeluaran',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <GlowCard key={card.label} color={card.color} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-white/50 mb-1">
                  {card.label}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-white/30">
                  {card.description}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl ${card.iconBg}`}>
                <Icon size={20} className={card.iconColor} />
              </div>
            </div>
            <AnimatedNumber
              value={card.value}
              className={`text-2xl font-bold tracking-tight ${card.textColor}`}
              duration={900}
            />
          </GlowCard>
        );
      })}
    </div>
  );
}
