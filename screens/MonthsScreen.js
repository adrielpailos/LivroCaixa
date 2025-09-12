import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl
} from 'react-native';
import { listMonths } from '../storage/useStorage';

export default function MonthScreen({ navigation }) {
  const [months, setMonths] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadMonths = async () => {
    setRefreshing(true);
    const list = await listMonths();
    setMonths(list);
    setRefreshing(false);
  };

  useEffect(() => {
    loadMonths();
  }, []);

  const openMonthSummary = (month) => {
    navigation.navigate('Summary', { selectedMonth: month });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Saved Months</Text>

      <FlatList
        data={months}
        keyExtractor={(item) => item}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadMonths} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.button}
            onPress={() => openMonthSummary(item)}
          >
            <Text style={styles.textButton}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  button: {
    backgroundColor: '#efefefef',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },
  textButton: { fontSize: 18 }
});
