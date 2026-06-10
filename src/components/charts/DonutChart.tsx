'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import GlowCard from '@/components/ui/GlowCard';
import { ChartDataPoint } from '@/types/finance';
import { formatCurrency } from '@/lib/storage';
import { PieChart as PieIcon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface DonutChartProps {
  data: ChartDataPoint[];
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: ChartDataPoint }>;
}

function CustomTooltip({ active, payload }: TooltipProps) {
  const { theme } = useTheme();
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div
        className={`rounded-xl px-4 py-3 shadow-xl border ${
          theme === 'dark'
            ? 'bg-[#0f172a] border-white/10'
            : 'bg-white border-slate-200'
        }`}
      >
        <p className="text-xs text-slate-500 dark:text-white/50 mb-1">{item.name}</p>
        <p className="text-sm font-bold" style={{ color: item.payload.color }}>
          {formatCurrency(item.value)}
        </p>
      </div>
    );
  }
  return null;
}

interface LegendProps {
  payload?: Array<{ value: string; color: string }>;
}

function CustomLegend({ payload }: LegendProps) {
  if (!payload) return null;
  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-3">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-[11px] text-slate-500 dark:text-white/50">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function DonutChart({ data }: DonutChartProps) {
  const isEmpty = data.length === 0;

  return (
    <GlowCard className="p-6">
      <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-1 flex items-center gap-2">
        <PieIcon size={18} className="text-slate-400 dark:text-white/60" />
        Distribusi Pengeluaran
      </h2>
      <p className="text-xs text-slate-400 dark:text-white/30 mb-4">Berdasarkan kategori</p>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center h-[220px] text-center">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-200 dark:border-white/10 flex items-center justify-center mb-3">
            <PieIcon size={24} className="text-slate-300 dark:text-white/20" />
          </div>
          <p className="text-sm text-slate-400 dark:text-white/30">Belum ada data pengeluaran</p>
          <p className="text-xs text-slate-300 dark:text-white/20 mt-1">
            Tambahkan transaksi pengeluaran
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              animationBegin={0}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="transparent"
                  style={{ filter: `drop-shadow(0 0 6px ${entry.color}50)` }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </GlowCard>
  );
}
