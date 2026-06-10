'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import GlowCard from '@/components/ui/GlowCard';
import { TrendDataPoint } from '@/types/finance';
import { formatCurrency } from '@/lib/storage';
import { BarChart2 } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface TrendChartProps {
  data: TrendDataPoint[];
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { theme } = useTheme();
  if (active && payload && payload.length) {
    return (
      <div
        className={`rounded-xl px-4 py-3 shadow-xl min-w-[160px] border ${
          theme === 'dark'
            ? 'bg-[#0f172a] border-white/10'
            : 'bg-white border-slate-200'
        }`}
      >
        <p className="text-xs text-slate-500 dark:text-white/50 mb-2 font-medium">{label}</p>
        {payload.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-slate-400 dark:text-white/40 capitalize">
                {item.name}
              </span>
            </div>
            <span className="text-xs font-semibold" style={{ color: item.color }}>
              {formatCurrency(item.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

function CustomLegend() {
  return (
    <div className="flex justify-center gap-6 mt-1">
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-0.5 rounded-full bg-emerald-500" />
        <span className="text-[11px] text-slate-400 dark:text-white/40">Pemasukan</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-0.5 rounded-full bg-rose-500" />
        <span className="text-[11px] text-slate-400 dark:text-white/40">Pengeluaran</span>
      </div>
    </div>
  );
}

export default function TrendChart({ data }: TrendChartProps) {
  const { theme } = useTheme();
  const hasData = data.some((d) => d.pemasukan > 0 || d.pengeluaran > 0);

  const gridColor =
    theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.06)';
  const axisColor =
    theme === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.4)';

  return (
    <GlowCard className="p-6">
      <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-1 flex items-center gap-2">
        <BarChart2 size={18} className="text-slate-400 dark:text-white/60" />
        Tren Keuangan
      </h2>
      <p className="text-xs text-slate-400 dark:text-white/30 mb-4">7 hari terakhir</p>

      {!hasData ? (
        <div className="flex flex-col items-center justify-center h-[220px] text-center">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-200 dark:border-white/10 flex items-center justify-center mb-3">
            <BarChart2 size={24} className="text-slate-300 dark:text-white/20" />
          </div>
          <p className="text-sm text-slate-400 dark:text-white/30">Belum ada data tren</p>
          <p className="text-xs text-slate-300 dark:text-white/20 mt-1">
            Tambahkan beberapa transaksi
          </p>
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: axisColor }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: axisColor }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => {
                  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}jt`;
                  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}rb`;
                  return v;
                }}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="pemasukan"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#gradIncome)"
                animationDuration={800}
              />
              <Area
                type="monotone"
                dataKey="pengeluaran"
                stroke="#f43f5e"
                strokeWidth={2}
                fill="url(#gradExpense)"
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
          <CustomLegend />
        </>
      )}
    </GlowCard>
  );
}
