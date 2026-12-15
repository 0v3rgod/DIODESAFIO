const test = require("node:test");
const assert = require("node:assert/strict");

const {
  calcularSaldo,
  obterNivel,
  calcularRankeada,
} = require("../src/calculadora");

test("calcularSaldo subtrai as derrotas das vitórias", () => {
  assert.equal(calcularSaldo(10, 4), 6);
  assert.equal(calcularSaldo(0, 0), 0);
  assert.equal(calcularSaldo(3, 10), -7);
});

test("calcularSaldo rejeita entradas inválidas", () => {
  assert.throws(() => calcularSaldo(-1, 0), RangeError);
  assert.throws(() => calcularSaldo(1.5, 0), RangeError);
  assert.throws(() => calcularSaldo("10", 0), RangeError);
  assert.throws(() => calcularSaldo(10, NaN), RangeError);
});

test("obterNivel respeita os limites de cada faixa", () => {
  const casos = [
    [-5, "Ferro"],
    [0, "Ferro"],
    [10, "Ferro"],
    [11, "Bronze"],
    [20, "Bronze"],
    [21, "Prata"],
    [50, "Prata"],
    [51, "Ouro"],
    [80, "Ouro"],
    [81, "Diamante"],
    [90, "Diamante"],
    [91, "Lendário"],
    [100, "Lendário"],
    [101, "Imortal"],
    [500, "Imortal"],
  ];

  for (const [saldo, esperado] of casos) {
    assert.equal(obterNivel(saldo), esperado, `saldo ${saldo}`);
  }
});

test("calcularRankeada devolve saldo, nível e mensagem", () => {
  assert.deepEqual(calcularRankeada(75, 25), {
    saldoVitorias: 50,
    nivel: "Prata",
    mensagem: "O Herói tem de saldo de **50** está no nível de **Prata**",
  });
});
