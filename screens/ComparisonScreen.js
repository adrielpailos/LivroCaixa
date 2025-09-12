import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { listMonths, loadMonth } from '../storage/useStorage';

import { emularMesesAnteriores } from '../utils/EmuladorDeMeses';

export default function ComparisonScreen() {
  const [monthlyData, setMonthlyData] = useState([]);

  //Preload mock data for previous months
  useEffect(() => {
    const preloadData = async () => {
      await emularMesesAnteriores();
      const months = await listMonths();
    };

    preloadData();
  }, []);

  //Load and process financial data for each month
  useEffect(() => {
    const loadAll = async () => {
      const months = await listMonths();
      const list = [];

      for (const month of months) {
        const data = await loadMonth(month);
        const totalIncome = data.income.reduce((acc, item) => acc + item.value, 0);
        const totalExpense = data.expense.reduce((acc, item) => acc + item.value, 0);
        list.push({
          month,
          income: totalIncome,
          expense: totalExpense,
          balance: totalIncome - totalExpense
        });
      }

      setMonthlyData(list);
    };
    loadAll();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Comparison</Text>

      <FlatList
        data={monthlyData}
        keyExtractor={(item) => item.month}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.month}>{item.month}</Text>
            <Text>💰😅 Income: R$ {item.income.toFixed(2)}</Text>
            <Text>💸😦 Expense: R$ {item.expense.toFixed(2)}</Text>
            <Text>📊😨 Balance: R$ {item.balance.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: { marginBottom: 15, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 5 },
  month: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 }
});

