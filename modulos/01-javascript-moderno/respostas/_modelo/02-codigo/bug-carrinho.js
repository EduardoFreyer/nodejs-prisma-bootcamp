/**
 * ATIVIDADE — Módulo 01, Questão 5
 * Depuração de bugs silenciosos numa API de e-commerce
 *
 * 📦  MODELO EM BRANCO — não escreva aqui.
 *     Escreva em ../../02-codigo/bug-carrinho.js (fora da pasta _modelo).
 *
 * Aluno: Eduardo Freyer
 *
 * Como rodar:
 *   cd modulos/01-javascript-moderno/respostas/02-codigo
 *   node bug-carrinho.js
 *
 * ---------------------------------------------------------------------
 * O código da PARTE 1 tem 4 bugs. Nenhum deles lança exceção: o programa
 * roda até o fim, a API devolveria 200 OK, e o resultado sai errado.
 *
 * SEU TRABALHO:
 *   1. Rode este arquivo e olhe a saída da PARTE 1
 *   2. Identifique os 4 bugs (não altere a PARTE 1 — ela é a evidência)
 *   3. Escreva as versões corretas na PARTE 2
 *   4. Rode de novo: a verificação no final vai de ❌ para ✅
 *   5. Explique cada bug em respostas/01-dissertativa.md
 *
 * 💡 Comece pela primeira linha da saída e pergunte:
 *    "por que isso não deu erro?"
 * ---------------------------------------------------------------------
 */

const separador = "─".repeat(64);

// Estado inicial do carrinho. Repare na ORDEM dos produtos.
function criarCarrinho() {
  return [
    { produto: "Mouse", preco: 80, quantidade: 2 },
    { produto: "Notebook", preco: 3500, quantidade: 1 },
    { produto: "Teclado", preco: 250, quantidade: 1 },
  ];
}


// =====================================================================
// PARTE 1 — O CÓDIGO COM BUGS
// ⚠️ NÃO ALTERE nada nesta seção. Ela é a evidência do problema.
// =====================================================================

function calcularTotalComBug(itens) {
  return itens.reduce((soma, item) => soma + item.preco * item.quantidade);
}

function aplicarCupomComBug(itens, percentual) {
  const desconto = percentual || 5;
  itens.forEach((item) => {
    item.preco = item.preco * (1 - desconto / 100);
  });
  return itens;
}

function listarMaisCarosComBug(itens) {
  return itens.sort((a, b) => b.preco - a.preco).slice(0, 2);
}


// --- Demonstração dos sintomas -------------------------------------
console.log(`\n${separador}\n🐛 PARTE 1 — O QUE O CÓDIGO COM BUGS PRODUZ\n${separador}`);

const carrinhoBug = criarCarrinho();

console.log("Carrinho inicial:      ", carrinhoBug.map((i) => i.produto).join(", "));
console.log("Preços iniciais:       ", carrinhoBug.map((i) => i.preco).join(", "));

console.log("\n1) Total do carrinho:  ", calcularTotalComBug(carrinhoBug));
console.log("   👆 esperado: 3910 (80x2 + 3500x1 + 250x1)");

// O cliente NÃO tem cupom — o sistema passa 0
aplicarCupomComBug(carrinhoBug, 0);
console.log("\n2) Preços após cupom de 0%:", carrinhoBug.map((i) => i.preco).join(", "));
console.log("   👆 esperado: 80, 3500, 250 (cupom de 0% não muda nada)");

console.log("\n3) Mais caros:         ", listarMaisCarosComBug(carrinhoBug).map((i) => i.produto).join(", "));
console.log("   Ordem do carrinho AGORA:", carrinhoBug.map((i) => i.produto).join(", "));
console.log("   👆 esperado: a ordem original (Mouse, Notebook, Teclado) intacta");

console.log(`
   Nenhuma exceção foi lançada. Uma API com esse código responderia
   200 OK e cobraria o valor errado do cliente.`);


// =====================================================================
// PARTE 2 — SUAS CORREÇÕES
//
// Implemente as três funções corretamente.
// Requisitos:
//   • calcularTotal    -> deve devolver 0 para carrinho vazio
//   • aplicarCupom     -> percentual 0 significa ZERO de desconto;
//                         padrão 5 apenas quando não informado;
//                         NÃO pode alterar o array recebido
//   • listarMaisCaros  -> NÃO pode alterar a ordem do array recebido
// =====================================================================

function calcularTotal(itens) {
  // TODO: corrija
  return 0;
}

function aplicarCupom(itens, percentual) {
  // TODO: corrija
  return itens;
}

function listarMaisCaros(itens) {
  // TODO: corrija
  return [];
}


// =====================================================================
// VERIFICAÇÃO — não altere daqui para baixo
// =====================================================================
const ok = (c) => (c ? "✅" : "❌");

console.log(`\n${separador}\n✅ PARTE 2 — VERIFICAÇÃO DAS SUAS CORREÇÕES\n${separador}`);

// --- calcularTotal ---
const c1 = criarCarrinho();
const total = calcularTotal(c1);
console.log(`${ok(total === 3910)} calcularTotal -> ${total} (esperado 3910)`);
console.log(`${ok(calcularTotal([]) === 0)} carrinho vazio -> ${calcularTotal([])} (esperado 0)`);

// --- aplicarCupom ---
const c2 = criarCarrinho();
const semCupom = aplicarCupom(c2, 0);
console.log(`\n${ok(semCupom[0]?.preco === 80)} cupom 0% -> Mouse custa ${semCupom[0]?.preco} (esperado 80)`);
console.log(`${ok(c2[0].preco === 80)} array original preservado (Mouse está ${c2[0].preco})`);

const c3 = criarCarrinho();
const com10 = aplicarCupom(c3, 10);
console.log(`${ok(com10[0]?.preco === 72)} cupom 10% -> Mouse custa ${com10[0]?.preco} (esperado 72)`);

const c4 = criarCarrinho();
const padrao = aplicarCupom(c4);
console.log(`${ok(padrao[0]?.preco === 76)} sem informar cupom -> aplica 5% -> ${padrao[0]?.preco} (esperado 76)`);

// --- listarMaisCaros ---
const c5 = criarCarrinho();
const caros = listarMaisCaros(c5);
console.log(`\n${ok(caros.length === 2)} devolveu 2 itens (veio ${caros.length})`);
console.log(`${ok(caros[0]?.produto === "Notebook")} mais caro é ${caros[0]?.produto} (esperado Notebook)`);
console.log(`${ok(c5[0].produto === "Mouse")} ordem original preservada (primeiro é ${c5[0].produto}, esperado Mouse)`);

console.log(`\n${separador}`);
console.log("Quando tudo estiver ✅, explique cada bug em 01-dissertativa.md");
console.log(`${separador}\n`);
