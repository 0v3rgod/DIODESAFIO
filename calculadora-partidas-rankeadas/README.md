# 🏆 Calculadora de Partidas Rankeadas

Desafio de projeto da [DIO](https://www.dio.me/): uma calculadora que recebe a quantidade de **vitórias** e **derrotas** de um jogador e retorna o **saldo de rankeadas** e o **nível** correspondente.

## 📋 Regras

O saldo é calculado por `vitórias - derrotas` e o nível é definido pela tabela:

| Saldo de vitórias | Nível     |
| ----------------- | --------- |
| até 10            | Ferro     |
| 11 a 20           | Bronze    |
| 21 a 50           | Prata     |
| 51 a 80           | Ouro      |
| 81 a 90           | Diamante  |
| 91 a 100          | Lendário  |
| 101 ou mais       | Imortal   |

> Observação: o enunciado cita as faixas em termos de "vitórias", mas a mensagem final exibe o **saldo** (`vitórias - derrotas`). Este projeto usa o saldo, como na solução original do desafio.

## ✅ Saída esperada

```
O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**
```

## 🚀 Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior (sem dependências externas).

```bash
# demonstração com vários jogadores
npm start

# ou direto
node src/calculadora.js
```

Saída da demonstração:

```
O Herói tem de saldo de **5** está no nível de **Ferro**
O Herói tem de saldo de **12** está no nível de **Bronze**
O Herói tem de saldo de **35** está no nível de **Prata**
O Herói tem de saldo de **60** está no nível de **Ouro**
O Herói tem de saldo de **85** está no nível de **Diamante**
O Herói tem de saldo de **93** está no nível de **Lendário**
O Herói tem de saldo de **105** está no nível de **Imortal**
```

## 🧪 Testes

```bash
npm test
```

Os testes cobrem os limites de cada faixa de nível, saldo negativo e validação de entradas.

## 🧩 Uso como módulo

```js
const { calcularRankeada } = require("./src/calculadora");

const resultado = calcularRankeada(75, 25);
// {
//   saldoVitorias: 50,
//   nivel: "Prata",
//   mensagem: "O Herói tem de saldo de **50** está no nível de **Prata**"
// }
```

## 📁 Estrutura

```
calculadora-partidas-rankeadas/
├── src/
│   └── calculadora.js       # funções do desafio + demonstração
├── test/
│   └── calculadora.test.js  # testes com node:test
├── package.json
└── README.md
```

## 🛠️ Conceitos praticados

- Variáveis e constantes
- Operadores aritméticos e de comparação
- Laços de repetição (`for...of`)
- Estruturas de decisão (via tabela de faixas + `find`)
- Funções pequenas com responsabilidade única
- Validação de entrada e testes automatizados
