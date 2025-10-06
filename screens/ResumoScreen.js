import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { listarMeses, carregarMes } from '../storage/useStorage';
import { Container, Titulo, Card, Mes, Subtitulo, Saldo, Vazio } from './ResumeStyles';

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
    <Container>
      <Titulo>📊 Resumo Geral</Titulo>
        
      <FlatList
        data={resumoMensal}
        keyExtractor={(item) => item.mes}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={atualizarResumo} />
        }
        renderItem={({ item }) => (
          <Card>
            <Mes>{item.mes}</Mes>

            <Subtitulo>💰 Entradas</Subtitulo>
            {item.entradas.length === 0 ? (
              <Vazio>Nenhuma entrada registrada</Vazio>
            ) : (
              item.entradas.map((e, i) => (
                <Text key={i}>• R$ {e.valor.toFixed(2)} - {e.descricao}</Text>
              ))
            )}

            <Subtitulo>💸 Saídas</Subtitulo>
            {item.saidas.length === 0 ? (
              <Vazio>Nenhuma saída registrada</Vazio>
            ) : (
              item.saidas.map((s, i) => (
                <Text key={i}>• R$ -{s.valor.toFixed(2)} - {s.descricao}</Text>
              ))
            )}

            <Saldo style={{ color: item.saldo >= 0 ? 'green' : 'red' }}>
              📊 Saldo: R$ {item.saldo.toFixed(2)}
            </Saldo>
          </Card>
        )}
      />
    </Container>
  );
}

