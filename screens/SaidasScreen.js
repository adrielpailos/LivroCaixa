import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet
} from 'react-native';
import { salvarMes, carregarMes } from '../storage/useStorage';

export default function SaidasScreen() {
  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [saidas, setSaidas] = useState([]);

  const mesAtual = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    carregarMes(mesAtual).then((dados) => {
      setSaidas(dados.saidas || []);
    });
  }, []);

  const atualizarMes = async (novasSaidas) => {
    const dadosExistentes = await carregarMes(mesAtual);
    const entradasExistentes = dadosExistentes.entradas || [];

    salvarMes(mesAtual, {
      entradas: entradasExistentes, // Entradas ficam vazias aqui, tratadas na outra tela
      saidas: novasSaidas
    });
  };

  const registrarSaida = () => {
    if (!valor) return;
    const novaLista = [...saidas, { valor: parseFloat(valor), descricao }];
    setSaidas(novaLista);
    setValor('');
    setDescricao('');
    atualizarMes(novaLista);
  };

  const preencherDescricao = (texto) => setDescricao(texto);

  const totalSaidas = saidas.reduce((acc, item) => acc - item.valor, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💸 Saídas - {mesAtual}</Text>

      <TextInput
        style={styles.input}
        placeholder="Valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />

      <Button title="Registrar Saída" onPress={registrarSaida} />

      <Text style={styles.subtitulo}>Botões Rápidos</Text>
      <View style={styles.atalhos}>
        {['Luz', 'Água', 'IPTU', 'Reforma'].map((label) => (
          <TouchableOpacity key={label} onPress={() => preencherDescricao(label)} style={styles.botao}>
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitulo}>📋 Saídas Registradas</Text>
      <FlatList
        data={saidas}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>R$ {item.valor.toFixed(2)} - {item.descricao}</Text>
        )}
      />

      <Text style={styles.resumo}>Total: R$ {totalSaidas.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subtitulo: { fontSize: 18, marginTop: 20 },
  input: { borderWidth: 1, padding: 10, marginVertical: 5 },
  atalhos: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  botao: { backgroundColor: '#ddd', padding: 10, borderRadius: 5 },
  resumo: { marginTop: 20, fontSize: 16, color: 'red' }
});
