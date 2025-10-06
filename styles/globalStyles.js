import { DefaultTheme, DarkTheme } from '@react-navigation/native';

export const cores = {
  fundo: '#f5f5f5',
  primaria: '#1976d2',
  secundaria: '#FFC107',
  texto: '#212121',
  erro: '#ff5252',
};

export const fontes = {
  grande: 24,
  media: 18,
  pequena: 14,
};

export const espacamento = {
  pequeno: 8,
  medio: 16,
  grande: 24,
};
export const temaClaro = {
  fundo: '#f5f5f5',
  texto: '#212121',
  primaria: '#1976d2',
};

export const temaEscuro = {
  fundo: '#121212',
  texto: '#ffffff',
  primaria: '#bb86fc',
};

export const navigationThemeClaro = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: temaClaro.fundo,
    text: temaClaro.texto,
    primary: temaClaro.primaria,
    card: temaClaro.fundo,
    border: temaClaro.primaria,
  },
};
export const navigationThemeEscuro = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: temaEscuro.fundo,
    text: temaEscuro.texto,
    primary: temaEscuro.primaria,
    card: temaEscuro.fundo,
    border: temaEscuro.primaria,
  },
};
