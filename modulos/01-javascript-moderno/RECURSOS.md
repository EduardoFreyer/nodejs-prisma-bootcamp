# 🔗 Recursos — Módulo 01

> **Todos os links foram testados em 06/08/2026.** Artigos verificados por leitura do conteúdo;
> vídeos verificados pela API oficial de oEmbed do YouTube — o título e o canal abaixo são os
> **reais**, retornados pelo próprio YouTube.
>
> Um vídeo candidato foi descartado nesta validação por retornar 404.

**Legenda:** 🎯 essencial · 📎 complementar · 🇧🇷 português · 🇺🇸 inglês

---

## 📄 Valor vs. Referência

### 🎯 🇧🇷 Diferenças entre "Valor" e "Referência" em JavaScript — BrazilJS
**https://www.braziljs.org/p/diferencas-entre-valor-e-referencia-em-javascript**
⏱️ ~10 min

O artigo mais direto em português sobre o tema central deste módulo. Cobre atribuição e passagem de
argumento em funções, mostrando por que alterar propriedade de objeto reflete "globalmente".

> **Leia pensando assim:** este é o artigo que explica por que sua resposta do Módulo 00 sobre
> `const` estava errada.

---

### 🎯 🇧🇷 Trabalhando com objetos — MDN
**https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Working_with_objects**
⏱️ ~20 min

Referência oficial em português. A seção de **comparação de objetos** é a que interessa aqui —
mostra explicitamente que `{name:"apple"} == {name:"apple"}` é `false`, e por quê.

---

## 📄 Escopo e Hoisting

### 🎯 🇧🇷 Hoisting — MDN Glossário
**https://developer.mozilla.org/pt-BR/docs/Glossary/Hoisting**
⏱️ ~8 min

Curto e preciso. O ponto mais valioso: o MDN **desmente** a explicação popular de que "as
declarações sobem para o topo". O texto diz literalmente que as declarações *"são colocadas na
memória durante a fase de compilação, mas permanecem exatamente onde você as digitou"*.

> 💼 Saber articular essa correção é o que diferencia sua resposta numa entrevista.

---

### 📎 🇧🇷 CURSO DE JAVASCRIPT #07 — Escopo, hoisting e outros assuntos
**Canal:** Matheus Battisti — Hora de Codar
**https://www.youtube.com/watch?v=Sx3Kh6UVCOI**

Explicação em vídeo de escopo de função vs. bloco e hoisting, com exemplos rodando.

---

### 📎 🇧🇷 Hoisting em JavaScript: Tudo Que Você Precisa Saber em 16min
**Canal:** Serliv | Daniel Tapias Morales
**https://www.youtube.com/watch?v=W56KBYSt-Vo**

Formato mais focado, 16 minutos só sobre hoisting. Bom se o conceito de TDZ não fechou na leitura.

---

## 📄 Métodos de array

### 🎯 🇧🇷 Map, reduce e filter em JavaScript — freeCodeCamp
**https://www.freecodecamp.org/portuguese/news/map-reduce-e-filter-em-javascript-funcoes-de-arrays-em-js-explicadas-e-com-exemplos-de-codigo/**
⏱️ ~15 min

Os três métodos com exemplos progressivos, em português. Bom para consolidar antes da atividade.

---

### 🎯 🇧🇷 Array.prototype.reduce() — MDN
**https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce**
⏱️ referência

O `reduce` é o mais difícil dos três, e esta página é a melhor referência dele em português. Traz
**tabelas mostrando o passo a passo da execução** — é isso que faz a ficha cair.

Vale especialmente as seções:
- *Agrupamento de objetos por propriedade* → é o padrão da função `agruparPorPlano` da atividade
- *Contagem de valores duplicados* → mesma ideia

---

## 🧭 Como usar

A [`AULA.md`](AULA.md) é autossuficiente para fazer a atividade. Estes materiais servem para
reforçar o que não fechou.

**Se estiver com pouco tempo, faça só isto:**
1. [Valor e Referência (BrazilJS)](https://www.braziljs.org/p/diferencas-entre-valor-e-referencia-em-javascript) — 10 min
2. [Hoisting (MDN)](https://developer.mozilla.org/pt-BR/docs/Glossary/Hoisting) — 8 min
3. Rode os 5 arquivos de [`exemplos/`](exemplos/) — vale mais que qualquer vídeo
4. Vá para a [`ATIVIDADE.md`](ATIVIDADE.md)

---

## 📌 Uma observação sobre a documentação

Você reparou que quase tudo aqui é MDN? Não é preguiça minha.

Documentação oficial é onde um desenvolvedor profissional busca resposta — não em blog, não em
vídeo, não em fórum. Blog envelhece e às vezes está errado; a MDN é mantida pela Mozilla e revisada
pela comunidade.

**Crie o hábito agora:** quando esquecer o que um método faz, o primeiro lugar a olhar é
`developer.mozilla.org`. Você vai fazer isso todos os dias pelo resto da carreira, e ninguém vai
achar isso um sinal de fraqueza — muito pelo contrário.
