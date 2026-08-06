/**
 * EXEMPLO 02 — Escopo, hoisting e a Temporal Dead Zone
 *
 * Como rodar:
 *   node 02-escopo-e-hoisting.js
 *
 * No Módulo 00 você respondeu que `var` tem escopo de função. Estava
 * certo. Aqui você vai VER isso acontecendo, para conseguir explicar
 * numa entrevista em vez de só citar.
 */

const linha = (t) => console.log(`\n${"─".repeat(66)}\n${t}\n${"─".repeat(66)}`);

// =====================================================================
linha("1. ESCOPO DE BLOCO vs. ESCOPO DE FUNÇÃO");
// =====================================================================

function testarEscopo() {
  if (true) {
    var comVar = "escopo de FUNÇÃO";
    let comLet = "escopo de BLOCO";
    console.log("   Dentro do if:  comLet =", comLet);
  }

  console.log("   Fora do if:    comVar =", comVar, "<- ⚠️ vazou do if");

  try {
    console.log(comLet);
  } catch (erro) {
    console.log(`   Fora do if:    comLet -> ❌ ${erro.name}: ${erro.message}`);
  }
}
testarEscopo();

console.log(`
   'Bloco' é qualquer coisa entre chaves: if, for, while.
   var só respeita a fronteira da FUNÇÃO.
   let/const respeitam a fronteira do BLOCO.`);


// =====================================================================
linha("2. HOISTING COM var — existe, mas vale undefined");
// =====================================================================

function hoistingVar() {
  console.log("   console.log(x) antes da declaração ->", x);
  var x = 5;
  console.log("   console.log(x) depois             ->", x);
}
hoistingVar();

console.log(`
   O código NÃO se move. O que acontece:
     1. Fase de registro: o motor vê 'var x' e cria x = undefined
     2. Fase de execução: roda linha a linha`);


// =====================================================================
linha("3. TEMPORAL DEAD ZONE — o erro que prova que let sofre hoisting");
// =====================================================================

function tdz() {
  try {
    console.log(y);
  } catch (erro) {
    console.log(`   Antes do let:  ❌ ${erro.name}: ${erro.message}`);
  }
  let y = 5;
  console.log("   Depois do let: ✅ y =", y);
}
tdz();

// Compare com uma variável que realmente não existe:
try {
  console.log(nuncaDeclarada);
} catch (erro) {
  console.log(`\n   Variável inexistente: ❌ ${erro.name}: ${erro.message}`);
}

console.log(`
   🎯 REPARE NA DIFERENÇA DAS MENSAGENS:

      "Cannot access 'y' before initialization"  <- o motor SABE que y existe
      "nuncaDeclarada is not defined"            <- o motor não conhece esse nome

   É essa diferença que prova que let e const SÃO registradas (sofrem
   hoisting) — só ficam bloqueadas até a linha da declaração.
   Esse bloqueio se chama Temporal Dead Zone.

   💼 "let sofre hoisting?" -> SIM. Quem responde "não" erra a pergunta.`);


// =====================================================================
linha("4. O BUG CLÁSSICO DO var EM LOOP");
// =====================================================================

console.log("   Com var:");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("      i =", i), 10);
}

setTimeout(() => {
  console.log("\n   Com let:");
  for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("      j =", j), 10);
  }
}, 60);

setTimeout(() => {
  console.log(`
   var  -> 3, 3, 3   UMA única variável para o loop inteiro.
                     Quando os setTimeout rodam, o loop já acabou e i vale 3.
                     As três funções olham para a MESMA caixa.

   let  -> 0, 1, 2   Cada iteração cria uma variável NOVA.
                     As três funções olham para caixas DIFERENTES.`);
}, 150);


// =====================================================================
setTimeout(() => {
  linha("5. FUNÇÃO: DECLARAÇÃO vs. EXPRESSÃO");

  console.log("   somar(2,3) ANTES da declaração ->", somar(2, 3), "✅ funciona");
  function somar(a, b) {
    return a + b;
  }

  try {
    subtrair(5, 2);
  } catch (erro) {
    console.log(`   subtrair(5,2) antes da const   -> ❌ ${erro.name}: ${erro.message}`);
  }
  const subtrair = (a, b) => a - b;
  console.log("   subtrair(5,2) depois           ->", subtrair(5, 2), "✅");

  console.log(`
   Declarações de função (function nome(){}) são registradas INTEIRAS,
   corpo e tudo, antes da execução.

   Arrow function atribuída a const segue a regra do const: cai na TDZ.

   Na prática: declare antes de usar. Depender de hoisting confunde
   quem lê o código.`);

  console.log(`\n${"═".repeat(66)}`);
}, 250);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Na seção 4, troque o setTimeout por console.log direto dentro do
//      loop com var. Agora imprime 0,1,2. Por quê? O que o setTimeout
//      mudou? (Dica: o assincronismo é o Módulo 02.)
//
//   2. Declare `var nome = "a"` duas vezes seguidas. Depois tente o mesmo
//      com `let`. Qual dos dois reclama, e o que isso previne?
//
//   3. Coloque `let z = 1;` no topo do arquivo e `let z = 2;` no final.
//      Rode. O erro aparece ANTES de qualquer saída — por quê?
// -----------------------------------------------------------------------
