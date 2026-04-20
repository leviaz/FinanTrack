# Plano de Ação — FinanTrack RN (Expo / React Native)

## Objetivo
Entregar um app Android (inicialmente) para **registrar, visualizar e analisar** receitas e despesas, com **persistência offline**, **saldo em tempo real**, **histórico com filtros** e **gráficos por categoria**.

## Status atual do repositório
- O projeto **já está criado com Expo** (base `create-expo-app`).
- Próximo passo é **estruturar o app** conforme o PRD e implementar o **MVP**.

---

## Decisão de plataforma (recomendação)
- **Expo (recomendado para faculdade)**: mais rápido para entregar, menos atrito no Windows, ótima compatibilidade com AsyncStorage + gráficos + navegação.
- **React Native CLI (opcional)**: mais “raiz”, mas exige setup nativo completo (Android SDK/Gradle/JDK) e tende a consumir mais tempo com ambiente.

> **Este plano assume Expo**, já que seu repo já é Expo.

---

## Escopo do MVP (RFs principais)
- **RF01**: cadastrar transação (receita/despesa)
- **RF02**: editar/excluir transação
- **RF03**: calcular saldo automaticamente (saldo, total receitas, total despesas)
- **RF04**: exibir gráficos (por categoria)
- **RF05**: filtrar histórico (por data/categoria)

## Requisitos não funcionais (prioridade)
- Interface simples e fluida
- Funcionar offline (persistência local)
- Código modular (camadas + hooks)
- Android-first

---

## Arquitetura recomendada (alvo)
Criar/usar a seguinte estrutura:

```text
src/
├── components/
├── screens/
│   ├── DashboardScreen.tsx
│   ├── AddTransactionScreen.tsx
│   └── HistoryScreen.tsx
├── models/
│   └── Transaction.ts
├── services/
│   └── storage.ts
├── hooks/
│   └── useTransactions.ts
└── navigation/
    ├── index.tsx
    └── tabs.tsx
```

> Observação: seu template Expo pode estar usando a pasta `app/` (Expo Router). Você pode:
> - manter `app/` para rotas e **colocar toda a lógica** em `src/`, ou
> - usar navegação “clássica” (`@react-navigation/*`) e organizar tudo em `src/`.

---

## Modelo de dados (Transaction)

```ts
{
  id: string,
  tipo: 'receita' | 'despesa',
  valor: number,
  categoria: string,
  data: string,       // ISO (ex.: 2026-04-20)
  descricao: string
}
```

Padrões sugeridos:
- `data`: armazenar em ISO (`YYYY-MM-DD`) para facilitar filtros.
- `valor`: number (não string).

---

## Persistência (offline)
Escolha: **AsyncStorage** (suficiente para faculdade).

Camada `src/services/storage.ts` deve prover:
- `loadTransactions(): Promise<Transaction[]>`
- `saveTransactions(items: Transaction[]): Promise<void>`

Chave sugerida:
- `@finantrack:transactions`

---

## Gerenciamento de estado (hook principal)
Implementar `src/hooks/useTransactions.ts` com:
- **estado**: `transactions`
- **ações**: `addTransaction`, `editTransaction`, `deleteTransaction`
- **derivados**: `balance`, `totalIncome`, `totalExpense`
- **efeitos**: carregar do AsyncStorage ao iniciar; salvar ao alterar

Critérios:
- todas as operações CRUD atualizam estado + persistência
- cálculos devem ser derivados (não “salvar saldo” no storage)

---

## UI/UX (diretrizes)
- Cores:
  - **Receita**: verde
  - **Despesa**: vermelho
- Layout:
  - cards (saldo / receitas / despesas)
  - lista de transações com ícone + valor + categoria + data
- Navegação:
  - **Bottom Tabs**: Dashboard | Adicionar | Histórico

---

## Gráficos
Escolher **uma** lib e padronizar:
- Opção simples: `react-native-chart-kit` (pizza/barras)
- Alternativa: Victory Native

Entregável do MVP:
- gráfico de **despesas por categoria** no Dashboard

---

## Plano de execução (checklist)

### Fase 0 — Ambiente (setup)
- Garantir Node/npm instalados
- Rodar:
  - `npm install`
  - `npx expo start`
- Validar execução em:
  - Emulador Android **ou** celular com Expo Go

### Fase 1 — Estrutura + Navegação
- Criar `src/` com pastas do PRD
- Implementar navegação (Tabs)
- Criar 3 telas base:
  - Dashboard
  - AddTransaction
  - History

### Fase 2 — Persistência + Hook (core)
- Implementar `Transaction` model
- Implementar `storage.ts`
- Implementar `useTransactions`
- Integrar hook nas telas (Context opcional, recomendado se várias telas usam o mesmo estado)

### Fase 3 — CRUD completo
- AddTransaction:
  - formulário (tipo, valor, categoria, data, descrição)
  - salvar
- History:
  - lista
  - editar/excluir
- Validar persistência após reiniciar app

### Fase 4 — Dashboard + Gráficos + Filtros
- Dashboard:
  - cards: saldo, receitas, despesas
  - gráfico por categoria
- History:
  - filtros por categoria e período (mês atual / intervalo)

### Fase 5 — Polimento (nota alta)
Escolher 1–3 diferenciais:
- categorias personalizadas
- relatório de evolução mensal
- exportar CSV
- notificações de lembrete

---

## Cronograma (4 semanas)
- **Semana 1**: UI + navegação + estrutura `src/`
- **Semana 2**: CRUD + AsyncStorage + saldo automático
- **Semana 3**: gráficos + relatórios básicos + filtros
- **Semana 4**: UX refinado + diferenciais + ajustes finais

---

## Critérios de aceite do MVP
- Registrar uma transação em **< 10s**
- Fechar e abrir o app e **os dados permanecem**
- Dashboard mostra:
  - saldo
  - total receitas
  - total despesas
  - gráfico por categoria
- Histórico filtra por:
  - categoria
  - período (pelo menos mês atual)

---

## Riscos e mitigação
- **Persistência incorreta**: testar reinício do app a cada fase do core
- **UI confusa**: manter layout consistente (cards + lista) e cores sem exagero
- **Engajamento baixo**: deixar “Adicionar” acessível (tab central) e fluxo rápido

