/**
 * EXEMPLO 01 — Valor vs. Referência
 *
 * Como rodar:
 *   node 01-valor-vs-referencia.js
 *
 * Este é O exemplo mais importante do módulo. Se só der para rodar um,
 * rode este. Ele explica por que `const` não protege objetos.
 */

const linha = (t) => console.log(`\n${"─".repeat(66)}\n${t}\n${"─".repeat(66)}`);

// =====================================================================
linha("1. PRIMITIVOS — cada variável tem sua própria caixa");
// =====================================================================

let a = 10;
let b = a; // b recebe uma CÓPIA do valor
b = 20;

console.log("a =", a, " <- intacto");
console.log("b =", b);
console.log("\n   a ──► [ 10 ]    duas caixas separadas");
console.log("   b ──► [ 20 ]");


// =====================================================================
linha("2. OBJETOS — dois nomes, UMA caixa só");
// =====================================================================

const usuario1 = { nome: "Eduardo" };
const usuario2 = usuario1; // NÃO copiou o objeto — copiou o endereço

usuario2.nome = "João";

console.log("usuario1.nome =", usuario1.nome, "<- mudou também!");
console.log("usuario2.nome =", usuario2.nome);
console.log("\n   usuario1 ──┐");
console.log("              ├──► [ { nome: 'João' } ]   uma caixa só");
console.log("   usuario2 ──┘");


// =====================================================================
linha("3. POR QUE const NÃO PROTEGE O CONTEÚDO");
// =====================================================================

const usuario = { nome: "Eduardo", idade: 26 };

usuario.nome = "João";          // permitido
usuario.email = "j@mail.com";   // permitido — pode até ADICIONAR campo
delete usuario.idade;           // permitido — e REMOVER

console.log("Depois de alterar, adicionar e remover:");
console.log(usuario);

console.log("\nAgora tentando REATRIBUIR a variável:");
try {
  // eslint-disable-next-line no-const-assign
  usuario = { nome: "Maria" };
} catch (erro) {
  console.log(`   ❌ ${erro.name}: ${erro.message}`);
}

console.log(`
   💡 const = etiqueta colada numa caixa.
      A etiqueta não pode ir para outra caixa (reatribuir → erro),
      mas nada impede abrir a caixa e mexer dentro.`);


// =====================================================================
linha("4. COMPARAÇÃO — conteúdo igual NÃO é o mesmo objeto");
// =====================================================================

const x = { nome: "Eduardo" };
const y = { nome: "Eduardo" };
const z = x;

console.log("x === y ?", x === y, " <- conteúdo igual, endereços diferentes");
console.log("x === z ?", x === z, "  <- mesma referência");
console.log("x.nome === y.nome ?", x.nome === y.nome, "  <- comparando primitivos");

// Caso real de backend
const permissoes = [{ tipo: "admin" }, { tipo: "editor" }];
console.log("\nBuscando permissão 'admin' na lista:");
console.log("   includes({tipo:'admin'}) ->", permissoes.includes({ tipo: "admin" }), "❌ nunca acha");
console.log("   some(p => p.tipo==='admin') ->", permissoes.some((p) => p.tipo === "admin"), "✅");


// =====================================================================
linha("5. CÓPIA RASA (spread) — resolve o primeiro nível");
// =====================================================================

const original = { nome: "Eduardo", idade: 26 };
const copia = { ...original };
copia.nome = "João";

console.log("original.nome =", original.nome, "<- ✅ intacto");
console.log("copia.nome    =", copia.nome);


// =====================================================================
linha("6. A ARMADILHA — 'rasa' significa rasa mesmo");
// =====================================================================

const comEndereco = {
  nome: "Eduardo",
  endereco: { cidade: "São Paulo" }, // objeto DENTRO do objeto
};

const copiaRasa = { ...comEndereco };
copiaRasa.endereco.cidade = "Rio de Janeiro";

console.log("Depois de mudar a cidade só na cópia:");
console.log("   original.endereco.cidade =", comEndereco.endereco.cidade, "<- ❌ VAZOU!");

console.log(`
   O spread copiou o primeiro nível. O campo 'endereco' continua sendo
   um endereço compartilhado — o post-it foi duplicado, mas aponta para
   a mesma casa aninhada.`);


// =====================================================================
linha("7. CÓPIA PROFUNDA — structuredClone");
// =====================================================================

const base = { nome: "Eduardo", endereco: { cidade: "São Paulo" } };
const profunda = structuredClone(base);
profunda.endereco.cidade = "Rio de Janeiro";

console.log("base.endereco.cidade     =", base.endereco.cidade, "<- ✅ intacto");
console.log("profunda.endereco.cidade =", profunda.endereco.cidade);
console.log("\n   structuredClone é nativo do Node desde a v17. Nada para instalar.");


// =====================================================================
linha("8. O BUG DE MUTAÇÃO — o mais importante da aula");
// =====================================================================

// ❌ ERRADO — muta o objeto recebido
function aplicarDescontoErrado(pedido) {
  pedido.total = pedido.total * 0.9;
  return pedido;
}

// ✅ CERTO — devolve um objeto novo
function aplicarDescontoCerto(pedido) {
  return { ...pedido, total: pedido.total * 0.9 };
}

console.log("--- Versão ERRADA ---");
const pedidoA = { id: 1, total: 100 };
aplicarDescontoErrado(pedidoA);
console.log("pedidoA.total depois =", pedidoA.total, "❌ o original foi destruído");

console.log("\n--- Versão CERTA ---");
const pedidoB = { id: 1, total: 100 };
const comDesconto = aplicarDescontoCerto(pedidoB);
console.log("pedidoB.total    =", pedidoB.total, "✅ intacto");
console.log("comDesconto.total =", comDesconto.total);

console.log(`
   Por que isso importa numa API real:

     const pedido = await buscarPedido(id);
     const comDesconto = aplicarDesconto(pedido);
     const comFrete    = calcularFrete(pedido);   // ⚠️ já recebe com desconto!

   O frete sai calculado sobre o valor errado. Nenhum erro é lançado.
   Ninguém percebe até o cliente reclamar.`);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Na seção 6, troque `{ ...comEndereco }` por
//      `structuredClone(comEndereco)` e rode de novo. O vazamento some?
//
//   2. Crie um array `const nums = [1,2,3]`, faça `const copia = nums`,
//      dê `copia.push(4)` e imprima `nums`. Explique o resultado.
//
//   3. Rode: console.log(Object.freeze({a:1}) === Object.freeze({a:1}))
//      Por que dá false mesmo os dois estando congelados?
// -----------------------------------------------------------------------
