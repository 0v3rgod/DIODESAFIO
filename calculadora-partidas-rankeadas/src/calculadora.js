/**
 * Calculadora de Partidas Rankeadas
 * Desafio da DIO - Bootcamp
 *
 * Regras:
 *   saldo = vitórias - derrotas
 *   até 10        -> Ferro
 *   até 20        -> Bronze
 *   até 50        -> Prata
 *   até 80        -> Ouro
 *   até 90        -> Diamante
 *   até 100       -> Lendário
 *   101 ou mais   -> Imortal
 */

// Faixas de nível em ordem crescente de limite.
// Para ajustar as regras, basta editar esta lista.
const NIVEIS = [
  { limite: 10, nome: "Ferro" },
  { limite: 20, nome: "Bronze" },
  { limite: 50, nome: "Prata" },
  { limite: 80, nome: "Ouro" },
  { limite: 90, nome: "Diamante" },
  { limite: 100, nome: "Lendário" },
];

const NIVEL_MAXIMO = "Imortal";

function validarQuantidade(valor, nome) {
  if (!Number.isInteger(valor) || valor < 0) {
    throw new RangeError(
      `A quantidade de ${nome} deve ser um número inteiro maior ou igual a zero. Recebido: ${valor}`
    );
  }
}

// Calcula o saldo de rankeadas
function calcularSaldo(vitorias, derrotas) {
  validarQuantidade(vitorias, "vitórias");
  validarQuantidade(derrotas, "derrotas");
  return vitorias - derrotas;
}

// Define o nível a partir do saldo
function obterNivel(saldo) {
  const nivel = NIVEIS.find(({ limite }) => saldo <= limite);
  return nivel ? nivel.nome : NIVEL_MAXIMO;
}

// Monta a mensagem final
function montarMensagem(saldoVitorias, nivel) {
  return `O Herói tem de saldo de **${saldoVitorias}** está no nível de **${nivel}**`;
}

// Junta tudo: saldo, nível e mensagem pronta
function calcularRankeada(vitorias, derrotas) {
  const saldoVitorias = calcularSaldo(vitorias, derrotas);
  const nivel = obterNivel(saldoVitorias);
  return { saldoVitorias, nivel, mensagem: montarMensagem(saldoVitorias, nivel) };
}

// Executa a demonstração quando o arquivo é chamado direto: node src/calculadora.js
if (require.main === module) {
  // Testes com vários jogadores: [vitórias, derrotas]
  const jogadores = [
    [8, 3],
    [15, 3],
    [40, 5],
    [70, 10],
    [88, 3],
    [97, 4],
    [120, 15],
  ];

  for (const [vitorias, derrotas] of jogadores) {
    console.log(calcularRankeada(vitorias, derrotas).mensagem);
  }
}

module.exports = {
  calcularSaldo,
  obterNivel,
  montarMensagem,
  calcularRankeada,
};
