/**
 * EXEMPLO 05 — Bugs reais de backend (a maioria SEM mensagem de erro)
 *
 * Como rodar:
 *   node 05-bugs-reais.js
 *
 * ---------------------------------------------------------------------
 * No Módulo 00 você treinou bugs que ESTOURAM — o Node grita, você lê o
 * stack trace e corrige. Você foi bem nisso (19/20).
 *
 * Este arquivo é o nível seguinte: bugs que NÃO geram erro nenhum.
 * O programa roda, devolve 200 OK e produz o resultado errado. São os
 * que mais custam caro, porque só aparecem quando o cliente reclama.
 *
 * Para cada um: o sintoma, como investigar, a causa e a correção.
 * ---------------------------------------------------------------------
 */

const bloco = (n, titulo) =>
  console.log(`\n${"═".repeat(68)}\n🐛 BUG ${n} — ${titulo}\n${"═".repeat(68)}`);


// =====================================================================
bloco(1, "A função que destrói o objeto do chamador");
// =====================================================================

console.log(`
CENÁRIO: uma API de pedidos aplica desconto e calcula frete.
`);

function aplicarDesconto(pedido) {
  pedido.total = pedido.total * 0.9;   // 🐛 muta o parâmetro
  return pedido;
}

function calcularFrete(pedido) {
  return pedido.total > 100 ? 0 : 15;  // frete grátis acima de R$ 100
}

const pedido = { id: 1, total: 105 };

console.log("Pedido original: R$", pedido.total);
const comDesconto = aplicarDesconto(pedido);
const frete = calcularFrete(pedido);

console.log("Com desconto:    R$", comDesconto.total);
console.log("Frete cobrado:   R$", frete, " <- 🐛 deveria ser R$ 0");

console.log(`
SINTOMA:    O cliente comprou R$ 105 (frete grátis) mas foi cobrado R$ 15.
            Nenhum erro. Status 200. Cliente irritado no suporte.

INVESTIGAÇÃO:
            Imprima o objeto ANTES e DEPOIS de cada função:
              console.log("antes:", pedido.total);   // 105
              aplicarDesconto(pedido);
              console.log("depois:", pedido.total);  // 94.5  ← achou

CAUSA:      aplicarDesconto MUTOU o objeto recebido. Quando calcularFrete
            leu 'pedido', o valor já estava com desconto (94.5), abaixo
            dos 100 exigidos para frete grátis.

CORREÇÃO:   function aplicarDesconto(pedido) {
              return { ...pedido, total: pedido.total * 0.9 };
            }
`);

// Demonstrando a versão corrigida:
function aplicarDescontoCerto(p) {
  return { ...p, total: p.total * 0.9 };
}
const pedido2 = { id: 2, total: 105 };
const comDesconto2 = aplicarDescontoCerto(pedido2);
console.log("✅ CORRIGIDO -> original:", pedido2.total,
            "| com desconto:", comDesconto2.total,
            "| frete:", calcularFrete(pedido2));


// =====================================================================
bloco(2, "O relatório que quebra só para usuário novo");
// =====================================================================

function calcularTotalGasto(pedidos) {
  return pedidos.reduce((soma, p) => soma + p.valor);   // 🐛 sem valor inicial
}

console.log("\nUsuário com pedidos:");
console.log("   Total: R$", calcularTotalGasto([{ valor: 50 }, { valor: 30 }]));

console.log("\nUsuário RECÉM-CADASTRADO (nenhum pedido ainda):");
try {
  calcularTotalGasto([]);
} catch (erro) {
  console.log(`   ❌ ${erro.name}: ${erro.message}`);
}

console.log(`
SINTOMA:    Funciona em todos os testes. Quebra em produção assim que um
            usuário novo abre a tela de relatório.

POR QUE PASSOU:  Nos testes o array sempre tem dados. Array vazio é o
            caso que ninguém lembra de testar — e é o estado NORMAL de
            todo usuário no primeiro dia.

CAUSA:      Sem valor inicial, reduce usa o primeiro elemento como
            acumulador. Array vazio não tem primeiro elemento.

CORREÇÃO:   return pedidos.reduce((soma, p) => soma + p.valor, 0);
                                                              ▲
`);
const corrigido = (pedidos) => pedidos.reduce((s, p) => s + p.valor, 0);
console.log("✅ CORRIGIDO -> array vazio:", corrigido([]), "| com dados:", corrigido([{ valor: 50 }]));


// =====================================================================
bloco(3, "O 0 que virou 10 (a diferença entre || e ??)");
// =====================================================================

function calcularPreco(corpo) {
  const desconto = corpo.desconto || 10;   // 🐛
  return 100 - desconto;
}

console.log("\nCliente NÃO informou desconto (undefined):");
console.log("   preço:", calcularPreco({}), "<- ✅ correto, aplicou o padrão de 10");

console.log("\nCliente informou desconto ZERO explicitamente:");
console.log("   preço:", calcularPreco({ desconto: 0 }), "<- 🐛 deveria ser 100");

console.log(`
SINTOMA:    Um cliente sem direito a desconto recebeu 10% mesmo assim.
            Prejuízo silencioso, multiplicado por milhares de pedidos.

INVESTIGAÇÃO:
            console.log(corpo.desconto);         // 0
            console.log(corpo.desconto || 10);   // 10  ← achou

CAUSA:      || cai no padrão para QUALQUER valor falsy — e 0 é falsy.
            Mas 0 aqui é um valor legítimo enviado pelo cliente.

CORREÇÃO:   const desconto = corpo.desconto ?? 10;
`);
const calcularCerto = (c) => 100 - (c.desconto ?? 10);
console.log("✅ CORRIGIDO -> sem desconto:", calcularCerto({}),
            "| desconto 0:", calcularCerto({ desconto: 0 }));


// =====================================================================
bloco(4, "A lista que se reordenou sozinha");
// =====================================================================

function ordenarPorNome(usuarios) {
  return usuarios.sort((a, b) => a.nome.localeCompare(b.nome));  // 🐛 sort muta
}

const listaOriginal = [
  { nome: "Zeca", ordemCadastro: 1 },
  { nome: "Ana",  ordemCadastro: 2 },
  { nome: "Bia",  ordemCadastro: 3 },
];

console.log("\nOrdem de cadastro antes:", listaOriginal.map((u) => u.nome).join(", "));
const porNome = ordenarPorNome(listaOriginal);
console.log("Ordenado por nome:      ", porNome.map((u) => u.nome).join(", "));
console.log("Ordem de cadastro AGORA:", listaOriginal.map((u) => u.nome).join(", "), "🐛");

console.log(`
SINTOMA:    Uma tela mostra "últimos cadastrados" e a ordem está errada —
            mas só depois que o usuário visita a tela de listagem alfabética.
            Bug intermitente, difícil de reproduzir.

CAUSA:      sort() MUTA o array original. As duas telas compartilham a
            mesma lista em memória (mesma referência!).

CORREÇÃO:   return [...usuarios].sort((a, b) => a.nome.localeCompare(b.nome));
                   ▲▲▲▲ copia antes de ordenar
`);
const ordenarCerto = (us) => [...us].sort((a, b) => a.nome.localeCompare(b.nome));
const lista2 = [{ nome: "Zeca" }, { nome: "Ana" }];
ordenarCerto(lista2);
console.log("✅ CORRIGIDO -> original preservado:", lista2.map((u) => u.nome).join(", "));


// =====================================================================
bloco(5, "O map que devolveu um monte de undefined");
// =====================================================================

const produtos = [{ nome: "Notebook" }, { nome: "Mouse" }];

const nomesErrado = produtos.map((p) => { p.nome });
console.log("\nmap((p) => { p.nome })   ->", nomesErrado, "🐛");

const nomesCerto1 = produtos.map((p) => p.nome);
const nomesCerto2 = produtos.map((p) => { return p.nome; });
const objetos = produtos.map((p) => ({ titulo: p.nome }));

console.log("map((p) => p.nome)       ->", nomesCerto1, "✅");
console.log("map((p) => { return ... })->", nomesCerto2, "✅");
console.log("map((p) => ({ ... }))    ->", objetos, "✅");

console.log(`
SINTOMA:    A API devolve [null, null, null] no JSON. Nenhum erro.

CAUSA:      A chave { depois da seta foi lida como CORPO DA FUNÇÃO, não
            como objeto literal. E o corpo não tem return, então a função
            devolve undefined para cada item.

CORREÇÃO:   Sem chaves, ou com return explícito, ou objeto entre parênteses.
`);


// =====================================================================
bloco(6, "O find que não achou nada (esse ESTOURA)");
// =====================================================================

const usuarios = [{ id: 1, nome: "Eduardo" }];

function buscarNome(id) {
  const usuario = usuarios.find((u) => u.id === id);
  return usuario.nome;   // 🐛 e se não achar?
}

console.log("\nbuscarNome(1):", buscarNome(1), "✅");
console.log("buscarNome(999):");
try {
  buscarNome(999);
} catch (erro) {
  console.log(`   ❌ ${erro.name}: ${erro.message}`);
}

console.log(`
COMO LER ESSE ERRO:
   "Cannot read properties of undefined (reading 'nome')"
                                  ▲                ▲
                    de algo undefined      você tentou ler .nome

   Pergunta: o que está à esquerda do .nome?  ->  usuario
   Então: por que usuario é undefined?        ->  o find não achou

CORREÇÃO (numa rota de API):

   function buscarUsuario(req, res) {
     const usuario = usuarios.find(u => u.id === Number(req.params.id));

     if (!usuario) {
       return res.status(404).json({ erro: "Usuário não encontrado" });
     }

     return res.json(usuario);
   }

   Sem o if, a API responde 500 (erro interno do servidor) quando o
   correto é 404 (recurso não existe). Status errado é apontado em
   code review — e em entrevista.
`);


// =====================================================================
console.log(`${"═".repeat(68)}
📌 O MÉTODO — como investigar bug que não gera erro
${"═".repeat(68)}

   1. RESULTADO ESPERADO vs. OBTIDO
      Escreva os dois lado a lado. "Está errado" não é diagnóstico.

   2. IMPRIMA O CAMINHO
      console.log ANTES e DEPOIS de cada transformação. O ponto onde o
      valor muda inesperadamente é onde está o bug.

   3. DESCONFIE DE MUTAÇÃO
      Se um valor "mudou sozinho", procure: sort, reverse, push, splice,
      e funções que alteram parâmetros.

   4. TESTE OS EXTREMOS
      Array vazio. Zero. String vazia. null. Campo ausente.
      É sempre aí que o bug de produção mora — nunca no caso feliz.

   5. LEIA O QUE O CÓDIGO FAZ, NÃO O QUE VOCÊ QUIS QUE ELE FIZESSE
      O erro mais difícil de achar é aquele que você "sabe" que está certo.
${"═".repeat(68)}
`);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. No BUG 1, inverta a ordem: calcule o frete ANTES do desconto.
//      O bug desaparece? Isso conserta o problema ou só o esconde?
//
//   2. No BUG 4, as duas telas usam a mesma lista. Use structuredClone
//      em vez de spread. Funciona igual? Qual é mais adequado aqui?
//
//   3. Escreva a sua própria versão do BUG 3, mas com string vazia ("")
//      em vez de 0. Qual campo de um cadastro real poderia ser ""?
// -----------------------------------------------------------------------
