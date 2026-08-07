# Respostas — Módulo 01 (Dissertativas)

> 📦 **MODELO EM BRANCO — não escreva aqui.**
> Escreva no arquivo `../01-dissertativa.md` (um nível acima desta pasta).

**Aluno:** Eduardo Freyer
**Data de entrega:** <!-- preencha: __/__/2026 -->

> **Regra deste módulo:** nas questões que pedem previsão, escreva o que você **acha** que vai
> acontecer **antes de rodar**. Depois rode e compare.
>
> **Errar a previsão e explicar por que seu raciocínio estava errado vale mais nota do que acertar
> sem entender.** Eu quero ver seu modelo mental.

---

## Questão 1 — Valor vs. Referência

### a) Diferença entre primitivos e objetos (com analogia própria)

<!-- SUA RESPOSTA ABAIXO -->


### b) Previsão de saída

```js
const a = { valor: 1 };
const b = a;
const c = { ...a };

b.valor = 99;
c.valor = 50;

console.log(a.valor, b.valor, c.valor);
```

**MINHA PREVISÃO (antes de rodar):**
<!-- SUA RESPOSTA ABAIXO -->


**SAÍDA REAL (depois de rodar):**
<!-- SUA RESPOSTA ABAIXO -->


**POR QUE cada um tem esse valor:**
<!-- SUA RESPOSTA ABAIXO -->


### c) Exemplo de backend onde confundir valor/referência causaria bug real

<!-- SUA RESPOSTA ABAIXO -->


---

## Questão 2 — Corrigindo sua própria resposta

> No Módulo 00 você escreveu: *"Const é utilizado em variáveis imutáveis (não pode alterar o seu
> valor/conteúdo)"*

### a) O que `const` garante e o que NÃO garante

<!-- SUA RESPOSTA ABAIXO -->


### b) Código que PROVA que `const` não impede alterar o conteúdo (cole o código e a saída)

<!-- SUA RESPOSTA ABAIXO -->

```js

```

**Saída:**
```

```

### c) O que usar para impedir de verdade? A proteção é rasa ou profunda? (demonstre com código)

<!-- SUA RESPOSTA ABAIXO -->

```js

```

**Saída:**
```

```

**Conclusão (rasa ou profunda?):**
<!-- SUA RESPOSTA ABAIXO -->


---

## Questão 3 — Escopo, hoisting e TDZ

### a) Previsão de cada bloco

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

| Bloco | MINHA PREVISÃO | SAÍDA REAL |
|---|---|---|
| 1 | <!-- preencha --> | <!-- preencha --> |
| 2 | <!-- preencha --> | <!-- preencha --> |
| 3 | <!-- preencha --> | <!-- preencha --> |
| 4 | <!-- preencha --> | <!-- preencha --> |

**Onde eu errei e por quê (se errei):**
<!-- SUA RESPOSTA ABAIXO -->


### b) As duas mensagens de erro diferentes e o que isso prova sobre hoisting em `let`

<!-- SUA RESPOSTA ABAIXO -->


### c) "let e const sofrem hoisting?" — responda como numa entrevista

<!-- SUA RESPOSTA ABAIXO -->


---

## Questão 4 — `||` vs `??`

### a) Diferença entre os dois

<!-- SUA RESPOSTA ABAIXO -->


### b) Previsão de saída

```js
const config = { timeout: 0, nome: "", ativo: false, tentativas: null };

console.log(config.timeout    || 30);   // linha 1
console.log(config.timeout    ?? 30);   // linha 2
console.log(config.nome       || "padrão");  // linha 3
console.log(config.nome       ?? "padrão");  // linha 4
console.log(config.ativo      || true);      // linha 5
console.log(config.ativo      ?? true);      // linha 6
console.log(config.tentativas ?? 3);         // linha 7
```

| Linha | MINHA PREVISÃO | SAÍDA REAL |
|---|---|---|
| 1 | <!-- preencha --> | <!-- preencha --> |
| 2 | <!-- preencha --> | <!-- preencha --> |
| 3 | <!-- preencha --> | <!-- preencha --> |
| 4 | <!-- preencha --> | <!-- preencha --> |
| 5 | <!-- preencha --> | <!-- preencha --> |
| 6 | <!-- preencha --> | <!-- preencha --> |
| 7 | <!-- preencha --> | <!-- preencha --> |

### c) Qual linha seria um bug num sistema real? Descreva o prejuízo concreto.

<!-- SUA RESPOSTA ABAIXO -->


---

## Questão 5 — Depuração de bug silencioso

**Código com problema** (é o que está em `respostas/02-codigo/bug-carrinho.js`):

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

> 💡 **Rode `node bug-carrinho.js`** antes de responder. O arquivo já está pronto: a Parte 1 mostra
> os sintomas e a Parte 2 é onde você escreve as correções, com verificação automática.
>
> ⚠️ Nenhum dos 4 bugs lança exceção. Comece pela primeira linha da saída e pergunte
> *"por que isso não deu erro?"*.

### Bug 1

**a) Função e problema:**
<!-- SUA RESPOSTA ABAIXO -->

**b) Prejuízo concreto para o negócio:**
<!-- SUA RESPOSTA ABAIXO -->

**c) Correção:**
<!-- SUA RESPOSTA ABAIXO -->

---

### Bug 2

**a) Função e problema:**
<!-- SUA RESPOSTA ABAIXO -->

**b) Prejuízo concreto para o negócio:**
<!-- SUA RESPOSTA ABAIXO -->

**c) Correção:**
<!-- SUA RESPOSTA ABAIXO -->

---

### Bug 3

**a) Função e problema:**
<!-- SUA RESPOSTA ABAIXO -->

**b) Prejuízo concreto para o negócio:**
<!-- SUA RESPOSTA ABAIXO -->

**c) Correção:**
<!-- SUA RESPOSTA ABAIXO -->

---

### Bug 4

**a) Função e problema:**
<!-- SUA RESPOSTA ABAIXO -->

**b) Prejuízo concreto para o negócio:**
<!-- SUA RESPOSTA ABAIXO -->

**c) Correção:**
<!-- SUA RESPOSTA ABAIXO -->

---

### d) Qual seria o MAIS DIFÍCIL de descobrir em produção, e por quê?

<!-- SUA RESPOSTA ABAIXO -->


---

## 💬 Espaço livre (opcional, não vale nota)

Este módulo foi mais denso de propósito. Ficou pesado demais? Algum conceito que você releu e não
entrou? Alguma parte que já era óbvia e eu poderia ter pulado?

<!-- SUA RESPOSTA ABAIXO -->

