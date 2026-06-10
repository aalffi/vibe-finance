'use client';

import Header from '@/components/layout/Header';
import SummaryCards from '@/components/dashboard/SummaryCards';
import TransactionForm from '@/components/dashboard/TransactionForm';
import DonutChart from '@/components/charts/DonutChart';
import TrendChart from '@/components/charts/TrendChart';
import TransactionList from '@/components/transactions/TransactionList';
import { useTransactions } from '@/hooks/useTransactions';

export default function HomePage() {
  const {
    transactions,
    summary,
    donutData,
    trendData,
    addTransaction,
    deleteTransaction,
    clearAll,
  } = useTransactions();

  return (
    <div className="min-h-screen flex flex-col">
      <Header onClearAll={clearAll} transactionCount={transactions.length} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-6 py-6 space-y-6">
        {/* Summary Cards */}
        <section
          aria-label="Ringkasan Keuangan"
          className="animate-fade-in-up"
          style={{ animationDelay: '0ms' }}
        >
          <SummaryCards summary={summary} />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up"
              style={{ animationDelay: '80ms' }}
            >
              <TrendChart data={trendData} />
              <DonutChart data={donutData} />
            </div>

            <section
              aria-label="Riwayat Transaksi"
              className="animate-fade-in-up"
              style={{ animationDelay: '160ms' }}
            >
              <TransactionList transactions={transactions} onDelete={deleteTransaction} />
            </section>
          </div>

          {/* Right Column: Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <TransactionForm onAdd={addTransaction} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-[11px] text-slate-400 dark:text-white/20 border-t border-slate-200 dark:border-white/[0.04] transition-colors duration-300">
        VibeFinance - by aalffi
      </footer>
    </div>
  );
}
