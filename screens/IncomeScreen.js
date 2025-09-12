import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet
} from 'react-native';
import { saveMonth, loadMonth } from '../storage/useStorage';

export default function IncomeScreen() {
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [incomeList, setIncomeList] = useState([]);

  const currentMonth = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  // Load saved data when screen opens
  useEffect(() => {
    loadMonth(currentMonth).then((data) => {
      setIncomeList(data.income || []);
    });
  }, []);

  // Update saved data
  const updateMonth = async (newIncomeList) => {
    const existingData = await loadMonth(currentMonth);
    const existingExpenses = existingData.expense || [];

    saveMonth(currentMonth, {
      income: newIncomeList,
      expense: existingExpenses // Expenses are handled on another screen
    });
  };

  // Register new income entry
  const registerIncome = () => {
    if (!value) return;
    const updatedList = [...incomeList, { value: parseFloat(value), description: description }];
    setIncomeList(updatedList);
    setValue('');
    setDescription('');
    updateMonth(updatedList);
  };

  // Quick description buttons
  const fillDescription = (text) => setDescription(text);

  const totalIncome = incomeList.reduce((acc, item) => acc + Number(item.value), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 Income - {currentMonth}</Text>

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

      <Button title="Register Income" onPress={registerIncome} />

      <Text style={styles.subtitle}>Quick Buttons</Text>
      <View style={styles.shortcuts}>
        {['Bazaar', 'Donation', 'Sale'].map((label) => (
          <TouchableOpacity key={label} onPress={() => fillDescription(label)} style={styles.button}>
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitle}>📋 Registered Income</Text>
      <FlatList
        data={incomeList}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>R$ {Number(item.value).toFixed(2)} - {item.description}</Text>
        )}
      />

      <Text style={styles.summary}>Total: R$ {Number(totalIncome).toFixed(2)}</Text>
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
  summary: { marginTop: 20, fontSize: 16, color: 'green' }
});
