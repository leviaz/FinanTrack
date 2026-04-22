import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import type { Transaction, TransactionType } from '@/src/models/Transaction';
import { createTransactionId } from '@/src/models/Transaction';
import { loadTransactions, saveTransactions } from '@/src/services/storage';

type AddTransactionInput = {
  tipo: TransactionType;
  valor: number;
  categoria: string;
  data: string;
  descricao: string;
};

type EditTransactionInput = Partial<Omit<Transaction, 'id'>> & { id: string };

type TransactionsContextValue = {
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  balance: number;
  addTransaction: (input: AddTransactionInput) => void;
  editTransaction: (input: EditTransactionInput) => void;
  deleteTransaction: (id: string) => void;
  reload: () => Promise<void>;
};

const TransactionsContext = createContext<TransactionsContextValue | null>(null);

export function TransactionsProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const reload = async () => {
    const items = await loadTransactions();
    setTransactions((current) => {
      // Avoid clobbering local changes that happened before the initial load finished.
      if (!hydrated && current.length > 0) return current;
      return items;
    });
    setHydrated(true);
  };

  useEffect(() => {
    void reload();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveTransactions(transactions);
  }, [transactions, hydrated]);

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.tipo === 'receita').reduce((sum, t) => sum + t.valor, 0),
    [transactions],
  );

  const totalExpense = useMemo(
    () => transactions.filter((t) => t.tipo === 'despesa').reduce((sum, t) => sum + t.valor, 0),
    [transactions],
  );

  const balance = totalIncome - totalExpense;

  const value = useMemo<TransactionsContextValue>(
    () => ({
      transactions,
      totalIncome,
      totalExpense,
      balance,
      addTransaction: (input) => {
        const next: Transaction = {
          id: createTransactionId(),
          ...input,
        };
        setTransactions((prev) => [next, ...prev]);
      },
      editTransaction: (input) => {
        setTransactions((prev) =>
          prev.map((t) => (t.id === input.id ? { ...t, ...input } : t)),
        );
      },
      deleteTransaction: (id) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
      },
      reload,
    }),
    [transactions, totalIncome, totalExpense, balance],
  );

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}

export function useTransactions() {
  const ctx = useContext(TransactionsContext);
  if (!ctx) throw new Error('useTransactions must be used within TransactionsProvider');
  return ctx;
}

