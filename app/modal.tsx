import React from 'react';

import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Palette } from '@/src/ui/palette';
import type { TransactionType } from '@/src/models/Transaction';
import { useTransactions } from '@/src/context/TransactionsContext';
import { useToast } from '@/src/context/ToastContext';
import { Card } from '@/src/ui/Card';
import { PrimaryButton } from '@/src/ui/PrimaryButton';
import { TextField } from '@/src/ui/TextField';

export default function ModalScreen() {
  const { addTransaction } = useTransactions();
  const { showToast } = useToast();

  const [tipo, setTipo] = React.useState<TransactionType>('despesa');
  const [valor, setValor] = React.useState('');
  const [categoria, setCategoria] = React.useState('');
  const [data, setData] = React.useState(() => new Date().toISOString().slice(0, 10));
  const [descricao, setDescricao] = React.useState('');

  const submit = () => {
    const parsedValor = Number(valor.replace(',', '.'));
    if (!Number.isFinite(parsedValor) || parsedValor <= 0) {
      Alert.alert('Valor inválido', 'Digite um valor maior que 0.');
      return;
    }
    if (!categoria.trim()) {
      Alert.alert('Categoria obrigatória', 'Digite uma categoria (ex.: Alimentação).');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      Alert.alert('Data inválida', 'Use o formato YYYY-MM-DD (ex.: 2026-04-20).');
      return;
    }

    addTransaction({
      tipo,
      valor: parsedValor,
      categoria: categoria.trim(),
      data,
      descricao: descricao.trim(),
    });

    showToast('Transação adicionada');
    router.back();
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={{ gap: 2 }}>
          <ThemedText type="title">Nova transação</ThemedText>
          <ThemedText style={{ color: Palette.mutedText }}>
            Preencha e salve — leva menos de 10 segundos
          </ThemedText>
        </View>

        <Card style={{ padding: 14 }}>
          <ThemedText type="defaultSemiBold">Tipo</ThemedText>
          <View style={styles.row}>
            <PrimaryButton
              title="Despesa"
              icon="trash.fill"
              variant={tipo === 'despesa' ? 'danger' : 'primary'}
              onPress={() => setTipo('despesa')}
              style={{ flex: 1, paddingVertical: 12 }}
            />
            <PrimaryButton
              title="Receita"
              icon="plus.circle.fill"
              onPress={() => setTipo('receita')}
              style={{ flex: 1, paddingVertical: 12 }}
            />
          </View>
        </Card>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: Palette.greenSoft,
                borderWidth: 1,
                borderColor: `${Palette.green}33`,
              }}>
              <IconSymbol name="tag.fill" size={18} color={Palette.green} />
            </View>
            <ThemedText type="defaultSemiBold">Detalhes</ThemedText>
          </View>

          <TextField
            label="Valor"
            value={valor}
            onChangeText={setValor}
            keyboardType="decimal-pad"
            placeholder="Ex.: 19,90"
          />

          <View style={{ height: 12 }} />

          <TextField
            label="Categoria"
            value={categoria}
            onChangeText={setCategoria}
            placeholder="Ex.: Alimentação"
          />

          <View style={{ height: 12 }} />

          <TextField
            label="Data"
            value={data}
            onChangeText={setData}
            placeholder="YYYY-MM-DD"
            hint="Dica: mantenha no formato YYYY-MM-DD"
          />

          <View style={{ height: 12 }} />

          <TextField
            label="Descrição (opcional)"
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Ex.: almoço no trabalho"
            multiline
            style={{ minHeight: 90, textAlignVertical: 'top' }}
          />
        </Card>

        <View style={styles.actions}>
          <PrimaryButton
            title="Cancelar"
            icon="chevron.right"
            onPress={() => router.back()}
            style={{ flex: 1, paddingVertical: 12 }}
          />
          <PrimaryButton
            title="Salvar"
            icon="plus.circle.fill"
            onPress={submit}
            style={{ flex: 1, paddingVertical: 12 }}
          />
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
});
