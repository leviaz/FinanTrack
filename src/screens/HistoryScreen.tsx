import React from 'react';

import { ScrollView, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useTransactions } from '@/src/context/TransactionsContext';
import { useToast } from '@/src/context/ToastContext';
import { Card } from '@/src/ui/Card';
import { PrimaryButton } from '@/src/ui/PrimaryButton';
import { Palette } from '@/src/ui/palette';

export function HistoryScreen() {
  const { transactions, deleteTransaction } = useTransactions();
  const { showToast } = useToast();

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 28 }}>
        <View style={{ gap: 2 }}>
          <ThemedText type="title">Histórico</ThemedText>
          <ThemedText style={{ color: Palette.mutedText }}>
            Tudo que entrou e saiu — sem complicação
          </ThemedText>
        </View>

      {transactions.length === 0 ? (
        <Card>
          <ThemedText type="defaultSemiBold">Ainda não tem nada aqui</ThemedText>
          <ThemedText style={{ color: Palette.mutedText, marginTop: 6 }}>
            Vá em “Adicionar” e registre sua primeira transação.
          </ThemedText>
        </Card>
      ) : (
        <View style={{ gap: 10 }}>
          {transactions.slice(0, 50).map((t) => {
            const isExpense = t.tipo === 'despesa';
            const accent = isExpense ? Palette.red : Palette.green;
            const accentSoft = isExpense ? Palette.redSoft : Palette.greenSoft;

            return (
              <Card key={t.id} style={{ padding: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 14,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: accentSoft,
                      borderWidth: 1,
                      borderColor: `${accent}33`,
                    }}>
                    <IconSymbol
                      name={isExpense ? 'trash.fill' : 'plus.circle.fill'}
                      size={20}
                      color={accent}
                    />
                  </View>

                  <View style={{ flex: 1, gap: 4 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                      <ThemedText type="defaultSemiBold" numberOfLines={1} style={{ flex: 1 }}>
                        {t.categoria}
                      </ThemedText>
                      <ThemedText type="defaultSemiBold" style={{ color: accent }}>
                        {isExpense ? '-' : '+'} R$ {t.valor.toFixed(2)}
                      </ThemedText>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <IconSymbol name="calendar" size={16} color={Palette.mutedText} />
                      <ThemedText style={{ color: Palette.mutedText }}>{t.data}</ThemedText>
                    </View>

                    {t.descricao ? (
                      <ThemedText style={{ color: Palette.mutedText }} numberOfLines={2}>
                        {t.descricao}
                      </ThemedText>
                    ) : null}
                  </View>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 }}>
                  <PrimaryButton
                    title="Excluir"
                    icon="trash.fill"
                    variant="danger"
                    onPress={() => {
                      deleteTransaction(t.id);
                      showToast('Transação excluída', 'danger');
                    }}
                    style={{ paddingVertical: 10, paddingHorizontal: 12 }}
                  />
                </View>
              </Card>
            );
          })}
        </View>
      )}
      </ScrollView>
    </ThemedView>
  );
}

