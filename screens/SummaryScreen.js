import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { listMonths, loadMonth } from '../storage/useStorage';

export default function SummaryScreen() {
  const [monthlySummary, setMonthlySummary] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const updateSummary = async () => {
    setRefreshing(true);
    const months = await listMonths();
    const list = [];

    for (const month of months) {
      const data = await loadMonth(month);
      const income = data.income || [];
      const expenses = data.expense || [];

      const totalIncome = income.reduce((acc, item) => acc + item.value, 0);
      const totalExpenses = expenses.reduce((acc, item) => acc + item.value, 0);
      const balance = totalIncome - totalExpenses;

      list.push({ month, income, expenses, totalIncome, totalExpenses, balance });
    }

    setMonthlySummary(list);
    setRefreshing(false);
  };

  useEffect(() => {
    updateSummary();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Overall Summary</Text>

      <FlatList
        data={monthlySummary}
        keyExtractor={(item) => item.month}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={updateSummary} />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.month}>{item.month}</Text>

            <Text style={styles.subtitle}>💰 Income</Text>
            {item.income.length === 0 ? (
              <Text style={styles.empty}>No income recorded</Text>
            ) : (
              item.income.map((e, i) => (
                <Text key={i}>• R$ {Number(e.value).toFixed(2)} - {e.description}</Text>
              ))
            )}

            <Text style={styles.subtitle}>💸 Expenses</Text>
            {item.expenses.length === 0 ? (
              <Text style={styles.empty}>No expense recorded</Text>
            ) : (
              item.expenses.map((s, i) => (
                <Text key={i}>• R$ -{s.value.toFixed(2)} - {s.description}</Text>
              ))
            )}

            <Text style={[styles.balance, { color: item.balance >= 0 ? 'green' : 'red' }]}>
              📊 Balance: R$ {item.balance.toFixed(2)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { marginBottom: 25, padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8 },
  month: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  balance: { marginTop: 15, fontSize: 16, fontWeight: 'bold' },
  empty: { fontStyle: 'italic', color: '#666' }
});
