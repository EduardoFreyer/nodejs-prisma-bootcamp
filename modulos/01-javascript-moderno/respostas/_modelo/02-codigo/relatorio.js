/**
 * ATIVIDADE — Módulo 01
 * Módulo de relatórios: do banco de dados para a resposta da API
 *
 * 📦  MODELO EM BRANCO — não escreva aqui.
 *     Escreva em ../../02-codigo/relatorio.js (fora da pasta _modelo).
 *
 * Aluno: Eduardo Freyer
 *
 * Como rodar:
 *   cd modulos/01-javascript-moderno/respostas/02-codigo
 *   node relatorio.js
 *
 * ---------------------------------------------------------------------
 * O arquivo JÁ RODA do jeito que está — as funções devolvem valores
 * provisórios. Implemente uma de cada vez e rode de novo: a verificação
 * no final vai passando de ❌ para ✅. Use isso como seu ciclo de trabalho.
 *
 * REGRAS
 *   ✅ NENHUMA função pode alterar o array ou os objetos recebidos
 *   ✅ Use map, filter, reduce, find — nada de for clássico
 *   ✅ Use ?. e ?? onde fizer sentido
 *   ✅ const por padrão
 * ---------------------------------------------------------------------
 */

// =====================================================================
// DADOS — simula o retorno de um SELECT * FROM usuarios
// Não altere este array.
// =====================================================================
const usuariosDoBanco = [
  { id: 1, nome: "Eduardo", email: "edu@mail.com",   senha: "hash_a", plano: "Premium", ativo: true,  valorMensal: 55.9, perfil: { cidade: "São Paulo" } },
  { id: 2, nome: "Maria",   email: "maria@mail.com", senha: "hash_b", plano: "Básico",  ativo: true,  valorMensal: 19.9, perfil: { cidade: "Rio de Janeiro" } },
  { id: 3, nome: "João",    email: "joao@mail.com",  senha: "hash_c", plano: "Premium", ativo: false, valorMensal: 55.9, perfil: null },
  { id: 4, nome: "Ana",     email: "ana@mail.com",   senha: "hash_d", plano: "Básico",  ativo: true,  valorMensal: 19.9 },
];
// ⚠️ Repare: João tem perfil: null e Ana NÃO TEM o campo perfil.
//    É de propósito — é assim que dados reais chegam.


// =====================================================================
// 1. listarPublico(usuarios)
//    Devolve todos SEM o campo `senha`, acrescentando um campo `cidade`
//    extraído de perfil.cidade — ou "não informada" se não houver.
// =====================================================================
function listarPublico(usuarios) {
  // TODO: implemente
  // Dica: destructuring com rest remove um campo -> ({ senha, ...resto })
  //       optional chaining protege contra perfil null/ausente
  return [];
}


// =====================================================================
// 2. filtrarAtivos(usuarios)
// =====================================================================
function filtrarAtivos(usuarios) {
  // TODO: implemente
  return [];
}


// =====================================================================
// 3. calcularReceitaMensal(usuarios)
//    Soma o valorMensal APENAS dos usuários ativos.
//    Deve devolver 0 para uma lista vazia (pense no valor inicial!).
// =====================================================================
function calcularReceitaMensal(usuarios) {
  // TODO: implemente
  return 0;
}


// =====================================================================
// 4. buscarPorId(usuarios, id)
//    Devolve o usuário SEM a senha, ou null se não existir.
//    NÃO deixe estourar "Cannot read properties of undefined".
// =====================================================================
function buscarPorId(usuarios, id) {
  // TODO: implemente
  return null;
}


// =====================================================================
// 5. agruparPorPlano(usuarios)
//    Esperado: { Premium: 2, 'Básico': 2 }
// =====================================================================
function agruparPorPlano(usuarios) {
  // TODO: implemente com reduce
  return {};
}


// =====================================================================
// 6. ordenarPorNome(usuarios)
//    Ordem alfabética, SEM alterar o array original.
//    Dica: localeCompare lida corretamente com acentos.
// =====================================================================
function ordenarPorNome(usuarios) {
  // TODO: implemente
  return [];
}


// =====================================================================
// 7. corrigirBug(usuarios, percentual)
//    A versão abaixo TEM BUGS. Conserte-a.
//
//    Ela deveria aplicar um reajuste percentual no valorMensal e devolver
//    uma lista NOVA. O padrão, quando o percentual não é informado, é 10.
//
//    🔍 São DOIS bugs. Um deles só aparece se você chamar a função com
//       percentual = 0. O outro só aparece se você olhar o array original
//       depois de chamar a função.
// =====================================================================
function corrigirBug(usuarios, percentual) {
  const desconto = percentual || 10;

  usuarios.forEach((u) => {
    u.valorMensal = u.valorMensal * (1 - desconto / 100);
  });

  return usuarios;
}


// =====================================================================
// 🌟 DESAFIO OPCIONAL — estatisticasPorPlano(usuarios)
//    Esperado:
//      { Premium: { total: 2, ativos: 1, receita: 55.90 },
//        'Básico': { total: 2, ativos: 2, receita: 39.80 } }
//    Faça em UM ÚNICO reduce.
// =====================================================================
function estatisticasPorPlano(usuarios) {
  // TODO (opcional): implemente
  return {};
}


// =====================================================================
// VERIFICAÇÃO — não altere daqui para baixo
// =====================================================================
const ok = (c) => (c ? "✅" : "❌");
const separador = "─".repeat(60);

// Guarda uma foto do estado original para checar imutabilidade no final
const fotoOriginal = JSON.stringify(usuariosDoBanco);

console.log(`\n${separador}\n1. listarPublico\n${separador}`);
const publico = listarPublico(usuariosDoBanco);
console.log(`   ${ok(publico.length === 4)} devolveu 4 usuários (veio ${publico.length})`);
console.log(`   ${ok(publico.every((u) => u.senha === undefined))} nenhum tem campo 'senha'`);
console.log(`   Ana mora em:  ${publico.find((u) => u.nome === "Ana")?.cidade}`);
console.log(`   João mora em: ${publico.find((u) => u.nome === "João")?.cidade}`);

console.log(`\n${separador}\n2. filtrarAtivos\n${separador}`);
const ativos = filtrarAtivos(usuariosDoBanco);
console.log(`   ${ok(ativos.length === 3)} devolveu 3 (veio ${ativos.length})`);
console.log(`   ${ativos.map((u) => u.nome).join(", ")}`);

console.log(`\n${separador}\n3. calcularReceitaMensal\n${separador}`);
const receita = calcularReceitaMensal(usuariosDoBanco);
console.log(`   ${ok(Math.abs(receita - 95.7) < 0.01)} receita = ${receita.toFixed(2)} (esperado 95.70)`);
console.log(`   ${ok(calcularReceitaMensal([]) === 0)} lista vazia devolve 0`);

console.log(`\n${separador}\n4. buscarPorId\n${separador}`);
const achado = buscarPorId(usuariosDoBanco, 2);
console.log(`   ${ok(achado?.nome === "Maria")} id 2 -> ${achado?.nome}`);
console.log(`   ${ok(achado?.senha === undefined)} veio sem a senha`);
console.log(`   ${ok(buscarPorId(usuariosDoBanco, 999) === null)} id 999 -> ${buscarPorId(usuariosDoBanco, 999)}`);

console.log(`\n${separador}\n5. agruparPorPlano\n${separador}`);
const grupos = agruparPorPlano(usuariosDoBanco);
console.log(`   ${ok(grupos.Premium === 2 && grupos["Básico"] === 2)}`, grupos);

console.log(`\n${separador}\n6. ordenarPorNome\n${separador}`);
const ordenados = ordenarPorNome(usuariosDoBanco);
console.log(`   ${ordenados.map((u) => u.nome).join(", ")}`);
console.log(`   ${ok(ordenados[0]?.nome === "Ana")} primeiro é Ana`);
console.log(`   ${ok(usuariosDoBanco[0].nome === "Eduardo")} array original preservado`);

console.log(`\n${separador}\n7. corrigirBug\n${separador}`);
const valorAntes = usuariosDoBanco[0].valorMensal;
const reajustado = corrigirBug(usuariosDoBanco, 0);
console.log(`   ${ok(usuariosDoBanco[0].valorMensal === valorAntes)} original preservado (era ${valorAntes}, está ${usuariosDoBanco[0].valorMensal})`);
console.log(`   ${ok(reajustado[0]?.valorMensal === valorAntes)} percentual 0 não aplicou desconto (veio ${reajustado[0]?.valorMensal})`);

console.log(`\n${separador}\n🌟 DESAFIO (opcional)\n${separador}`);
const stats = estatisticasPorPlano(usuariosDoBanco);
if (Object.keys(stats).length === 0) {
  console.log("   (não implementado)");
} else {
  console.log(`   ${ok(stats.Premium?.ativos === 1 && Math.abs(stats["Básico"]?.receita - 39.8) < 0.01)}`);
  console.log("  ", JSON.stringify(stats, null, 2).split("\n").join("\n   "));
}

console.log(`\n${separador}\nIMUTABILIDADE GERAL\n${separador}`);
console.log(`   ${ok(JSON.stringify(usuariosDoBanco) === fotoOriginal)} nenhuma função alterou os dados originais`);
console.log("");
