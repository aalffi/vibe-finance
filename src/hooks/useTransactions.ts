'use client';

import { useReducer, useEffect, useMemo } from 'react';
import { Transaction, FinanceSummary, ChartDataPoint, TrendDataPoint, CATEGORY_COLORS } from '@/types/finance';
import { getTransactions, saveTransactions, generateId, buildTrendData } from '@/lib/storage';

type Action =
  | { type: 'LOAD'; payload: Transaction[] }
  | { type: 'ADD'; payload: Omit<Transaction, 'id' | 'createdAt'> }
  | { type: 'DELETE'; payload: string }
  | { type: 'CLEAR' };

function reducer(state: Transaction[], action: Action): Transaction[] {
  switch (action.type) {
    case 'LOAD':
      return action.payload;
    case 'ADD': {
      const newTxn: Transaction = {
        ...action.payload,
        id: generateId(),
        createdAt: Date.now(),
      };
      return [newTxn, ...state];
    }
    case 'DELETE':
      return state.filter((t) => t.id !== action.payload);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function useTransactions() {
  const [transactions, dispatch] = useReducer(reducer, []);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = getTransactions();
    dispatch({ type: 'LOAD', payload: saved });
  }, []);

  // Sync to localStorage on every change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const summary: FinanceSummary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      balance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
    };
  }, [transactions]);

  const donutData: ChartDataPoint[] = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const categoryMap = new Map<string, number>();
    expenses.forEach((t) => {
      categoryMap.set(t.category, (categoryMap.get(t.category) ?? 0) + t.amount);
    });
    return Array.from(categoryMap.entries()).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] ?? '#6b7280',
    }));
  }, [transactions]);

  const trendData: TrendDataPoint[] = useMemo(() => {
    return buildTrendData(transactions);
  }, [transactions]);

  const addTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    dispatch({ type: 'ADD', payload: data });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  const clearAll = () => {
    dispatch({ type: 'CLEAR' });
  };

  return {
    transactions,
    summary,
    donutData,
    trendData,
    addTransaction,
    deleteTransaction,
    clearAll,
  };
}
