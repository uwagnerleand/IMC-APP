

// Lista com as faixas do IMC para adultos (classificação da OMS).
// "limite" = o IMC precisa ser MENOR que esse valor para cair na faixa.
export const FAIXAS_IMC = [
  {
    limite: 18.5,
    intervalo: 'Menor que 18,5',
    categoria: 'Abaixo do peso',
    cor: '#42A5F5',
    dica: 'Procure um nutricionista para ganhar peso de forma saudável.',
  },
  {
    limite: 25,
    intervalo: '18,5 a 24,9',
    categoria: 'Peso normal',
    cor: '#43A047',
    dica: 'Mantenha a alimentação equilibrada e a atividade física.',
  },
  {
    limite: 30,
    intervalo: '25 a 29,9',
    categoria: 'Sobrepeso',
    cor: '#FBC02D',
    dica: 'Pequenas mudanças na rotina já fazem diferença.',
  },
  {
    limite: 35,
    intervalo: '30 a 34,9',
    categoria: 'Obesidade grau I',
    cor: '#FB8C00',
    dica: 'Vale buscar orientação médica e nutricional.',
  },
  {
    limite: 40,
    intervalo: '35 a 39,9',
    categoria: 'Obesidade grau II',
    cor: '#E53935',
    dica: 'Procure acompanhamento médico.',
  },
  {
    limite: Infinity,
    intervalo: '40 ou mais',
    categoria: 'Obesidade grau III',
    cor: '#8E0000',
    dica: 'Procure acompanhamento médico o quanto antes.',
  },
];

// Recebe peso (kg) e altura (m) e devolve o IMC
export function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

// Procura a primeira faixa cujo limite é maior que o IMC
export function classificarIMC(imc) {
  return FAIXAS_IMC.find((faixa) => imc < faixa.limite);
}

// Formata o número no padrão brasileiro: 22.857 -> "22,9"
export function formatar(numero, casas = 1) {
  return numero.toFixed(casas).replace('.', ',');
}