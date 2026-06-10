'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Transaction, CATEGORY_COLORS } from '@/types/finance';
import { formatCurrency, formatDate } from '@/lib/storage';
import {
  UtensilsCrossed,
  Gamepad2,
  Car,
  ShoppingBag,
  FileText,
  Heart,
  GraduationCap,
  Wallet,
  TrendingUp,
  Briefcase,
  Building2,
  MoreHorizontal,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Makanan: UtensilsCrossed,
  Hiburan: Gamepad2,
  Transportasi: Car,
  Belanja: ShoppingBag,
  Tagihan: FileText,
  Kesehatan: Heart,
  Pendidikan: GraduationCap,
  Gaji: Wallet,
  Investasi: TrendingUp,
  Freelance: Briefcase,
  Bisnis: Building2,
  Lainnya: MoreHorizontal,
};

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export default function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const Icon = CATEGORY_ICONS[transaction.category] ?? MoreHorizontal;
  const color = CATEGORY_COLORS[transaction.category] ?? '#6b7280';
  const isIncome = transaction.type === 'income';

  const handleDeleteClick = () => {
    if (confirmDelete) {
      setIsDeleting(true);
      setTimeout(() => onDelete(transaction.id), 200);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  return (
    <div
      className={`
        flex items-center gap-4 py-3.5 px-4 rounded-xl
        border border-transparent
        hover:bg-slate-50 dark:hover:bg-white/[0.03]
        hover:border-slate-100 dark:hover:border-white/[0.06]
        transition-all duration-200 group
        ${isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
      `}
    >
      {/* Category Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${color}18`, border: `1px solid ${color}30` }}
      >
        <Icon size={16} style={{ color }} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
          {transaction.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
            style={{ backgroundColor: `${color}18`, color }}
          >
            {transaction.category}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-white/30">
            {formatDate(transaction.date)}
          </span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p
          className={`text-sm font-bold ${
            isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </p>
      </div>

      {/* Delete Button */}
      <button
        id={`btn-delete-${transaction.id}`}
        onClick={handleDeleteClick}
        className={`
          ml-1 p-2 rounded-lg transition-all duration-200 flex-shrink-0
          opacity-0 group-hover:opacity-100
          ${confirmDelete
            ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 opacity-100'
            : 'text-slate-300 dark:text-white/20 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10'
          }
        `}
        title={confirmDelete ? 'Klik lagi untuk hapus' : 'Hapus transaksi'}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
