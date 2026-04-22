import React from 'react';

import { ScrollView, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTransactions } from '@/src/context/TransactionsContext';
import { Card } from '@/src/ui/Card';
import { Palette } from '@/src/ui/palette';

export function DashboardScreen() {
  const { balance, totalIncome, totalExpense, transactions } = useTransactions();

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 28 }}>
        <View style={{ gap: 2 }}>
          <ThemedText type="title">FinanTrack</ThemedText>
          <ThemedText style={{ color: Palette.mutedText }}>
            Visão geral rápida do seu mês
          </ThemedText>
        </View>

        <Card style={{ padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ gap: 6 }}>
              <ThemedText style={{ color: Palette.mutedText }}>Saldo atual</ThemedText>
              <ThemedText type="title" style={{ fontSize: 34, lineHeight: 36 }}>
                R$ {balance.toFixed(2)}
              </ThemedText>
            </View>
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
              <IconSymbol name="chart.pie.fill" size={22} color={Palette.green} />
            </View>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: Palette.greenSoft,
                  borderWidth: 1,
                  borderColor: `${Palette.green}33`,
                }}>
                <IconSymbol name="plus.circle.fill" size={18} color={Palette.green} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText style={{ color: Palette.mutedText }}>Receitas</ThemedText>
                <ThemedText type="defaultSemiBold">R$ {totalIncome.toFixed(2)}</ThemedText>
              </View>
            </View>
          </Card>

          <Card style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: Palette.redSoft,
                  borderWidth: 1,
                  borderColor: `${Palette.red}33`,
                }}>
                <IconSymbol name="trash.fill" size={18} color={Palette.red} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText style={{ color: Palette.mutedText }}>Despesas</ThemedText>
                <ThemedText type="defaultSemiBold">R$ {totalExpense.toFixed(2)}</ThemedText>
              </View>
            </View>
          </Card>
        </View>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <ThemedText type="defaultSemiBold">Transações cadastradas</ThemedText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <IconSymbol name="list.bullet" size={18} color={Palette.mutedText} />
              <ThemedText type="defaultSemiBold">{transactions.length}</ThemedText>
            </View>
          </View>
          <ThemedText style={{ color: Palette.mutedText, marginTop: 6 }}>
            Dica: registre tudo na hora para manter o saldo real.
          </ThemedText>
        </Card>
      </ScrollView>
    </ThemedView>
  );
}

