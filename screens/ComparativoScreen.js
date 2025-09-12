import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { listarMeses, carregarMes } from '../storage/useStorage';

export default function ComparativoScreen() {
  const [dadosMensais, setDadosMensais] = useState([]);

  useEffect(() => {
    const carregarTodos = async () => {
      const meses = await listarMeses();
      const lista = [];

      for (const mes of meses) {
        const dados = await carregarMes(mes);
        const totalEntradas = dados.entradas.reduce((acc, item) => acc + item.valor, 0);
        const totalSaidas = dados.saidas.reduce((acc, item) => acc + item.valor, 0);
        lista.push({
          mes,
          entradas: totalEntradas,
          saidas: totalSaidas,
          saldo: totalEntradas - totalSaidas
        });
      }

      setDadosMensais(lista);
    };

    carregarTodos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📊 Comparativo Mensal</Text>

      <FlatList
        data={dadosMensais}
        keyExtractor={(item) => item.mes}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.mes}>{item.mes}</Text>
            <Text>💰 Entradas: R$ {item.entradas.toFixed(2)}</Text>
            <Text>💸 Saídas: R$ {item.saidas.toFixed(2)}</Text>
            <Text>📊 Saldo: R$ {item.saldo.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: { marginBottom: 15, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 5 },
  mes: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 }
});
