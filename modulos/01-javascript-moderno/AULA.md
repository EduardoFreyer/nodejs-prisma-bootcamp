# 📖 Módulo 01 — JavaScript moderno: o que está por trás da sintaxe

> **Tempo estimado:** 6 a 9 horas (aula + atividade)
> **Pré-requisito:** Módulo 00

---

## ⚡ Aviso: este módulo é diferente do planejado

O plano original era ensinar sintaxe — funções, arrays, objetos. Sua entrega do Módulo 00 mostrou
que **você já escreve código com fluência**: cumpriu os 6 requisitos, fez o desafio opcional,
tirou 19/20 em depuração.

O que faltou foi **precisão conceitual**. Então reescrevi o módulo. Ele não vai te ensinar a
escrever um `map` — vai te ensinar o que acontece na memória quando você escreve um `map`, e por
que isso quebra sistemas em produção.

É mais denso que o Módulo 00. É de propósito.

---

## 1. Por que isso importa

Você errou uma pergunta no Módulo 00 dizendo que `const` cria valores imutáveis. Isso não é um
detalhe de prova — é a ponta de um assunto que causa uma classe inteira de bugs de produção:

```js
function aplicarDesconto(pedido) {
  pedido.total = pedido.total * 0.9;
  return pedido;
}

const pedidoOriginal = { total: 100 };
const comDesconto = aplicarDesconto(pedidoOriginal);

console.log(pedidoOriginal.total);  // 90 — o "original" foi destruído
```

Esse bug tem nome, é comum, e um desenvolvedor que não entende **referência vs. valor** não
consegue nem enxergá-lo, muito menos corrigi-lo. É por aí que vamos começar.

Ao final deste módulo você vai:
- Entender por que `const` não protege objetos (e o que protege)
- Saber ler o erro `Cannot read properties of undefined` e prevení-lo
- Transformar dados do banco em resposta de API usando métodos de array
- Explicar escopo e hoisting sem se contradizer

---

## 2. Valor vs. Referência — a raiz de tudo

### 2.1 Duas famílias de tipos

JavaScript tem duas categorias de valores, e elas se comportam de formas **completamente
diferentes**:

| Primitivos | Objetos |
|---|---|
| `string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint` | `object`, `array`, `function`, `Date`, ... |
| Copiados **por valor** | Copiados **por referência** |

### 2.2 Primitivos: cada um tem sua caixa

```js
let a = 10;
let b = a;   // b recebe uma CÓPIA do valor

b = 20;

console.log(a);  // 10 ← intacto
console.log(b);  // 20
```

Na memória:

```
   a ──► [ 10 ]        Duas caixas separadas.
   b ──► [ 20 ]        Mexer numa não afeta a outra.
```

Isso é intuitivo. Ninguém erra isso.

### 2.3 Objetos: dois nomes, uma caixa só

```js
const usuario1 = { nome: "Eduardo" };
const usuario2 = usuario1;   // NÃO copiou o objeto!

usuario2.nome = "João";

console.log(usuario1.nome);  // "João" ← mudou também!
console.log(usuario2.nome);  // "João"
```

Na memória:

```
   usuario1 ──┐
              ├──► [ { nome: "João" } ]     UMA caixa só.
   usuario2 ──┘                             Dois nomes apontando para ela.
```

`usuario2 = usuario1` **não copiou o objeto**. Copiou o *endereço* dele. As duas variáveis são
dois post-its com o mesmo endereço escrito. Você mexe na casa por qualquer um dos dois post-its —
é a mesma casa.

> 🎯 **Aqui está a resposta para o que você errou.** `const` protege o **post-it**, não a **casa**.
>
> ```js
> const usuario = { nome: "Eduardo" };
>
> usuario.nome = "João";        // ✅ mexeu DENTRO da casa — permitido
> usuario = { nome: "Maria" };  // ❌ tentou reescrever o post-it — TypeError
> ```

### 2.4 Comparação: por que dois objetos iguais não são iguais

```js
const a = { nome: "Eduardo" };
const b = { nome: "Eduardo" };

console.log(a === b);        // false  ← surpreende, mas é correto
console.log(a.nome === b.nome); // true

const c = a;
console.log(a === c);        // true  ← mesma referência
```

`===` em objetos **não compara conteúdo — compara endereço**. `a` e `b` têm conteúdo idêntico mas
moram em endereços diferentes, então são diferentes.

**Isso morde de verdade no backend:**

```js
const permissoes = [{ tipo: "admin" }, { tipo: "editor" }];

// ❌ nunca encontra — cada objeto literal é um endereço novo
const achou = permissoes.includes({ tipo: "admin" });   // false

// ✅ compare por conteúdo, campo a campo
const achouCerto = permissoes.some((p) => p.tipo === "admin");  // true
```

### 2.5 Como copiar de verdade

#### Cópia rasa (*shallow*) — resolve 90% dos casos

```js
const original = { nome: "Eduardo", idade: 26 };

const copia = { ...original };        // spread — cria objeto NOVO
copia.nome = "João";

console.log(original.nome);  // "Eduardo" ✅ intacto
```

Para arrays:

```js
const numeros = [1, 2, 3];
const copiaArray = [...numeros];      // array novo
```

#### A armadilha: "rasa" significa rasa mesmo

```js
const usuario = {
  nome: "Eduardo",
  endereco: { cidade: "São Paulo" },   // objeto DENTRO do objeto
};

const copia = { ...usuario };
copia.endereco.cidade = "Rio de Janeiro";

console.log(usuario.endereco.cidade);  // "Rio de Janeiro" ← vazou!
```

O spread copiou o **primeiro nível**. O campo `endereco` continua sendo um endereço compartilhado —
o post-it foi duplicado, mas ele aponta para a mesma casa aninhada.

#### Cópia profunda (*deep*)

```js
const copiaProfunda = structuredClone(usuario);
copiaProfunda.endereco.cidade = "Rio de Janeiro";

console.log(usuario.endereco.cidade);  // "São Paulo" ✅ intacto
```

`structuredClone()` é nativo do Node desde a versão 17 — não precisa instalar nada.

> ⚠️ **Você vai ver `JSON.parse(JSON.stringify(obj))` em muito tutorial antigo.** Funciona, mas
> destrói `Date` (vira string), perde `undefined`, `function` e `Map`/`Set`, e quebra com
> referências circulares. Use `structuredClone`.

### 2.6 O bug de mutação — o mais importante desta aula

```js
// ❌ ERRADO — muta o objeto que recebeu
function aplicarDesconto(pedido) {
  pedido.total = pedido.total * 0.9;
  return pedido;
}

// ✅ CERTO — devolve um objeto novo
function aplicarDesconto(pedido) {
  return { ...pedido, total: pedido.total * 0.9 };
}
```

**Por que a segunda é melhor**, mesmo dando mais trabalho:

Uma função que altera o que recebe tem **efeito colateral invisível**. Quem chama não faz ideia de
que o objeto dele foi modificado. Em uma API real:

```js
const pedido = await buscarPedido(id);

const comDesconto = aplicarDesconto(pedido);
const comFrete = calcularFrete(pedido);      // ⚠️ já recebe o pedido com desconto!

await salvar(pedido);   // salva o quê, exatamente?
```

O frete foi calculado sobre o valor errado, e ninguém percebe até o cliente reclamar. Esse é
exatamente o tipo de bug que não gera erro nenhum — como o `'${idade}'` que você pegou na Questão 5.

**A regra profissional:** funções não devem mutar seus parâmetros. Recebem dados, devolvem dados
novos. Isso se chama **função pura**, e é a base de código testável.

---

## 3. Escopo e hoisting

Você respondeu na Q3c que `var` tem escopo de função — correto. Agora vamos entender o que isso
significa de fato, para você conseguir *explicar*, não só citar.

### 3.1 Escopo de bloco vs. escopo de função

**Bloco** é qualquer coisa entre chaves: `if`, `for`, `while`, ou chaves soltas.

```js
function testar() {
  if (true) {
    var comVar = "escopo de função";
    let comLet = "escopo de bloco";
  }

  console.log(comVar);  // "escopo de função" — vazou do if
  console.log(comLet);  // ❌ ReferenceError: comLet is not defined
}
```

`var` só respeita a fronteira da **função**. `let`/`const` respeitam a fronteira do **bloco**.

### 3.2 Hoisting: o que realmente acontece

Hoisting (içamento) é frequentemente explicado como *"as declarações sobem para o topo"*. É uma
simplificação que atrapalha. O que acontece de verdade:

Antes de executar, o JavaScript **varre o código e registra na memória** todas as declarações. Só
depois começa a executar linha a linha. O código não se move — o **registro** acontece antes.

```js
console.log(x);  // undefined — não dá erro!
var x = 5;
```

O que o motor fez:
1. **Fase de registro:** viu `var x` e criou `x` na memória, com valor `undefined`
2. **Fase de execução:** `console.log(x)` → imprime `undefined`; depois `x = 5`

### 3.3 A Temporal Dead Zone (isso cai em entrevista)

Com `let` e `const` é diferente:

```js
console.log(y);  // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 5;
```

Repare que a mensagem é **diferente** de "is not defined". Ela diz *"não pode acessar antes da
inicialização"* — ou seja, o motor **sabe** que `y` existe. Ele registrou a variável, mas a deixou
numa zona bloqueada até a linha da declaração.

Essa zona tem nome: **Temporal Dead Zone (TDZ)**.

```
let y = 5;
│
├── início do bloco ──┐
│                     │  TDZ: y existe mas acessá-la lança erro
├── linha do let ─────┘
│
└── daqui pra frente: y acessível
```

> 💼 **Pergunta de entrevista:** *"let e const sofrem hoisting?"*
> A resposta que separa: **"Sim, são registradas no escopo — por isso o erro é 'Cannot access
> before initialization' e não 'is not defined'. A diferença para `var` é que elas ficam na
> Temporal Dead Zone até a linha da declaração, em vez de valerem `undefined`."**
>
> Quem responde "não sofrem hoisting" está errado, e é a resposta mais comum.

### 3.4 O bug clássico do `var` em loop

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Imprime: 3, 3, 3
```

**Por quê:** `var i` tem escopo de **função** — existe **uma única** variável `i` para o loop
inteiro. Quando os `setTimeout` finalmente rodam (100ms depois), o loop já acabou e `i` vale `3`.
As três funções olham para a mesma caixa.

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Imprime: 0, 1, 2 ✅
```

Com `let`, cada iteração cria uma **variável nova**, com seu próprio valor. As três funções olham
para caixas diferentes.

Esse é o exemplo que torna concreto o "escopo de função vs. bloco" que você citou — e é uma
pergunta frequente em entrevista.

### 3.5 Funções: declaração vs. expressão

```js
somar(2, 3);       // ✅ 5 — funciona antes da declaração
function somar(a, b) { return a + b; }

subtrair(5, 2);    // ❌ ReferenceError: Cannot access 'subtrair' before initialization
const subtrair = (a, b) => a - b;
```

**Declarações de função** (`function nome() {}`) são registradas **inteiras** — corpo e tudo — antes
da execução. Por isso funcionam antes da linha onde aparecem.

**Arrow functions** atribuídas a `const` seguem a regra do `const`: caem na TDZ.

Na prática, escreva as funções antes de usá-las. Depender de hoisting deixa o código confuso.

---

## 4. Destructuring — extraindo dados

Você vai usar isso em **toda** rota de API que escrever.

```js
const usuario = { id: 1, nome: "Eduardo", email: "e@mail.com", senha: "123" };

// Sem destructuring
const nome = usuario.nome;
const email = usuario.email;

// Com destructuring
const { nome, email } = usuario;
```

**No backend, o uso real:**

```js
// Extrair o corpo da requisição
const { nome, email, senha } = req.body;

// Extrair parâmetros da URL  /usuarios/:id
const { id } = req.params;

// Com valor padrão, se o campo não veio
const { pagina = 1, limite = 20 } = req.query;

// Renomeando (útil quando há conflito de nomes)
const { nome: nomeUsuario } = usuario;
```

**O padrão mais útil de todos** — remover um campo sensível:

```js
const usuarioDoBanco = { id: 1, nome: "Eduardo", email: "e@mail.com", senha: "hash123" };

const { senha, ...usuarioPublico } = usuarioDoBanco;

console.log(usuarioPublico);
// { id: 1, nome: "Eduardo", email: "e@mail.com" }  ← sem a senha
```

O `...resto` (*rest*) junta tudo que sobrou num objeto novo. **Nunca** devolva a senha numa resposta
de API — nem que seja o hash. Esse padrão é a forma idiomática de evitar isso.

**Em arrays, por posição:**

```js
const [primeiro, segundo] = ["a", "b", "c"];   // "a", "b"
const [, , terceiro] = ["a", "b", "c"];        // "c" (pula os dois primeiros)
```

---

## 5. Métodos de array — transformando dados

Este é o coração do trabalho diário de um backend: **pegar o que veio do banco e transformar no
que a API precisa devolver**.

Vamos usar estes dados o tempo todo:

```js
const usuarios = [
  { id: 1, nome: "Eduardo", plano: "Premium", ativo: true,  valorMensal: 55.9 },
  { id: 2, nome: "Maria",   plano: "Básico",  ativo: true,  valorMensal: 19.9 },
  { id: 3, nome: "João",    plano: "Premium", ativo: false, valorMensal: 55.9 },
];
```

### 5.1 `map` — transformar cada item

Devolve um array **do mesmo tamanho**, com cada item transformado.

```js
const nomes = usuarios.map((u) => u.nome);
// ["Eduardo", "Maria", "João"]

// O uso mais comum no backend: entidade do banco → resposta da API
const resposta = usuarios.map((u) => ({
  id: u.id,
  nome: u.nome,
  plano: u.plano,
  // valorMensal e ativo ficam de fora — o cliente não precisa saber
}));
```

> ⚠️ Repare nos **parênteses** em `(u) => ({ ... })`. Sem eles, o JavaScript entende as chaves como
> o corpo da função em vez de um objeto, e a função retorna `undefined`. Erro comuníssimo.

### 5.2 `filter` — selecionar itens

Devolve um array **menor ou igual**, com os itens que passaram no teste.

```js
const ativos = usuarios.filter((u) => u.ativo);
// [Eduardo, Maria]

const premiumAtivos = usuarios.filter((u) => u.ativo && u.plano === "Premium");
// [Eduardo]
```

### 5.3 `find` — achar **um** item (e o `undefined` que vem junto)

```js
const usuario = usuarios.find((u) => u.id === 2);
// { id: 2, nome: "Maria", ... }

const inexistente = usuarios.find((u) => u.id === 999);
// undefined  ⚠️
```

**`find` devolve `undefined` quando não acha.** É daqui que vem o erro mais comum da carreira:

```js
const usuario = usuarios.find((u) => u.id === 999);
console.log(usuario.nome);
// ❌ TypeError: Cannot read properties of undefined (reading 'nome')
```

É exatamente o **Erro 4** do exemplo `04-erros-comuns.js` do Módulo 00 — agora você sabe de onde
ele nasce na vida real. O jeito certo:

```js
const usuario = usuarios.find((u) => u.id === id);

if (!usuario) {
  return res.status(404).json({ erro: "Usuário não encontrado" });
}

console.log(usuario.nome);  // ✅ seguro daqui pra frente
```

> 💼 Essa verificação é o **404** da sua API. Sem ela, o servidor responde erro 500 ("erro interno")
> quando na verdade o problema é que o recurso não existe. Status code errado é apontado em code
> review e em entrevista.

### 5.4 `reduce` — condensar em um único valor

O mais temido, e o mais poderoso. Ele percorre o array carregando um **acumulador**.

```js
const receitaTotal = usuarios
  .filter((u) => u.ativo)
  .reduce((total, u) => total + u.valorMensal, 0);
//         ▲       ▲                            ▲
//    acumulador  item atual            valor inicial
// 75.8
```

Passo a passo:

| Iteração | `total` (entra) | `u.valorMensal` | `total` (sai) |
|---|---|---|---|
| início | — | — | `0` |
| Eduardo | `0` | `55.9` | `55.9` |
| Maria | `55.9` | `19.9` | `75.8` |

> ⚠️ **Sempre passe o valor inicial** (o `0` no final). Sem ele, `reduce` usa o primeiro item do
> array como acumulador — e **estoura com `TypeError` se o array estiver vazio**. Array vazio é o
> caso normal de uma busca no banco que não achou nada.

**`reduce` também agrupa** — padrão que você vai usar muito em relatório:

```js
const porPlano = usuarios.reduce((acc, u) => {
  acc[u.plano] = (acc[u.plano] || 0) + 1;
  return acc;
}, {});
// { Premium: 2, "Básico": 1 }
```

### 5.5 `some` e `every` — perguntas de sim/não

```js
usuarios.some((u) => u.plano === "Premium");    // true  — existe ao menos um?
usuarios.every((u) => u.ativo);                 // false — todos são?
```

Use no lugar de `filter(...).length > 0`: além de mais legível, `some` **para assim que acha** o
primeiro, sem percorrer o resto.

### 5.6 Encadeamento — o padrão profissional

```js
const relatorio = usuarios
  .filter((u) => u.ativo)                    // 1. só os ativos
  .map((u) => ({ nome: u.nome, plano: u.plano }))  // 2. só os campos públicos
  .sort((a, b) => a.nome.localeCompare(b.nome));   // 3. ordenado por nome
```

Lê-se de cima para baixo como uma receita. É assim que código de produção se parece.

> ⚠️ **`sort` muta o array original!** É a exceção traiçoeira da família:
> ```js
> const nums = [3, 1, 2];
> nums.sort();
> console.log(nums);  // [1, 2, 3] ← o original mudou
>
> const ordenado = [...nums].sort();  // ✅ copie antes
> ```
> `map`, `filter` e `reduce` devolvem arrays novos. `sort`, `reverse`, `push`, `splice` mutam.
> Saber quais mutam e quais não é conhecimento de trabalho.

---

## 6. `?.` e `??` — lidando com dados que podem não existir

### 6.1 Optional chaining `?.`

```js
const usuario = { nome: "Eduardo" };   // sem o campo endereco

console.log(usuario.endereco.cidade);
// ❌ TypeError: Cannot read properties of undefined (reading 'cidade')

console.log(usuario.endereco?.cidade);
// undefined ✅ — não quebra
```

`?.` significa: *"se o que está à esquerda for `null` ou `undefined`, pare e devolva `undefined`;
senão continue"*.

No backend isso é ouro, porque dados de banco e de requisição frequentemente vêm incompletos:

```js
const cidade = pedido?.cliente?.endereco?.cidade;
```

Sem `?.`, seriam quatro `if` aninhados.

> ⚠️ **Não use `?.` em tudo.** Se um campo *deveria* existir e não existe, você **quer** o erro —
> ele revela um bug. Use `?.` só onde a ausência é um caso legítimo.

### 6.2 Nullish coalescing `??` (e por que não `||`)

```js
const nome = usuario.nome ?? "Anônimo";   // usa "Anônimo" só se nome for null/undefined
```

A diferença para `||` é sutil e **causa bug real**:

```js
const quantidade = 0;

console.log(quantidade || 10);   // 10  ❌ ERRADO — 0 é um valor válido!
console.log(quantidade ?? 10);   // 0   ✅ correto
```

`||` cai no padrão para **qualquer valor falsy**: `0`, `""`, `false`, `NaN`, `null`, `undefined`.
`??` cai **apenas** para `null` e `undefined`.

**O bug clássico em API:**

```js
// ❌ se o usuário mandar desconto: 0, vira 10
const desconto = req.body.desconto || 10;

// ✅ 0 é respeitado; só ausência vira 10
const desconto = req.body.desconto ?? 10;
```

Regra prática: para **valores** (número, string) use `??`. Para **booleanos** onde qualquer falsy
deve mesmo cair no padrão, `||` serve.

---

## 7. 🔧 Quando quebra

### Bug 1: `Cannot read properties of undefined`

```
TypeError: Cannot read properties of undefined (reading 'nome')
    at buscarUsuario (/app/services/usuario.js:12:20)
```

**Como diagnosticar** — a mensagem te entrega o caminho:
- `(reading 'nome')` → você tentou ler `.nome`
- `of undefined` → **de algo que é `undefined`**

Então: *o que está à esquerda do `.nome`?* Vá na linha 12 e imprima isso.

**Causas típicas no backend:**
1. `find()` não achou → devolveu `undefined`
2. O banco não retornou o registro
3. Campo aninhado que não veio no JSON

**Correção:** verifique antes de acessar (e devolva 404), ou use `?.` se a ausência for legítima.

---

### Bug 2: a mutação silenciosa

```js
function ordenarPorNome(usuarios) {
  return usuarios.sort((a, b) => a.nome.localeCompare(b.nome));
}

const lista = [{ nome: "Zeca" }, { nome: "Ana" }];
const ordenada = ordenarPorNome(lista);

console.log(lista[0].nome);  // "Ana" ← a lista original foi reordenada!
```

**Não gera erro.** Só produz comportamento errado em outro lugar do sistema, muito depois.

**Como caçar:** se um valor "muda sozinho", procure por métodos mutantes (`sort`, `reverse`,
`push`, `splice`) e por funções que alteram parâmetros.

**Correção:** `return [...usuarios].sort(...)`.

---

### Bug 3: `reduce of empty array with no initial value`

```js
const total = [].reduce((a, b) => a + b);
```

```
TypeError: Reduce of empty array with no initial value
```

**Causa:** sem valor inicial, `reduce` usa o primeiro elemento — e não há primeiro elemento.

**Por que isso chega em produção:** funciona em todos os testes, porque nos testes o array sempre
tem dados. Aí um usuário novo, sem nenhum pedido, acessa o relatório e o servidor responde 500.

**Correção:** `[].reduce((a, b) => a + b, 0)` → `0`.

---

### Bug 4: o `map` que devolve `undefined`

```js
const nomes = usuarios.map((u) => { u.nome });
console.log(nomes);  // [undefined, undefined, undefined]
```

**Causa:** `{` depois da seta foi lido como **corpo de função**, não como objeto. E o corpo não tem
`return`.

**Correções:**
```js
usuarios.map((u) => u.nome);            // sem chaves
usuarios.map((u) => { return u.nome; }); // com chaves e return
usuarios.map((u) => ({ nome: u.nome })); // objeto entre parênteses
```

---

## 8. ⚠️ O tutorial que você viu faz diferente

**1. `var` e `function()` em todo lugar.** Conteúdo pré-2016 usa `var` e `function(u) { return ... }`
no lugar de arrow. Funciona, mas não é o padrão atual.

**2. `JSON.parse(JSON.stringify())` para clonar.** Era a única opção antes do `structuredClone`.
Hoje é gambiarra com perda de dados.

**3. `for` clássico para percorrer array.** Ainda existe e tem lugar (performance extrema, ou quando
você precisa de `break`), mas o padrão de código de negócio é `map`/`filter`/`reduce`.

**4. `arguments` e `this` em arrow function.** Arrow **não tem** `this` próprio nem `arguments` —
tutorial antigo que usa `function()` esperando `this` não se traduz direto para arrow.

---

## 9. 💼 Isso cai em entrevista

**P: "Qual a diferença entre passagem por valor e por referência em JavaScript?"**

> "Primitivos — string, number, boolean, null, undefined, symbol, bigint — são copiados por valor:
> atribuir a outra variável cria uma cópia independente. Objetos e arrays são manipulados por
> referência: a variável guarda o endereço na memória, então duas variáveis podem apontar para o
> mesmo objeto e alterar por uma reflete na outra.
>
> É por isso que `const` num objeto não impede alterar suas propriedades — ela protege o vínculo da
> variável, não o conteúdo. Para copiar de fato uso spread para o primeiro nível ou
> `structuredClone` quando há objetos aninhados."

---

**P: "O que é hoisting? `let` sofre hoisting?"**

> "Hoisting é o registro das declarações em memória antes da execução do código. `var` é registrada
> e inicializada com `undefined`, por isso acessá-la antes da linha não dá erro. `let` e `const`
> **também são registradas** — então tecnicamente sofrem hoisting — mas ficam na Temporal Dead Zone
> até a linha da declaração. Por isso o erro é 'Cannot access before initialization', diferente de
> 'is not defined'. Funções declaradas com `function` são registradas por inteiro e podem ser
> chamadas antes."

---

**P: "Qual a diferença entre `||` e `??`?"**

> "`||` usa o valor da direita quando o da esquerda é falsy — inclui `0`, string vazia e `false`.
> `??` só quando é `null` ou `undefined`. Isso importa em API: se eu escrevo
> `req.body.desconto || 10` e o cliente manda desconto zero, viro o zero em dez. Com `??` o zero é
> respeitado."

---

**P: "`map` e `forEach` — qual usar?"**

> "`map` devolve um array novo com o resultado da transformação; `forEach` devolve `undefined` e
> serve só para efeito colateral. Se eu quero transformar dados, uso `map`. Usar `forEach`
> empurrando itens num array externo funciona, mas é mais verboso e muta estado sem necessidade."

---

## 10. 📌 Resumo

| Conceito | Em uma frase |
|---|---|
| **Primitivo** | Copiado por valor — caixas independentes |
| **Objeto/array** | Manipulado por referência — post-its com o mesmo endereço |
| **`const` em objeto** | Protege o vínculo, não o conteúdo |
| **`===` em objeto** | Compara endereço, não conteúdo |
| **`{ ...obj }`** | Cópia rasa — só o primeiro nível |
| **`structuredClone(obj)`** | Cópia profunda, nativa do Node |
| **Mutar parâmetro** | Efeito colateral invisível — evite; devolva objeto novo |
| **Escopo de bloco** | `let`/`const` morrem no `}` mais próximo |
| **Escopo de função** | `var` vaza de `if` e `for` |
| **Hoisting** | Declarações registradas antes de executar |
| **TDZ** | `let`/`const` existem mas são inacessíveis até a declaração |
| **`map`** | Transforma — mesmo tamanho |
| **`filter`** | Seleciona — tamanho menor ou igual |
| **`find`** | Um item — **`undefined` se não achar** |
| **`reduce`** | Condensa em um valor — **sempre passe o inicial** |
| **`sort`** | ⚠️ **muta** o array original |
| **`?.`** | Para em `null`/`undefined` sem quebrar |
| **`??`** | Padrão só para `null`/`undefined` (`0` e `""` passam) |
| **`const { senha, ...resto }`** | Remove campo sensível da resposta |

---

## ✅ Próximo passo

1. Rode os 5 arquivos de [`exemplos/`](exemplos/) — na ordem
2. Consulte [`RECURSOS.md`](RECURSOS.md) se algum conceito não fechar
3. Faça a [`ATIVIDADE.md`](ATIVIDADE.md)
4. Me avise: **"terminei o módulo 01"**

> 🎯 **Uma cobrança específica para você:** no Módulo 00 você perdeu pontos por escrever código sem
> rodar. Este módulo tem armadilhas que **não geram erro** — só produzem o resultado errado. Rode
> tudo. E rode no seu terminal, com `node arquivo.js`, não em executor online.
