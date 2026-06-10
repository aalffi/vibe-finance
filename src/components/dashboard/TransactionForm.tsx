'use client';

import { useState, FormEvent } from 'react';
import { Plus, DollarSign, Tag, Calendar, FileText } from 'lucide-react';
import GlowCard from '@/components/ui/GlowCard';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Transaction,
  TransactionType,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  Category,
} from '@/types/finance';

interface TransactionFormProps {
  onAdd: (data: Omit<Transaction, 'id' | 'createdAt'>) => void;
}

export default function TransactionForm({ onAdd }: TransactionFormProps) {
  const { theme } = useTheme();
  const [type, setType] = useState<TransactionType>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Makanan');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shake, setShake] = useState(false);

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'income' ? 'Gaji' : 'Makanan');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setAmount(val);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsSubmitting(true);
    onAdd({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date(date).toISOString(),
    });

    setTimeout(() => {
      setTitle('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      setIsSubmitting(false);
    }, 300);
  };

  const formatDisplayAmount = (val: string) => {
    if (!val) return '';
    return Number(val).toLocaleString('id-ID');
  };

  // Shared input class
  const inputCls = `
    w-full border rounded-xl px-4 py-3 text-sm transition-all duration-200 focus:outline-none
    bg-slate-50 dark:bg-white/[0.04]
    border-slate-200 dark:border-white/10
    text-slate-900 dark:text-white
    placeholder:text-slate-400 dark:placeholder:text-white/20
    focus:border-slate-400 dark:focus:border-white/25
    focus:bg-white dark:focus:bg-white/[0.06]
  `;

  const labelCls = 'text-xs font-medium mb-1.5 flex items-center gap-1.5 text-slate-500 dark:text-white/40';

  return (
    <GlowCard className="p-6">
      <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-5 flex items-center gap-2">
        <Plus size={18} className="text-slate-400 dark:text-white/60" />
        Tambah Transaksi
      </h2>

      <form onSubmit={handleSubmit} className={shake ? 'animate-[shake_0.4s_ease]' : ''}>
        {/* Type Toggle */}
        <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 mb-5 p-1 bg-slate-100/60 dark:bg-white/[0.02]">
          <button
            type="button"
            id="type-expense"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              type === 'expense'
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.15)]'
                : 'text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white/60'
            }`}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            id="type-income"
            onClick={() => handleTypeChange('income')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              type === 'income'
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                : 'text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white/60'
            }`}
          >
            Pemasukan
          </button>
        </div>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className={labelCls}>
              <FileText size={12} />
              Judul Transaksi
            </label>
            <input
              id="input-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="cth. Makan Siang, Gaji Bulanan..."
              className={inputCls}
            />
          </div>

          {/* Amount */}
          <div>
            <label className={labelCls}>
              <DollarSign size={12} />
              Nominal (Rp)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 dark:text-white/30 font-medium">
                Rp
              </span>
              <input
                id="input-amount"
                type="text"
                inputMode="numeric"
                value={formatDisplayAmount(amount)}
                onChange={handleAmountChange}
                placeholder="0"
                className={`${inputCls} pl-10`}
              />
            </div>
          </div>

          {/* Category & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>
                <Tag size={12} />
                Kategori
              </label>
              <select
                id="input-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className={`${inputCls} appearance-none cursor-pointer ${
                  theme === 'dark' ? '[color-scheme:dark]' : '[color-scheme:light]'
                }`}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelCls}>
                <Calendar size={12} />
                Tanggal
              </label>
              <input
                id="input-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`${inputCls} ${
                  theme === 'dark' ? '[color-scheme:dark]' : '[color-scheme:light]'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          id="btn-submit"
          type="submit"
          disabled={isSubmitting}
          className={`
            mt-5 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200
            flex items-center justify-center gap-2
            ${type === 'income'
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]'
              : 'bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 hover:shadow-[0_0_20px_rgba(244,63,94,0.15)]'
            }
            ${isSubmitting ? 'opacity-50 scale-95' : 'hover:scale-[1.02] active:scale-95'}
          `}
        >
          <Plus size={16} />
          {isSubmitting
            ? 'Menyimpan...'
            : `Tambah ${type === 'income' ? 'Pemasukan' : 'Pengeluaran'}`}
        </button>
      </form>
    </GlowCard>
  );
}
