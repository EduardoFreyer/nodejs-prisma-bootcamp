# 🚀 Bootcamp: Backend com Node.js + Prisma

> Trilha completa e prática, do zero absoluto até estar pronto para uma vaga de
> **Desenvolvedor Backend Node.js**.

Este repositório é um curso interativo em formato **professor ↔ aluno**. Cada módulo tem uma aula,
exercícios para entregar e uma correção detalhada. Não é uma coleção de tutoriais para assistir —
é para fazer.

---

## 📊 Progresso

| # | Módulo | Status |
|---|--------|--------|
| 00 | [Ambiente e primeiros passos](modulos/00-ambiente-e-primeiros-passos/) | ✅ Concluído |
| 01 | [JavaScript moderno](modulos/01-javascript-moderno/) | 🟡 Em andamento |
| 02 | Assincronismo e event loop | ⬜ |
| 03 | O runtime Node.js | ⬜ |
| 04 | HTTP na unha (sem framework) | ⬜ |
| 05 | API REST com Express 5 | ⬜ |
| 06 | TypeScript no backend | ⬜ |
| 07 | Arquitetura em camadas e validação | ⬜ |
| 08 | SQL e modelagem relacional | ⬜ |
| 09 | Prisma 7 na prática | ⬜ |
| 10 | Relacionamentos e queries | ⬜ |
| 11 | Prisma avançado e performance | ⬜ |
| 12 | Autenticação e autorização | ⬜ |
| 13 | Testes automatizados | ⬜ |
| 14 | Docker e PostgreSQL | ⬜ |
| 15 | Observabilidade, segurança e CI | ⬜ |
| 16 | NestJS | ⬜ |
| 17 | NestJS + Prisma | ⬜ |
| 18 | Projeto final e preparação para vaga | ⬜ |

---

## 🎯 As 5 fases

### Fase 0 — Fundamentos de JavaScript (Módulos 00–02)
Backend é JavaScript rodando fora do navegador. Sem dominar a linguagem, framework nenhum salva.
Aqui você constrói a base: sintaxe, estruturas de dados e — o mais importante em Node —
**assincronismo**.

### Fase 1 — Node.js de verdade (Módulos 03–04)
O que é o runtime, como o Node organiza código em módulos e como o protocolo HTTP funciona.
No Módulo 04 você escreve uma API **sem framework nenhum**, para entender exatamente o que o
Express faz por baixo dos panos. É o módulo que mais separa quem entende de quem decora.

### Fase 2 — API profissional com Express (Módulos 05–07)
Express 5, TypeScript e arquitetura em camadas. Sai do "tudo num arquivo só" para um código que
passa em code review.

### Fase 3 — Dados e Prisma (Módulos 08–11)
Primeiro **SQL puro** — porque um ORM que você não sabe o que gera é uma caixa-preta perigosa.
Depois Prisma 7: schema, migrations, relacionamentos, transações e o problema do N+1.

### Fase 4 — Pronto para produção (Módulos 12–15)
O que diferencia um projeto de estudo de um sistema real: autenticação, testes automatizados,
Docker, PostgreSQL, logs, segurança e integração contínua.

### Fase 5 — NestJS e carreira (Módulos 16–18)
NestJS aparece em boa parte das vagas de pleno/sênior no Brasil. Você vai reescrever a API já
construída usando NestJS — a melhor forma de entender o que o framework agrega. E fecha com
preparação para entrevista.

---

## 📁 Como cada módulo é organizado

```
modulos/00-ambiente-e-primeiros-passos/
├── AULA.md          📖 O conteúdo. Leia primeiro, sem pressa.
├── ATIVIDADE.md     📝 O que você precisa entregar.
├── RECURSOS.md      🔗 Artigos e vídeos (todos os links testados).
├── exemplos/        💻 Código que você RODA para ver acontecer.
└── respostas/       ✍️  Onde VOCÊ escreve.
    ├── LEIA-ME.md   📄 Como funciona a privacidade das respostas.
    └── _modelo/     📦 Os templates em branco (é o que fica no GitHub).
```

> 🔒 **Sobre as suas respostas:** os arquivos onde você escreve ficam **só na sua máquina**.
> O repositório publica a estrutura e os modelos em branco de `_modelo/`, para quem clonar
> conseguir fazer o curso — mas o que você escreveu não vai junto.
> Detalhes em [`respostas/LEIA-ME.md`](modulos/00-ambiente-e-primeiros-passos/respostas/LEIA-ME.md).

Toda aula segue a mesma estrutura:

1. **Por que isso importa** — onde o conceito aparece numa empresa de verdade
2. **O conceito** — explicação do concreto para o abstrato
3. **Na prática** — código comentado, executável
4. **🔧 Quando quebra** — bugs reais, a mensagem de erro literal e como corrigir
5. **⚠️ O tutorial que você viu faz diferente** — armadilhas de versão
6. **💼 Isso cai em entrevista** — a pergunta e uma boa resposta
7. **📌 Resumo** — cartão de revisão

---

## 🔄 Como funciona o ciclo

```
1. 📖 Você lê a AULA.md e roda os exemplos
2. 📝 Você faz o que está em ATIVIDADE.md, escrevendo nos arquivos de respostas/
3. 💬 Você avisa: "terminei o módulo 00"
4. ✅ Eu corrijo, aponto o que errou, POR QUE errou e como seria o certo
5. 🌿 Eu subo o módulo numa branch nova (modulo-00-ambiente)
6. ➡️  Próximo módulo — ou um módulo de reforço, se algum assunto não fixou
```

**Suas respostas vão sempre em arquivo** — tanto as dissertativas quanto as de código. Nunca
responda pelo chat; escreva no arquivo e me avise.

---

## 🌿 Branches

Cada módulo concluído vira uma branch — é o histórico da sua evolução:

```
main                      ← tudo acumulado
├── modulo-00-ambiente
├── modulo-01-js-moderno
└── ...
```

> As correções, as notas **e as suas respostas** não ficam neste repositório. Tudo isso é salvo
> apenas na sua máquina. Aqui fica só o conteúdo do curso e os modelos em branco.

---

## 🛠️ Ambiente

Verificado nesta máquina em 06/08/2026:

| Ferramenta | Versão |
|---|---|
| Node.js | v22.17.0 (LTS) |
| npm | 10.9.2 |
| Git | 2.48.1 |
| Docker | 29.5.3 (usado só a partir do Módulo 14) |

Versões que o curso usa (as **atuais**, não as dos tutoriais antigos):

| Pacote | Versão |
|---|---|
| prisma / @prisma/client | 7.9.1 |
| express | 5.2.1 |
| typescript | 7.0.2 |
| zod | 4.4.3 |
| vitest | 4.1.10 |

> ⚠️ **Aviso importante que vai te poupar horas:** Prisma 7, Express 5 e TypeScript 7 são versões
> *major* à frente de quase todo tutorial em vídeo disponível hoje. Se você seguir um vídeo de 2024
> ao pé da letra, o código **vai quebrar**. Sempre que houver diferença, a aula traz um box
> explicando como era antes e como é agora. Aprender a identificar isso é parte do trabalho.

---

## 🎓 O objetivo final

Ao terminar, você deve conseguir:

- [ ] Explicar o event loop e por que Node é single-threaded (e o que isso significa na prática)
- [ ] Construir uma API REST completa com autenticação, validação e tratamento de erros
- [ ] Modelar um banco relacional e escrever SQL sem depender de ORM
- [ ] Usar Prisma com confiança — inclusive resolver problemas de performance como o N+1
- [ ] Escrever testes automatizados que dão segurança para refatorar
- [ ] Subir a aplicação com Docker e PostgreSQL
- [ ] Ler um stack trace e depurar sem chutar
- [ ] Defender suas decisões técnicas numa entrevista

---

**Comece por aqui → [Módulo 00: Ambiente e primeiros passos](modulos/00-ambiente-e-primeiros-passos/AULA.md)**
