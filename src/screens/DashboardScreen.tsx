import React from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export function DashboardScreen() {
  return (
    <ThemedView style={{ flex: 1, padding: 16, gap: 12 }}>
      <ThemedText type="title">Dashboard</ThemedText>
      <ThemedText>
        Aqui vai o resumo do mês: saldo, total de receitas, total de despesas e gráfico por
        categoria.
      </ThemedText>
    </ThemedView>
  );
}

