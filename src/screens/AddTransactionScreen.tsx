import React from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export function AddTransactionScreen() {
  return (
    <ThemedView style={{ flex: 1, padding: 16, gap: 12 }}>
      <ThemedText type="title">Adicionar</ThemedText>
      <ThemedText>
        Formulário de cadastro de transação (tipo, valor, categoria, data e descrição).
      </ThemedText>
    </ThemedView>
  );
}

