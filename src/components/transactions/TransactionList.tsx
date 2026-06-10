'use client';

import { ClipboardList } from 'lucide-react';
import GlowCard from '@/components/ui/GlowCard';
import TransactionItem from './TransactionItem';
import { Transaction } from '@/types/finance';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const isEmpty = transactions.length === 0;

  return (
    <GlowCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-800 dark:text-white flex items-center gap-2">
          <ClipboardList size={18} className="text-slate-400 dark:text-white/60" />
          Riwayat Transaksi
        </h2>
        {!isEmpty && (
          <span className="text-xs text-slate-400 dark:text-white/30 bg-slate-100 dark:bg-white/[0.05] px-2.5 py-1 rounded-full">
            {transactions.length} transaksi
          </span>
        )}
      </div>

      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 flex items-center justify-center mb-4">
            <ClipboardList size={28} className="text-slate-300 dark:text-white/15" />
          </div>
          <p className="text-sm font-medium text-slate-400 dark:text-white/30">
            Belum ada transaksi
          </p>
          <p className="text-xs text-slate-300 dark:text-white/20 mt-1.5 max-w-[200px]">
            Gunakan form di atas untuk mencatat pemasukan atau pengeluaran pertama Anda
          </p>
        </div>
      ) : (
        <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
          {transactions.map((txn) => (
            <TransactionItem key={txn.id} transaction={txn} onDelete={onDelete} />
          ))}
        </div>
      )}
    </GlowCard>
  );
}
