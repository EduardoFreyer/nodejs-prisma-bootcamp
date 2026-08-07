# 📝 Atividade — Módulo 01

> **Antes de começar:** leia a [`AULA.md`](AULA.md) e rode **os 5 arquivos** de
> [`exemplos/`](exemplos/), na ordem. Esta atividade é significativamente mais exigente que a do
> Módulo 00.

---

## Como entregar

| Arquivo | O que é |
|---|---|
| `respostas/01-dissertativa.md` | 5 questões — a maioria pede **previsão de saída** e **explicação** |
| `respostas/02-codigo/relatorio.js` | Exercício de código: transformar dados do banco em resposta de API |
| `respostas/02-codigo/bug-carrinho.js` | Depuração da Questão 5: **conserte** o código com 4 bugs |

> 🔒 Os dois ficam **só na sua máquina**. Não escreva em `_modelo/`.

Quando terminar: **"terminei o módulo 01"**

---

## ⚠️ Regras específicas deste módulo

**1. Nas questões que pedem "o que isso imprime", escreva sua previsão ANTES de rodar.**
Depois rode e compare. Se errou, escreva o que você achou que ia acontecer e por que estava errado.
**Errar a previsão e explicar o erro vale mais nota do que acertar sem entender.** Eu quero ver seu
modelo mental, não o output do terminal.

**2. Rode todo código que você escrever.** No Módulo 00 você perdeu ponto por entregar
`const valorObtido;` sem testar. Este módulo tem armadilhas que **não geram erro** — só produzem o
resultado errado.

**3. Rode no seu terminal**, com `node arquivo.js`. Não em executor online.

---

## Parte 1 — Questões dissertativas

📄 **Responda em:** `respostas/01-dissertativa.md`

### Questão 1 — Valor vs. Referência

**a)** Explique a diferença entre primitivos e objetos quanto à forma como são armazenados e
copiados. Use uma analogia própria (não repita a das caixas e post-its da aula).

**b)** Preveja a saída **antes de rodar**:

```js
const a = { valor: 1 };
const b = a;
const c = { ...a };

b.valor = 99;
c.valor = 50;

console.log(a.valor, b.valor, c.valor);
```

Escreva sua previsão, depois rode e explique **por que** cada um tem o valor que tem.

**c)** Dê um exemplo **de backend** onde confundir valor com referência causaria um bug real.
Não vale repetir o exemplo do desconto da aula.

---

### Questão 2 — Corrigindo sua própria resposta

No Módulo 00 você escreveu:

> *"Const é utilizado em variáveis imutáveis (não pode alterar o seu valor/conteúdo)"*

**a)** Explique agora, corretamente, o que `const` garante e o que **não** garante.

**b)** Escreva um trecho de código que **prove** que `const` não impede a alteração do conteúdo de
um objeto. Rode e cole a saída.

**c)** Se eu quisesse impedir de verdade que um objeto fosse alterado, o que eu usaria? Essa
proteção é rasa ou profunda? Investigue e demonstre com código.

> 💡 A letra (c) exige pesquisa — a aula menciona a ferramenta de passagem, mas não explica o
> comportamento dela em objetos aninhados. Descobrir isso sozinho é o exercício.

---

### Questão 3 — Escopo, hoisting e TDZ

**a)** Preveja a saída de cada bloco **antes de rodar**. Se algum der erro, escreva **qual erro**
(nome e mensagem):

```js
// BLOCO 1
console.log(x);
var x = 5;

// BLOCO 2
console.log(y);
let y = 5;

// BLOCO 3
console.log(somar(1, 2));
function somar(a, b) { return a + b; }

// BLOCO 4
console.log(dobrar(2));
const dobrar = (n) => n * 2;
```

**b)** As mensagens de erro do BLOCO 2 e de uma variável que nunca foi declarada são **diferentes**.
Qual é cada uma, e o que essa diferença prova sobre hoisting em `let`?

**c)** Um entrevistador pergunta: *"`let` e `const` sofrem hoisting?"*. Responda como responderia
numa entrevista.

---

### Questão 4 — `||` vs `??`

**a)** Explique a diferença entre os dois operadores.

**b)** Preveja a saída **antes de rodar**:

```js
const config = { timeout: 0, nome: "", ativo: false, tentativas: null };

console.log(config.timeout    || 30);
console.log(config.timeout    ?? 30);
console.log(config.nome       || "padrão");
console.log(config.nome       ?? "padrão");
console.log(config.ativo      || true);
console.log(config.ativo      ?? true);
console.log(config.tentativas ?? 3);
```

**c)** Das 7 linhas acima, quais representariam um **bug** num sistema real? Escolha uma e descreva
o prejuízo concreto que ela causaria.

---

### Questão 5 — Depuração de bug silencioso

📂 **O código está pronto em:** `respostas/02-codigo/bug-carrinho.js`

Não precisa copiar nada. Rode direto:

```bash
cd modulos/01-javascript-moderno/respostas/02-codigo
node bug-carrinho.js
```

O arquivo tem duas partes: a **Parte 1** mostra os sintomas (não altere, é a evidência) e a
**Parte 2** é onde você escreve as versões corrigidas, com verificação automática — igual ao
`relatorio.js`.

**Esta questão tem duas entregas:** consertar o código *e* explicar os bugs por escrito.

O código é este — uma API de e-commerce que **roda sem lançar exceção** e devolve status 200, mas
tem **4 bugs**:

```js
const carrinho = [
  { produto: "Mouse",    preco: 80,   quantidade: 2 },
  { produto: "Notebook", preco: 3500, quantidade: 1 },
  { produto: "Teclado",  preco: 250,  quantidade: 1 },
];

function calcularTotal(itens) {
  return itens.reduce((soma, item) => soma + item.preco * item.quantidade);
}

function aplicarCupom(itens, percentual) {
  const desconto = percentual || 5;
  itens.forEach((item) => {
    item.preco = item.preco * (1 - desconto / 100);
  });
  return itens;
}

function listarMaisCaros(itens) {
  return itens.sort((a, b) => b.preco - a.preco).slice(0, 2);
}

console.log("Total:", calcularTotal(carrinho));

// O cliente NÃO tem cupom — o sistema passa 0
aplicarCupom(carrinho, 0);
console.log("Preços após o cupom:", carrinho.map((i) => i.preco));

console.log("Mais caros:", listarMaisCaros(carrinho).map((i) => i.produto));
console.log("Ordem do carrinho:", carrinho.map((i) => i.produto));
```

Para **cada um dos 4 bugs**, responda:

- **a)** Em qual função está e qual é o problema?
- **b)** Qual o **prejuízo concreto** para o negócio? (não vale "dá erro" — nenhum deles lança
  exceção)
- **c)** Como corrigir?

E responda também:

- **d)** Qual dos 4 seria o **mais difícil de descobrir** em produção, e por quê?

> 🎯 **Dica:** cole o código num arquivo e rode. A primeira linha da saída já é bizarra — comece
> por ela e pergunte *"por que isso não deu erro?"*.
>
> Depois teste os extremos: carrinho vazio, e chamar `listarMaisCaros` duas vezes seguidas.
>
> 💡 Dois dos bugs só aparecem quando você compara o **estado do `carrinho` antes e depois** de
> chamar as funções.

---

## Parte 2 — Exercício de código

💻 **Escreva em:** `respostas/02-codigo/relatorio.js`

### Contexto

Você continua na startup de streaming. Agora precisa construir o **módulo de relatórios**: pegar o
que vem do banco de dados e transformar no que a API vai devolver.

O arquivo já vem com os dados e os esqueletos das funções.

### Os dados (já estão no arquivo)

```js
const usuariosDoBanco = [
  { id: 1, nome: "Eduardo", email: "edu@mail.com",   senha: "hash_a", plano: "Premium", ativo: true,  valorMensal: 55.9, perfil: { cidade: "São Paulo" } },
  { id: 2, nome: "Maria",   email: "maria@mail.com", senha: "hash_b", plano: "Básico",  ativo: true,  valorMensal: 19.9, perfil: { cidade: "Rio de Janeiro" } },
  { id: 3, nome: "João",    email: "joao@mail.com",  senha: "hash_c", plano: "Premium", ativo: false, valorMensal: 55.9, perfil: null },
  { id: 4, nome: "Ana",     email: "ana@mail.com",   senha: "hash_d", plano: "Básico",  ativo: true,  valorMensal: 19.9 },
];
```

> Repare: o João tem `perfil: null` e a Ana **não tem** o campo `perfil`. Isso é de propósito — é
> exatamente o que acontece com dados reais.

### O que implementar

| # | Função | O que deve fazer |
|---|---|---|
| 1 | `listarPublico(usuarios)` | Devolve todos **sem o campo `senha`**, com um campo `cidade` extraído de `perfil` (ou `"não informada"` se não houver) |
| 2 | `filtrarAtivos(usuarios)` | Só os ativos |
| 3 | `calcularReceitaMensal(usuarios)` | Soma o `valorMensal` **apenas dos ativos**. Deve devolver `0` para lista vazia |
| 4 | `buscarPorId(usuarios, id)` | Devolve o usuário (sem senha) ou `null` se não existir |
| 5 | `agruparPorPlano(usuarios)` | `{ Premium: 2, Básico: 2 }` |
| 6 | `ordenarPorNome(usuarios)` | Ordenado alfabeticamente, **sem alterar o array original** |
| 7 | `corrigirBug(usuarios, percentual)` | Uma versão com bug já está escrita — **conserte** |

### Regras obrigatórias

- ✅ **Nenhuma função pode alterar o array ou os objetos recebidos** (vou testar isso)
- ✅ Use `map`, `filter`, `reduce`, `find` — não use `for` clássico
- ✅ Use `?.` e `??` onde fizer sentido
- ✅ `const` por padrão (você perdeu ponto nisso no Módulo 00)
- ✅ O arquivo deve rodar sem erros: `node relatorio.js`

### Saídas esperadas

O arquivo já traz os `console.log` de verificação no final. Confira se bate:

```
1. listarPublico -> 4 usuários, nenhum com campo 'senha'
   Ana mora em: não informada
   João mora em: não informada

2. filtrarAtivos -> Eduardo, Maria, Ana

3. calcularReceitaMensal -> 95.70
   com lista vazia -> 0

4. buscarPorId(2) -> Maria (sem senha)
   buscarPorId(999) -> null

5. agruparPorPlano -> { Premium: 2, 'Básico': 2 }

6. ordenarPorNome -> Ana, Eduardo, João, Maria
   array original preservado? true

7. corrigirBug -> original preservado? true
```

---

## 🌟 Desafio opcional

Implemente `estatisticasPorPlano(usuarios)` que devolva, para cada plano:

```js
{
  Premium: { total: 2, ativos: 1, receita: 55.90 },
  "Básico": { total: 2, ativos: 2, receita: 39.80 }
}
```

Faça em **um único `reduce`**. É difícil — e é exatamente o tipo de coisa que aparece em teste
técnico de vaga.

---

## ✅ Checklist antes de entregar

- [ ] Rodei os 5 exemplos da pasta `exemplos/`
- [ ] Escrevi minhas previsões **antes** de rodar (Q1b, Q3a, Q4b)
- [ ] Quando errei uma previsão, expliquei por que meu raciocínio estava errado
- [ ] `node bug-carrinho.js` — todas as verificações da Parte 2 estão ✅
- [ ] `node relatorio.js` roda sem erros
- [ ] As saídas batem com as esperadas
- [ ] Nenhuma função altera o array original — testei isso
- [ ] Não usei `for` clássico
- [ ] `const` em tudo que não muda

---

## 📊 Como vou corrigir

| Critério | Peso |
|---|---|
| Correção técnica | 35% |
| **Modelo mental** (suas previsões e explicações do "porquê") | 25% |
| Boas práticas (imutabilidade, `const`, idiomas modernos) | 20% |
| Depuração (Questão 5) | 20% |

> 📈 Repare que **"Clareza" virou "Modelo mental"** e ganhou peso. No Módulo 00 seu problema não
> foi escrever código — foi explicar o que o código faz. É nisso que vou olhar com mais atenção.
