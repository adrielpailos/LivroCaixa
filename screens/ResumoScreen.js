import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl
} from 'react-native';
import { listarMeses, carregarMes } from '../storage/useStorage';

export default function ResumoScreen() {
  const [resumoMensal, setResumoMensal] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Função para carregar os dados de todos os meses
  const atualizarResumo = async () => {
    setRefreshing(true);
    const meses = await listarMeses();
    const lista = [];

    for (const mes of meses) {
      const dados = await carregarMes(mes);
      const entradas = dados.entradas || [];
      const saidas = dados.saidas || [];

      const totalEntradas = entradas.reduce((acc, item) => acc + item.valor, 0);
      const totalSaidas = saidas.reduce((acc, item) => acc + item.valor, 0);
      const saldo = totalEntradas - totalSaidas;

      lista.push({ mes, entradas, saidas, totalEntradas, totalSaidas, saldo });
    }

    setResumoMensal(lista);
    setRefreshing(false);
  };

  // Carrega os dados ao abrir a tela
  useEffect(() => {
    atualizarResumo();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📊 Resumo Geral</Text>

      <FlatList
        data={resumoMensal}
        keyExtractor={(item) => item.mes}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={atualizarResumo} />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.mes}>{item.mes}</Text>

            <Text style={styles.subtitulo}>💰 Entradas</Text>
            {item.entradas.length === 0 ? (
              <Text style={styles.vazio}>Nenhuma entrada registrada</Text>
            ) : (
              item.entradas.map((e, i) => (
                <Text key={i}>• R$ {e.valor.toFixed(2)} - {e.descricao}</Text>
              ))
            )}

            <Text style={styles.subtitulo}>💸 Saídas</Text>
            {item.saidas.length === 0 ? (
              <Text style={styles.vazio}>Nenhuma saída registrada</Text>
            ) : (
              item.saidas.map((s, i) => (
                <Text key={i}>• R$ -{s.valor.toFixed(2)} - {s.descricao}</Text>
              ))
            )}

            <Text style={[styles.saldo, { color: item.saldo >= 0 ? 'green' : 'red' }]}>
              📊 Saldo: R$ {item.saldo.toFixed(2)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { marginBottom: 25, padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8 },
  mes: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  saldo: { marginTop: 15, fontSize: 16, fontWeight: 'bold' },
  vazio: { fontStyle: 'italic', color: '#666' }
});
