# ✍️ Onde escrever as suas respostas

## Regra: o que você escrever **não vai** para o GitHub

Esta pasta funciona em duas camadas:

```
respostas/
├── LEIA-ME.md          📄 este arquivo                    → VAI para o GitHub
├── _modelo/            📦 os templates em branco          → VAI para o GitHub
│   ├── 01-dissertativa.md
│   └── 02-codigo/perfil.js
│
├── 01-dissertativa.md  ✍️  ONDE VOCÊ ESCREVE              → FICA SÓ NA SUA MÁQUINA
└── 02-codigo/perfil.js ✍️  ONDE VOCÊ ESCREVE              → FICA SÓ NA SUA MÁQUINA
```

**Escreva nos arquivos de fora** (`01-dissertativa.md` e `02-codigo/perfil.js`).
Não mexa em `_modelo/` — ele é a cópia limpa, guardada para o caso de você querer recomeçar.

---

## Por que assim?

O repositório é **público** e serve de portfólio. Você quis que ele mostrasse a **estrutura do
curso** — as aulas, as atividades, o lugar onde as respostas vão — sem expor o que você escreveu
enquanto aprendia.

Então quem clonar este repositório recebe a pasta `respostas/` com os modelos em branco, prontos
para usar. O que **você** escreveu fica só aqui, no seu computador.

---

## Como isso é garantido (duas camadas)

**1. `.gitignore`** — a raiz do projeto tem regras que ignoram tudo dentro de `respostas/`, exceto
este `LEIA-ME.md` e a pasta `_modelo/`. Você pode conferir a qualquer momento:

```bash
git check-ignore -v modulos/00-ambiente-e-primeiros-passos/respostas/01-dissertativa.md
```

Se responder com o nome da regra, está protegido.

**2. Hook de pre-commit** — mesmo que alguém force um `git add -f`, existe um script em
`.githooks/pre-commit` que **bloqueia o commit** antes que ele aconteça. É a rede de segurança
para o caso da primeira camada falhar.

Teste você mesmo, quando quiser:

```bash
git add -f modulos/00-ambiente-e-primeiros-passos/respostas/01-dissertativa.md
git commit -m "teste"
```

O commit vai ser recusado com uma mensagem explicando o motivo. Depois é só desfazer com
`git reset`.

---

## ⚠️ Um aviso honesto sobre backup

Como suas respostas **nunca são commitadas**, o git **não guarda histórico delas**. Se você apagar
o arquivo sem querer, não dá para recuperar com `git checkout`.

Duas proteções para isso:

1. **Quando eu corrigir cada módulo**, eu arquivo uma cópia das suas respostas em
   `_avaliacoes/` — a pasta local, fora do repositório. Assim você mantém o histórico do
   seu próprio trabalho sem que ele fique público.
2. Se quiser recomeçar uma resposta do zero, copie o arquivo limpo de `_modelo/` por cima.

---

## E se eu quiser tornar minhas respostas públicas depois?

É reversível. Quando você terminar o curso e quiser transformar isso num portfólio completo —
mostrando a evolução do primeiro ao último módulo —, é só me pedir que eu removo as regras do
`.gitignore` e faço o commit das respostas. A decisão continua sua.
