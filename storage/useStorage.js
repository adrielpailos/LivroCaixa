import AsyncStorage from '@react-native-async-storage/async-storage';

// Salva os dados de um mês específico
export const salvarMes = async (mes, dados) => {
  try {
    const json = JSON.stringify(dados);
    await AsyncStorage.setItem(`@livrocaixa:${mes}`, json);
  } catch (error) {
    console.error('Erro ao salvar mês:', error);
  }
};

// Carrega os dados de um mês específico
export const carregarMes = async (mes) => {
  try {
    const json = await AsyncStorage.getItem(`@livrocaixa:${mes}`);
    return json ? JSON.parse(json) : { entradas: [], saidas: [] };
  } catch (error) {
    console.error('Erro ao carregar mês:', error);
    return { entradas: [], saidas: [] };
  }
};

// Carrega todos os meses salvos
export const listarMeses = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const meses = keys.filter((key) => key.startsWith('@livrocaixa:'));
    return meses.map((key) => key.replace('@livrocaixa:', ''));
  } catch (error) {
    console.error('Erro ao listar meses:', error);
    return [];
  }
};
