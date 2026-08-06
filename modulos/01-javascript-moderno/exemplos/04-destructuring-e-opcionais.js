/**
 * EXEMPLO 04 — Destructuring, optional chaining (?.) e nullish (??)
 *
 * Como rodar:
 *   node 04-destructuring-e-opcionais.js
 *
 * Estas três ferramentas aparecem em praticamente toda rota de API que
 * você vai escrever da Fase 2 em diante.
 */

const linha = (t) => console.log(`\n${"─".repeat(66)}\n${t}\n${"─".repeat(66)}`);

// =====================================================================
linha("1. DESTRUCTURING BÁSICO");
// =====================================================================

const usuario = { id: 1, nome: "Eduardo", email: "edu@mail.com", senha: "hash_abc" };

const { nome, email } = usuario;
console.log("nome:", nome, "| email:", email);

// Renomeando (útil quando há conflito de nomes no escopo)
const { nome: nomeUsuario } = usuario;
console.log("renomeado ->", nomeUsuario);

// Valor padrão quando o campo não existe
const { telefone = "não informado" } = usuario;
console.log("com padrão ->", telefone);


// =====================================================================
linha("2. O PADRÃO MAIS ÚTIL — remover campo sensível");
// =====================================================================

const usuarioDoBanco = {
  id: 1,
  nome: "Eduardo",
  email: "edu@mail.com",
  senha: "$2b$10$hashSuperSecreto",
  criadoEm: "2026-01-15",
};

const { senha, ...usuarioPublico } = usuarioDoBanco;

console.log("O que veio do banco:");
console.log(usuarioDoBanco);
console.log("\nO que a API devolve:");
console.log(usuarioPublico);

console.log(`
   O ...resto (rest) junta tudo que sobrou num objeto NOVO.

   ⚠️ NUNCA devolva a senha numa resposta de API — nem o hash.
      Este é o jeito idiomático de garantir isso.`);


// =====================================================================
linha("3. DESTRUCTURING EM ROTAS DE API (prévia do Módulo 05)");
// =====================================================================

// Simulando o objeto de requisição que o Express entrega
const req = {
  params: { id: "42" },
  query: { pagina: "2" },
  body: { nome: "Maria", email: "maria@mail.com", desconto: 0 },
};

const { id } = req.params;
const { pagina = 1, limite = 20 } = req.query;
const { nome: nomeNovo, email: emailNovo } = req.body;

console.log("da URL /usuarios/:id  -> id =", id);
console.log("da query ?pagina=2    -> pagina =", pagina, "| limite =", limite, "(padrão)");
console.log("do corpo JSON         -> nome =", nomeNovo, "| email =", emailNovo);


// =====================================================================
linha("4. DESTRUCTURING DE ARRAY (por posição)");
// =====================================================================

const [primeiro, segundo] = ["a", "b", "c"];
console.log("primeiro:", primeiro, "| segundo:", segundo);

const [, , terceiro] = ["a", "b", "c"];
console.log("pulando dois ->", terceiro);

// Troca de valores sem variável auxiliar
let p = 1;
let q = 2;
[p, q] = [q, p];
console.log("depois da troca -> p =", p, "| q =", q);


// =====================================================================
linha("5. OPTIONAL CHAINING (?.) — não quebrar em dado ausente");
// =====================================================================

const semEndereco = { nome: "Eduardo" };

console.log("Sem ?.:");
try {
  console.log(semEndereco.endereco.cidade);
} catch (erro) {
  console.log(`   ❌ ${erro.name}: ${erro.message}`);
}

console.log("Com ?.:");
console.log("   semEndereco.endereco?.cidade ->", semEndereco.endereco?.cidade, "✅ não quebra");

// Encadeando vários níveis
const pedido = { id: 1, cliente: { nome: "Maria" } };
console.log("\n   pedido?.cliente?.endereco?.cidade ->", pedido?.cliente?.endereco?.cidade);
console.log("   Sem ?. isso exigiria três if aninhados.");

console.log(`
   ⚠️ NÃO use ?. em tudo. Se um campo DEVERIA existir e não existe,
      você QUER o erro — ele revela um bug. Use ?. só onde a ausência
      é um caso legítimo do negócio.`);


// =====================================================================
linha("6. ?? vs || — a diferença que causa bug de verdade");
// =====================================================================

const quantidade = 0;
const nomeVazio = "";

console.log("quantidade = 0");
console.log("   quantidade || 10  ->", quantidade || 10, "❌ ERRADO — 0 é válido!");
console.log("   quantidade ?? 10  ->", quantidade ?? 10, "✅ correto");

console.log("\nnomeVazio = \"\"");
console.log('   nomeVazio || "Anônimo"  ->', nomeVazio || "Anônimo", "<- descartou a string vazia");
console.log('   nomeVazio ?? "Anônimo"  ->', `"${nomeVazio ?? "Anônimo"}"`, "<- respeitou");

console.log(`
   || cai no padrão para QUALQUER valor falsy:
      0, "", false, NaN, null, undefined

   ?? cai no padrão APENAS para null e undefined.`);

console.log("\n--- O bug clássico numa API ---");
const corpoDaRequisicao = { desconto: 0 };  // cliente enviou desconto ZERO

const descontoErrado = corpoDaRequisicao.desconto || 10;
const descontoCerto = corpoDaRequisicao.desconto ?? 10;

console.log(`   Cliente enviou desconto: ${corpoDaRequisicao.desconto}`);
console.log(`   Com || -> aplica ${descontoErrado}%  ❌ o cliente NÃO pediu desconto`);
console.log(`   Com ?? -> aplica ${descontoCerto}%   ✅`);

console.log(`
   Regra prática:
     Para VALORES (número, string) -> use ??
     Para booleano onde qualquer falsy deve mesmo virar padrão -> || serve`);


// =====================================================================
linha("7. JUNTANDO TUDO — uma função de listagem realista");
// =====================================================================

const usuariosDoBanco = [
  { id: 1, nome: "Eduardo", senha: "hash1", perfil: { cidade: "São Paulo" }, ativo: true },
  { id: 2, nome: "Maria",   senha: "hash2", perfil: null,                    ativo: true },
  { id: 3, nome: "João",    senha: "hash3", ativo: false },
];

function listarUsuarios(lista, opcoes = {}) {
  const { apenasAtivos = true, limite = 10 } = opcoes;

  return lista
    .filter((u) => (apenasAtivos ? u.ativo : true))
    .slice(0, limite)
    .map(({ senha, ...publico }) => ({
      ...publico,
      cidade: publico.perfil?.cidade ?? "não informada",
    }));
}

console.log("listarUsuarios(usuariosDoBanco):");
console.log(listarUsuarios(usuariosDoBanco));

console.log("\nlistarUsuarios(usuariosDoBanco, { apenasAtivos: false }):");
console.log(listarUsuarios(usuariosDoBanco, { apenasAtivos: false }).map((u) => u.nome));

console.log(`
   Repare em tudo que essa função usa:
     • parâmetro com valor padrão      opcoes = {}
     • destructuring com padrão        { apenasAtivos = true, limite = 10 }
     • destructuring no parâmetro      ({ senha, ...publico })
     • spread para montar objeto novo  { ...publico, cidade }
     • optional chaining               publico.perfil?.cidade
     • nullish coalescing              ?? "não informada"
     • encadeamento                    filter -> slice -> map

   Isso é código de produção. Nenhuma linha é enfeite.`);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Na seção 7, remova o `?.` de `publico.perfil?.cidade` e rode.
//      Qual usuário faz quebrar, e por quê?
//
//   2. Troque o `??` por `||` na mesma linha. Depois mude a cidade da
//      Maria para "" (string vazia). O que muda entre os dois?
//
//   3. Chame listarUsuarios(usuariosDoBanco, { limite: 1 }). O padrão
//      de apenasAtivos continua valendo? Por quê?
// -----------------------------------------------------------------------
