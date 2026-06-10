import { Transaction, TrendDataPoint } from '@/types/finance';

const STORAGE_KEY = 'vibe-finance-transactions';

export function getTransactions(): Transaction[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Transaction[];
  } catch {
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    console.error('Gagal menyimpan ke localStorage');
  }
}

export function generateId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateString));
}

export function buildTrendData(transactions: Transaction[]): TrendDataPoint[] {
  const map = new Map<string, { pemasukan: number; pengeluaran: number }>();

  // Get last 7 days
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    map.set(key, { pemasukan: 0, pengeluaran: 0 });
  }

  transactions.forEach((t) => {
    const key = t.date.split('T')[0];
    if (map.has(key)) {
      const entry = map.get(key)!;
      if (t.type === 'income') {
        entry.pemasukan += t.amount;
      } else {
        entry.pengeluaran += t.amount;
      }
    }
  });

  return Array.from(map.entries()).map(([date, vals]) => ({
    date: new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(
      new Date(date)
    ),
    ...vals,
  }));
}
