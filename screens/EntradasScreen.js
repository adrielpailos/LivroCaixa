import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet
} from 'react-native';
import { salvarMes, carregarMes } from '../storage/useStorage';

export default function EntradasScreen() {
  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [entradas, setEntradas] = useState([]);
  const [editandoIndex, setEditandoIndex] = useState(null); // novo estado

  const mesAtual = new Date().toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    carregarMes(mesAtual).then((dados) => {
      setEntradas(dados.entradas || []);
    });
  }, []);

  const atualizarMes = async (novasEntradas) => {
    const dadosExistentes = await carregarMes(mesAtual);
    const saidasExistentes = dadosExistentes.saidas || [];

    salvarMes(mesAtual, {
      entradas: novasEntradas,
      saidas: saidasExistentes
    });
  };

  const registrarEntrada = () => {
    if (!valor) return;

    const novaEntrada = {
      valor: parseFloat(valor),
      descricao
    };

    let novaLista;
    if (editandoIndex !== null) {
      // Atualiza entrada existente
      novaLista = [...entradas];
      novaLista[editandoIndex] = novaEntrada;
      setEditandoIndex(null);
    } else {
      // Adiciona nova entrada
      novaLista = [...entradas, novaEntrada];
    }

    setEntradas(novaLista);
    setValor('');
    setDescricao('');
    atualizarMes(novaLista);
  };

  const editarEntrada = (index) => {
    const entradaSelecionada = entradas[index];
    setValor(entradaSelecionada.valor.toString());
    setDescricao(entradaSelecionada.descricao);
    setEditandoIndex(index);
  };

  const preencherDescricao = (texto) => setDescricao(texto);

  const totalEntradas = entradas.reduce((acc, item) => acc + item.valor, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💰 Entradas - {mesAtual}</Text>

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

      <Button
        title={editandoIndex !== null ? 'Salvar Edição' : 'Registrar Entrada'}
        onPress={registrarEntrada}
      />

      <Text style={styles.subtitulo}>Botões Rápidos</Text>
      <View style={styles.atalhos}>
        {['Bazar', 'Doação', 'Venda'].map((label) => (
          <TouchableOpacity
            key={label}
            onPress={() => preencherDescricao(label)}
            style={styles.botao}
          >
            <Text>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.subtitulo}>📋 Entradas Registradas</Text>
      <FlatList
        data={entradas}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.entradaItem}>
            <Text>R$ {item.valor.toFixed(2)} - {item.descricao}</Text>
            <TouchableOpacity onPress={() => editarEntrada(index)} style={styles.editarBotao}>
              <Text style={{ color: 'blue' }}>✏️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.resumo}>Total: R$ {totalEntradas.toFixed(2)}</Text>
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
  entradaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5
  },
  editarBotao: {
    padding: 5
  },
  resumo: { marginTop: 20, fontSize: 16, color: 'green' }
});
