/**
 * EXEMPLO 03 — Tipos de dados e template literals
 *
 * Como rodar:
 *   node 03-tipos.js
 */

console.log("===== OS TIPOS PRIMITIVOS =====\n");

const texto = "Eduardo";        // string
const numero = 27;              // number
const decimal = 19.9;           // number também! JS não separa int de float
const verdadeiro = true;        // boolean
const vazioIntencional = null;  // null — vazio DE PROPÓSITO
let naoDefinido;                // undefined — ninguém colocou valor

console.log("texto:            ", texto, "->", typeof texto);
console.log("numero:           ", numero, "->", typeof numero);
console.log("decimal:          ", decimal, "->", typeof decimal);
console.log("verdadeiro:       ", verdadeiro, "->", typeof verdadeiro);
console.log("naoDefinido:      ", naoDefinido, "->", typeof naoDefinido);
console.log("vazioIntencional: ", vazioIntencional, "->", typeof vazioIntencional);

console.log("\n⚠️  Repare: typeof null retornou 'object'.");
console.log("   Isso é um BUG do JavaScript desde 1995, nunca corrigido");
console.log("   porque quebraria milhões de sites. Cai em entrevista.\n");


console.log("===== UNDEFINED vs NULL NA PRÁTICA =====\n");

// Situação real: um formulário de cadastro onde só o nome é obrigatório.
const cadastro = {
  nome: "Eduardo",
  telefone: undefined, // o usuário simplesmente não preencheu
  apelido: null,       // o usuário APAGOU o apelido que existia antes
};

console.log("Nome:    ", cadastro.nome);
console.log("Telefone:", cadastro.telefone, "<- nunca foi preenchido");
console.log("Apelido: ", cadastro.apelido, "<- foi apagado de propósito");

console.log("\n>> No backend isso importa: 'undefined' geralmente significa");
console.log(">> 'não mexa nesse campo'. Já 'null' significa 'apague esse campo'.");
console.log(">> O Prisma usa exatamente essa distinção (você verá no Módulo 09).\n");


console.log("===== TEMPLATE LITERALS =====\n");

const nome = "Eduardo";
const idade = 27;

// ❌ Jeito antigo: concatenação com +
console.log("Antigo:  " + "Olá, " + nome + "! Você tem " + idade + " anos.");

// ✅ Jeito moderno: template literal com CRASE e ${}
console.log(`Moderno: Olá, ${nome}! Você tem ${idade} anos.`);

// Dentro de ${} cabe qualquer expressão, não só variáveis
console.log(`Conta:   No ano que vem você terá ${idade + 1} anos.`);
console.log(`Maiúsc:  Seu nome em maiúsculas é ${nome.toUpperCase()}.`);

// E permite quebra de linha natural
const mensagemEmail = `Olá, ${nome}.

Sua conta foi criada com sucesso.
Bem-vindo ao sistema!`;

console.log("\n--- E-mail que o backend enviaria ---");
console.log(mensagemEmail);
console.log("-------------------------------------\n");


console.log("===== A PEGADINHA DA CRASE =====\n");

// Com CRASE ` ` → o ${} é interpretado
console.log(`Com crase:  Olá, ${nome}`);

// Com ASPAS ' ' → o ${} vira texto literal. Não dá erro, só não funciona!
console.log('Com aspas:  Olá, ${nome}');

console.log("\n>> Esse é um dos erros mais chatos do começo, porque NÃO dá erro.");
console.log(">> O programa roda e imprime a bobagem. Sempre confira a crase.\n");


console.log("===== SOMANDO STRING COM NUMBER (cuidado!) =====\n");

console.log('"5" + 3 =', "5" + 3, "  <- virou string, ele CONCATENOU");
console.log('"5" - 3 =', "5" - 3, "   <- virou number, ele SUBTRAIU");
console.log("  5  + 3 =", 5 + 3, "   <- number normal");

console.log("\n>> O + é ambíguo: serve para somar E para juntar texto.");
console.log(">> Quando um dos lados é string, ele junta em vez de somar.");
console.log(">> Isso causa bugs reais: um valor que veio do formulário chega");
console.log(">> como string e o seu total sai errado. Você vai aprender a");
console.log(">> converter e validar isso corretamente no Módulo 07.\n");


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Crie uma const com seu nome e outra com sua idade, e imprima uma
//      frase usando template literal.
//   2. Rode `console.log(typeof typeof 1)`. O resultado surpreende? Por quê?
//   3. Teste `console.log("10" * 2)` e `console.log("10" + 2)`.
//      Por que um dá 20 e o outro dá "102"?
// -----------------------------------------------------------------------
