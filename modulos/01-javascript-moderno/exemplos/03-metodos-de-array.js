/**
 * EXEMPLO 03 — Métodos de array com casos reais de backend
 *
 * Como rodar:
 *   node 03-metodos-de-array.js
 *
 * Este é o trabalho diário de um dev backend: pegar o que veio do banco
 * e transformar no que a API precisa devolver.
 */

const linha = (t) => console.log(`\n${"─".repeat(66)}\n${t}\n${"─".repeat(66)}`);

// Simula o retorno de um SELECT * FROM usuarios
const usuarios = [
  { id: 1, nome: "Eduardo", email: "edu@mail.com",   senha: "hash_abc", plano: "Premium", ativo: true,  valorMensal: 55.9 },
  { id: 2, nome: "Maria",   email: "maria@mail.com", senha: "hash_def", plano: "Básico",  ativo: true,  valorMensal: 19.9 },
  { id: 3, nome: "João",    email: "joao@mail.com",  senha: "hash_ghi", plano: "Premium", ativo: false, valorMensal: 55.9 },
  { id: 4, nome: "Ana",     email: "ana@mail.com",   senha: "hash_jkl", plano: "Básico",  ativo: true,  valorMensal: 19.9 },
];

// =====================================================================
linha("1. map — TRANSFORMAR cada item (mesmo tamanho)");
// =====================================================================

const nomes = usuarios.map((u) => u.nome);
console.log("Só os nomes:", nomes);

// O uso nº 1 no backend: entidade do banco -> resposta da API
const respostaPublica = usuarios.map((u) => ({
  id: u.id,
  nome: u.nome,
  plano: u.plano,
}));

console.log("\nResposta pública da API (sem senha, sem valor):");
console.log(respostaPublica);

console.log(`
   ⚠️ Repare nos PARÊNTESES em  (u) => ({ ... })
      Sem eles o JS lê as chaves como corpo da função e retorna undefined.`);

const errado = usuarios.map((u) => { u.nome });
console.log("   Sem parênteses ->", errado, "❌");


// =====================================================================
linha("2. filter — SELECIONAR itens (tamanho menor ou igual)");
// =====================================================================

const ativos = usuarios.filter((u) => u.ativo);
console.log("Usuários ativos:", ativos.map((u) => u.nome));

const premiumAtivos = usuarios.filter((u) => u.ativo && u.plano === "Premium");
console.log("Premium E ativos:", premiumAtivos.map((u) => u.nome));

const nenhum = usuarios.filter((u) => u.plano === "Diamante");
console.log("Plano inexistente:", nenhum, "<- array VAZIO, não undefined");


// =====================================================================
linha("3. find — UM item... e o undefined que vem junto");
// =====================================================================

const encontrado = usuarios.find((u) => u.id === 2);
console.log("find(id === 2) ->", encontrado.nome);

const naoEncontrado = usuarios.find((u) => u.id === 999);
console.log("find(id === 999) ->", naoEncontrado, "⚠️");

console.log("\nO que acontece se você usar direto, sem verificar:");
try {
  console.log(naoEncontrado.nome);
} catch (erro) {
  console.log(`   ❌ ${erro.name}: ${erro.message}`);
}

console.log(`
   👆 Este é O ERRO mais comum da carreira. Agora você sabe de onde ele
      nasce na vida real: o find não achou e devolveu undefined.

   O jeito certo numa rota de API:

     const usuario = usuarios.find(u => u.id === id);

     if (!usuario) {
       return res.status(404).json({ erro: "Usuário não encontrado" });
     }

     // daqui pra frente é seguro usar usuario.nome

   Sem essa verificação sua API responde 500 (erro interno) quando o
   correto seria 404 (não encontrado). Isso é apontado em code review.`);


// =====================================================================
linha("4. reduce — CONDENSAR em um único valor");
// =====================================================================

const receitaTotal = usuarios
  .filter((u) => u.ativo)
  .reduce((total, u) => total + u.valorMensal, 0);
//         ▲       ▲                            ▲
//    acumulador  item                    valor inicial

console.log("Receita mensal dos ativos: R$", receitaTotal.toFixed(2));

console.log("\nPasso a passo do acumulador:");
usuarios
  .filter((u) => u.ativo)
  .reduce((total, u) => {
    const novo = total + u.valorMensal;
    console.log(`   ${total.toFixed(2).padStart(6)} + ${u.valorMensal} (${u.nome}) = ${novo.toFixed(2)}`);
    return novo;
  }, 0);

// reduce também AGRUPA — padrão muito usado em relatório
const porPlano = usuarios.reduce((acc, u) => {
  acc[u.plano] = (acc[u.plano] || 0) + 1;
  return acc;
}, {});

console.log("\nContagem por plano:", porPlano);

console.log("\n⚠️ SEMPRE passe o valor inicial:");
try {
  [].reduce((a, b) => a + b);
} catch (erro) {
  console.log(`   [].reduce(fn)     -> ❌ ${erro.name}: ${erro.message}`);
}
console.log("   [].reduce(fn, 0)  -> ✅", [].reduce((a, b) => a + b, 0));
console.log(`
   Isso passa em todos os testes (lá o array sempre tem dados) e quebra
   em produção quando um usuário novo, sem pedidos, abre o relatório.`);


// =====================================================================
linha("5. some / every — perguntas de sim ou não");
// =====================================================================

console.log("Existe algum Premium?  ", usuarios.some((u) => u.plano === "Premium"));
console.log("Todos estão ativos?    ", usuarios.every((u) => u.ativo));
console.log("Todos têm e-mail?      ", usuarios.every((u) => Boolean(u.email)));

console.log(`
   Use some() no lugar de filter(...).length > 0 — além de mais legível,
   ele PARA assim que acha o primeiro, sem percorrer o resto.`);


// =====================================================================
linha("6. ENCADEAMENTO — o padrão profissional");
// =====================================================================

const relatorio = usuarios
  .filter((u) => u.ativo)                                 // 1. só ativos
  .map((u) => ({ nome: u.nome, plano: u.plano }))         // 2. campos públicos
  .sort((a, b) => a.nome.localeCompare(b.nome));          // 3. ordena por nome

console.log("Relatório final:");
console.table(relatorio);
console.log("   Lê-se de cima para baixo, como uma receita.");


// =====================================================================
linha("7. ⚠️ sort MUTA o array original");
// =====================================================================

const nums = [3, 1, 2];
console.log("antes do sort:", nums);
nums.sort();
console.log("depois do sort:", nums, "❌ o ORIGINAL mudou");

const nums2 = [3, 1, 2];
const ordenado = [...nums2].sort();
console.log("\ncom cópia -> original:", nums2, "✅ intacto | novo:", ordenado);

console.log(`
   NÃO mutam (devolvem array novo):  map, filter, reduce, slice, concat
   MUTAM o original:                 sort, reverse, push, pop, splice

   Saber quais mutam é conhecimento de trabalho, não curiosidade.`);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Escreva um filter que devolve só os usuários do plano "Básico"
//      que estão ativos. Confira se dá Maria e Ana.
//
//   2. Use reduce para somar o valorMensal de TODOS (não só ativos).
//      Resultado esperado: 151.60
//
//   3. Adapte o agrupamento da seção 4 para agrupar por `ativo` em vez
//      de por plano. O que aparece como chave do objeto?
//
//   4. Tente usar .find() para buscar id 999 e acessar .nome usando
//      optional chaining (?.). O que muda?
// -----------------------------------------------------------------------
