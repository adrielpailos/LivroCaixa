import styled from 'styled-components/native';

export const Container = styled.View`
  flex:;
  background-color: ${({ theme }) => theme.fundo};
`;

export const Titulo = styled.Text`
  color: ${({ theme }) => theme.texto};
  font-size: 24px;
  font-weight: bold;
  margin: 16px;
`;

export const Card = styled.View`
  background-color: ${({ theme }) => theme.fundo || '#c1dad377'};
  padding: 16px;
  margin: 12px;
  border-radius: 12px;
  elevation: 4;
`;

export const Mes = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${({ theme }) => theme.texto};
`;

export const Subtitulo = styled.Text`
  margin-top: 12px;
  font-weight: bold;
  color: ${({ theme }) => theme.texto};
`;

export const Saldo = styled.Text`
  margin-top: 12px;
  font-size: 16px;
  font-weight: bold;
`;

export const Vazio = styled.Text`
  font-style: italic;
  color: ${({ theme }) => theme.texto};
`;
