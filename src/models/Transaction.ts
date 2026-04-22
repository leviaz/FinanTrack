export type TransactionType = 'receita' | 'despesa';

export type Transaction = {
  id: string;
  tipo: TransactionType;
  valor: number;
  categoria: string;
  /** ISO date (YYYY-MM-DD). */
  data: string;
  descricao: string;
};

export function createTransactionId() {
  // Simple, offline-safe ID (good enough for local AsyncStorage use).
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

