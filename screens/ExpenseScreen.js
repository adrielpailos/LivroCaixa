import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet
} from 'react-native';
import { saveMonth, loadMonth } from '../storage/useStorage';

export default function ExpenseScreen() {
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [expenses, setExpenses] = useState([]);

  const currentMonth = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    loadMonth(currentMonth).then((data) => {
      setExpenses(data.expense || []);
    });
  }, []);

  const updateMonth = async (newExpenses) => {
    const existingData = await loadMonth(currentMonth);
    const existingIncome = existingData.income || [];

    saveMonth(currentMonth, {
      income: existingIncome, // Income is handled on another screen
      expense: newExpenses
    });
  };

  const registerExpense = () => {
    if (!value) return;
    const updatedList = [...expenses, { value: parseFloat(value), description }];
    setExpenses(updatedList);
    setValue('');
    setDescription('');
    updateMonth(updatedList);
  };

  const fillDescription = (text) => setDescription(text);

  const totalExpenses = expenses.reduce((acc, item) => acc - item.value, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💸 Expenses - {currentMonth}</Text>

      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />

      <Button title="Register Expense" onPress={registerExpense} />

      <Text style={styles.subtitle}>Quick Buttons</Text>
      <View style={styles.shortcuts}>
        {['Electricity', 'Water', 'Property Tax', 'Renovation'].map((label) => (
          <TouchableOpacity key={label} onPress={() => fillDescription(label)} style={styles.button}>
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitle}>📋 Registered Expenses</Text>
      <FlatList
        data={expenses}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>R$ {item.value.toFixed(2)} - {item.description}</Text>
        )}
      />

      <Text style={styles.summary}>Total: R$ {totalExpenses.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subtitle: { fontSize: 18, marginTop: 20 },
  input: { borderWidth: 1, padding: 10, marginVertical: 5 },
  shortcuts: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  button: { backgroundColor: '#ddd', padding: 10, borderRadius: 5 },
  summary: { marginTop: 20, fontSize: 16, color: 'red' }
});
