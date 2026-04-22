import React from 'react';

import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTransactions } from '@/src/context/TransactionsContext';
import { Card } from '@/src/ui/Card';
import { PrimaryButton } from '@/src/ui/PrimaryButton';
import { Palette } from '@/src/ui/palette';

export function AddTransactionScreen() {
  const { transactions } = useTransactions();

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 28 }}>
        <View style={{ gap: 2 }}>
          <ThemedText type="title">Adicionar</ThemedText>
          <ThemedText style={{ color: Palette.mutedText }}>
            Registre em poucos segundos e mantenha o saldo real
          </ThemedText>
        </View>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: Palette.greenSoft,
                borderWidth: 1,
                borderColor: `${Palette.green}33`,
              }}>
              <IconSymbol name="tag.fill" size={20} color={Palette.green} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <ThemedText type="defaultSemiBold">Você já cadastrou</ThemedText>
              <ThemedText style={{ color: Palette.mutedText }}>
                {transactions.length} transaç{transactions.length === 1 ? 'ão' : 'ões'}
              </ThemedText>
            </View>
          </View>
        </Card>

        <PrimaryButton
          title="Nova transação"
          icon="plus.circle.fill"
          onPress={() => router.push('/modal')}
        />

        <Card>
          <ThemedText type="defaultSemiBold">Dica rápida</ThemedText>
          <ThemedText style={{ color: Palette.mutedText, marginTop: 6 }}>
            Categorias simples (Alimentação, Transporte, Lazer) já dão clareza imediata nos gráficos.
          </ThemedText>
        </Card>
      </ScrollView>
    </ThemedView>
  );
}

