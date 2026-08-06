/**
 * EXEMPLO 02 — Variáveis: const, let e (por que não) var
 *
 * Como rodar:
 *   node 02-variaveis.js
 */

console.log("===== CONST: o valor não muda =====\n");

// const é a sua escolha PADRÃO. Use sempre, até precisar de outra coisa.
const nome = "Eduardo";
const anoNascimento = 1998;

console.log("Nome:", nome);
console.log("Ano de nascimento:", anoNascimento);

// A linha abaixo quebraria o programa com:
//   TypeError: Assignment to constant variable.
// Descomente para ver acontecer:
// nome = "João";


console.log("\n===== LET: o valor muda ao longo do código =====\n");

// Use let quando o valor REALMENTE precisa ser reatribuído.
let contador = 0;
console.log("Contador começa em:", contador);

contador = 1;
console.log("Depois de somar 1:", contador);

contador = contador + 1; // lê-se: "o novo contador é o contador atual + 1"
console.log("Depois de somar mais 1:", contador);

contador += 1; // forma curta de escrever a mesma coisa. Muito comum.
console.log("Usando += 1:", contador);


console.log("\n===== UM CASO REAL DE BACKEND =====\n");

// Situação: calcular o total de um carrinho de compras.
// Repare em QUAIS valores são const e QUAIS são let — e por quê.

const precoProduto = 49.9;   // o preço não muda durante o cálculo → const
const quantidade = 3;        // a quantidade não muda durante o cálculo → const
const taxaEntrega = 15.0;    // a taxa não muda → const

let total = 0;               // o total é construído aos poucos → let

total = precoProduto * quantidade;
console.log(`Subtotal (${quantidade}x R$ ${precoProduto}): R$ ${total.toFixed(2)}`);

total = total + taxaEntrega;
console.log(`Com entrega (R$ ${taxaEntrega.toFixed(2)}): R$ ${total.toFixed(2)}`);

// toFixed(2) formata o número com 2 casas decimais e devolve uma STRING.
// Sem ele, 49.9 * 3 + 15 mostraria 164.70000000000002 — um clássico do
// ponto flutuante, que você vai reencontrar quando lidar com dinheiro.


console.log("\n===== POR QUE NÃO USAR VAR =====\n");

// var tem "escopo de função" em vez de "escopo de bloco".
// Traduzindo: var vaza para fora do bloco onde foi criada.

if (true) {
  var vazaParaFora = "eu escapei do if!";
  let ficaNoBloco = "eu fico dentro do if";
  console.log("Dentro do if, let funciona:", ficaNoBloco);
}

console.log("Fora do if, var ainda existe:", vazaParaFora); // ⚠️ funciona!

// A linha abaixo daria ReferenceError: ficaNoBloco is not defined
// Descomente para ver:
// console.log(ficaNoBloco);

console.log("\n>> É esse vazamento que causa bugs difíceis de achar.");
console.log(">> Por isso a regra é: const por padrão, let quando precisar, var nunca.");


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Descomente a linha `nome = "João";` e veja o TypeError.
//   2. Mude a quantidade para 5 e confira se o total bate.
//   3. Troque `let total` por `const total` e veja o programa quebrar.
//      Leia o erro: em qual linha ele aponta? Onde está o defeito de verdade?
// -----------------------------------------------------------------------
