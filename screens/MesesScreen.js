import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl
} from 'react-native';
import { listarMeses } from '../storage/useStorage';

export default function MesesScreen({ navigation }) {
  const [meses, setMeses] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const carregarMeses = async () => {
    setRefreshing(true);
    const lista = await listarMeses();
    setMeses(lista);
    setRefreshing(false);
  };

  useEffect(() => {
    carregarMeses();
  }, []);

  const abrirResumoDoMes = (mes) => {
    navigation.navigate('Resumo', { mesSelecionado: mes });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📅 Meses Salvos</Text>

      <FlatList
        data={meses}
        keyExtractor={(item) => item}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={carregarMeses} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.botao}
            onPress={() => abrirResumoDoMes(item)}
          >
            <Text style={styles.textoBotao}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  botao: {
    backgroundColor: '#e0e0e0',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },
  textoBotao: { fontSize: 18 }
});
