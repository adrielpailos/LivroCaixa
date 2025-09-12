import { salvarMes } from '../storage/useStorage';

export const emularMesesAnteriores = async () => {
  const dados = [
    {
      mes: 'Junho/2025',
      entradas: [
        { valor: 500, descricao: 'Doação' },
        { valor: 300, descricao: 'Venda de livros' }
      ],
      saidas: [
        { valor: 150, descricao: 'Transporte' },
        { valor: 200, descricao: 'Lanche' }
      ]
    },
    {
      mes: 'Julho/2025',
      entradas: [
        { valor: 800, descricao: 'Bazar' },
        { valor: 250, descricao: 'Doação' }
      ],
      saidas: [
        { valor: 400, descricao: 'Conta de luz' },
        { valor: 100, descricao: 'Lanche' }
      ]
    }
  ];

  for (const mes of dados) {
    await salvarMes(mes.mes, {
      entradas: mes.entradas,
      saidas: mes.saidas
    });
  }

  console.log('✅ Meses emulados com sucesso!');
};
