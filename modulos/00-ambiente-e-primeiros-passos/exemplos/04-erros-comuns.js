/**
 * EXEMPLO 04 — Aprendendo a ler mensagens de erro
 *
 * Como rodar:
 *   node 04-erros-comuns.js
 *
 * ---------------------------------------------------------------------
 * Este arquivo PROVOCA erros de propósito para você ver como cada um se
 * apresenta. Ele não vai quebrar: os erros são capturados e explicados.
 *
 * Sobre o try/catch que aparece abaixo: por enquanto, entenda apenas que
 * "try" = tente executar isso, e "catch" = se der erro, faça isso em vez
 * de derrubar o programa. Você vai estudar isso a fundo no Módulo 07,
 * quando montar o tratamento de erros de uma API.
 * ---------------------------------------------------------------------
 */

const linha = "─".repeat(70);

function demonstrar(titulo, causa, correcao, fn) {
  console.log(`\n${linha}\n🔧 ${titulo}\n${linha}`);
  try {
    fn();
    console.log("(não deu erro desta vez)");
  } catch (erro) {
    console.log(`MENSAGEM DO NODE:  ${erro.name}: ${erro.message}`);
    console.log(`CAUSA:             ${causa}`);
    console.log(`CORREÇÃO:          ${correcao}`);
  }
}


console.log("\n📚 OS 4 ERROS QUE VOCÊ MAIS VAI VER NO COMEÇO\n");


// ---------------------------------------------------------------------
demonstrar(
  "ERRO 1 — ReferenceError",
  "Você usou um nome que nunca foi criado. 90% das vezes é erro de digitação\n                   ou diferença de maiúscula/minúscula (nome ≠ Nome ≠ NOME).",
  "Confira a grafia da variável. Aqui o certo seria 'nome', não 'nomeCompleto'.",
  () => {
    const nome = "Eduardo";
    // A variável se chama 'nome', mas estamos pedindo 'nomeCompleto':
    console.log(nomeCompleto);
  }
);


// ---------------------------------------------------------------------
demonstrar(
  "ERRO 2 — TypeError (reatribuir const)",
  "const cria um valor que NÃO pode ser reatribuído.",
  "Se o valor precisa mudar → use let. Se não deveria mudar → o defeito está\n                   em quem tentou alterar, não na declaração.",
  () => {
    const idade = 27;
    idade = 28; // ← aqui estoura
  }
);


// ---------------------------------------------------------------------
demonstrar(
  "ERRO 3 — TypeError (chamar algo que não é função)",
  "Você usou () em algo que não é uma função. Muito comum ao errar o nome\n                   de um método: 'toUpperCase' existe, 'toUpper' não.",
  "Confira o nome do método na documentação (MDN). O certo é .toUpperCase()",
  () => {
    const nome = "Eduardo";
    console.log(nome.toUpper()); // método que não existe
  }
);


// ---------------------------------------------------------------------
demonstrar(
  "ERRO 4 — TypeError (ler propriedade de undefined)",
  "Você tentou acessar algo dentro de um valor que não existe. Este é O erro\n                   mais comum da carreira inteira — no backend acontece quando o banco\n                   não achou o registro e devolveu undefined.",
  "Antes de acessar, verifique se o valor existe (você vai ver como no Módulo 01).",
  () => {
    const usuario = undefined; // simula: "o banco não encontrou esse usuário"
    console.log(usuario.nome);
  }
);


// ---------------------------------------------------------------------
console.log(`\n${linha}\n🔧 ERRO 5 — SyntaxError (esse não dá para demonstrar aqui)\n${linha}`);
console.log(`
Um SyntaxError acontece ANTES do programa rodar: o Node lê o arquivo,
percebe que ele está gramaticalmente inválido e nem começa a executar.
Por isso ele não pode ser capturado por try/catch — se houvesse um neste
arquivo, NADA aqui teria rodado.

Exemplo de código que causaria SyntaxError:

    console.log("Olá, mundo!;     ← faltou fechar as aspas

Mensagem do Node:

    SyntaxError: Invalid or unexpected token

🎯 DETALHE QUE CONFUNDE TODO INICIANTE:
   A linha apontada pelo erro pode ser a linha SEGUINTE ao problema real.
   O Node só percebe que algo está errado quando chega ao fim e não achou
   o fechamento. Se a linha indicada parece correta, OLHE A LINHA DE CIMA.
`);


// ---------------------------------------------------------------------
console.log(`${linha}\n📌 COMO LER QUALQUER ERRO, EM 3 PASSOS\n${linha}`);
console.log(`
   1. ONDE?      → o arquivo e a linha        (ex: app.js:12:5)
   2. QUAL TIPO? → ReferenceError, TypeError, SyntaxError...
   3. O QUE DIZ? → leia a mensagem literalmente, ela é mais direta
                   do que parece

   E o mais importante:

   ⚠️  O erro mostra ONDE O PROGRAMA PAROU.
       Nem sempre é ONDE ESTÁ O DEFEITO.

   Quando algo não funcionar, VERIFIQUE SUAS SUPOSIÇÕES em vez de tentar
   variações no escuro. Rode 'pwd' e 'ls'. Imprima a variável com
   console.log antes de usá-la. Investigar é mais rápido que adivinhar.
`);


// -----------------------------------------------------------------------
// EXPERIMENTE:
//
//   1. Crie um arquivo teste.js, escreva um erro de propósito e rode.
//      Leia o stack trace inteiro, não só a primeira linha.
//   2. No ERRO 1, corrija o código para 'console.log(nome)' e rode de novo.
//      Repare que a mensagem "(não deu erro desta vez)" aparece.
//   3. Provoque um SyntaxError de verdade: apague uma aspa deste arquivo
//      e rode. Veja que NENHUMA saída aparece — nem as anteriores ao erro.
//      Depois desfaça.
// -----------------------------------------------------------------------
