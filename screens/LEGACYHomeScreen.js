/*LEGACY*/
/////////////////////////////////////////////////////
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { salvarMes, carregarMes } from '../storage/useStorage';

export default function HomeScreen() {
  const navigation = useNavigation();

  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [entradas, setEntradas] = useState([]);
  const [saidas, setSaidas] = useState([]);
  const [modoEdicao, setModoEdicao] = useState(false);

  // Define o mês atual no formato "Agosto/2025"
  const mesAtual = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  // Carrega os dados salvos ao abrir a tela
  useEffect(() => {
    carregarMes(mesAtual).then((dados) => {
      setEntradas(dados.entradas);
      setSaidas(dados.saidas);
    });
  }, []);

  // Atualiza os dados salvos no AsyncStorage
  const atualizarMes = (novasEntradas, novasSaidas) => {
    salvarMes(mesAtual, {
      entradas: novasEntradas ?? entradas,
      saidas: novasSaidas ?? saidas
    });
  };

  // Registra entrada
  const registrarEntrada = () => {
    if (!valor) return;
    const novaLista = [...entradas, { valor: parseFloat(valor), descricao }];
    setEntradas(novaLista);
    setValor('');
    setDescricao('');
    atualizarMes(novaLista, null);
  };

  // Registra saída
  const registrarSaida = () => {
    if (!valor) return;
    const novaLista = [...saidas, { valor: parseFloat(valor), descricao }];
    setSaidas(novaLista);
    setValor('');
    setDescricao('');
    atualizarMes(null, novaLista);
  };

  // Botões rápidos
  const preencherDescricao = (texto) => setDescricao(texto);

  // Cálculo de totais
  
  const totalEntradas = entradas.reduce((acc, item) => acc + item.valor, 0);
  const totalSaidas = saidas.reduce((acc, item) => acc + item.valor, 0);
  const saldo = totalEntradas - totalSaidas;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📘 Livro Caixa - {mesAtual}</Text>

      <TextInput
        style={styles.input}
        placeholder="Valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
        editable={modoEdicao}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        editable={modoEdicao}
      />

      <View style={styles.botoes}>
        <Button title="Registrar Entrada" onPress={registrarEntrada} />
        <Button title="Registrar Saída" onPress={registrarSaida} />
      </View>

      <Text style={styles.subtitulo}>Botões Rápidos</Text>
      <View style={styles.atalhos}>
        {['Bazar', 'Doação', 'Venda'].map((label) => (
          <TouchableOpacity key={label} onPress={() => preencherDescricao(label)} style={styles.botao}>
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitulo}>📋 Entradas</Text>
      <FlatList
        data={entradas}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>R$ {item.valor.toFixed(2)} - {item.descricao}</Text>
        )}
      />

      <Text style={styles.subtitulo}>📋 Saídas</Text>
      <FlatList
        data={saidas}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>R$ {item.valor.toFixed(2)} - {item.descricao}</Text>
        )}
      />

      <Text style={styles.resumo}>
        💰 Entradas: R$ {totalEntradas.toFixed(2)} | 💸 Saídas: R$ {totalSaidas.toFixed(2)} | 📊 Saldo: R$ {saldo.toFixed(2)}
      </Text>

      <Button
        title={modoEdicao ? "🔒 Bloquear Edição" : "🔓 Desbloquear Edição"}
        onPress={() => setModoEdicao(!modoEdicao)}
      />

      <Button
        title="📊 Ver Comparativo Mensal"
        onPress={() => navigation.navigate('Comparativo')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subtitulo: { fontSize: 18, marginTop: 20 },
  input: { borderWidth: 1, padding: 10, marginVertical: 5 },
  botoes: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  atalhos: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  botao: { backgroundColor: '#ddd', padding: 10, borderRadius: 5 },
  resumo: { marginTop: 20, fontSize: 16, color: 'blue' }
});
