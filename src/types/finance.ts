export type TransactionType = 'income' | 'expense';

export type IncomeCategory = 'Gaji' | 'Investasi' | 'Freelance' | 'Bisnis' | 'Lainnya';
export type ExpenseCategory =
  | 'Makanan'
  | 'Hiburan'
  | 'Transportasi'
  | 'Belanja'
  | 'Tagihan'
  | 'Kesehatan'
  | 'Pendidikan'
  | 'Lainnya';

export type Category = IncomeCategory | ExpenseCategory;

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string; // ISO string
  createdAt: number; // timestamp for sorting
}

export interface FinanceSummary {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface TrendDataPoint {
  date: string;
  pemasukan: number;
  pengeluaran: number;
}

export const INCOME_CATEGORIES: IncomeCategory[] = [
  'Gaji',
  'Investasi',
  'Freelance',
  'Bisnis',
  'Lainnya',
];

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Makanan',
  'Hiburan',
  'Transportasi',
  'Belanja',
  'Tagihan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya',
];

export const CATEGORY_COLORS: Record<string, string> = {
  // Income
  Gaji: '#10b981',
  Investasi: '#06b6d4',
  Freelance: '#8b5cf6',
  Bisnis: '#f59e0b',
  // Expense
  Makanan: '#f43f5e',
  Hiburan: '#ec4899',
  Transportasi: '#f97316',
  Belanja: '#a855f7',
  Tagihan: '#64748b',
  Kesehatan: '#14b8a6',
  Pendidikan: '#3b82f6',
  Lainnya: '#6b7280',
};
