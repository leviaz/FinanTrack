import React from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export function HistoryScreen() {
  return (
    <ThemedView style={{ flex: 1, padding: 16, gap: 12 }}>
      <ThemedText type="title">Histórico</ThemedText>
      <ThemedText>Lista de transações + filtros por data e categoria.</ThemedText>
    </ThemedView>
  );
}

