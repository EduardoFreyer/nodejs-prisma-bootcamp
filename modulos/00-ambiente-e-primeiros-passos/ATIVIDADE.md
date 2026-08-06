# 📝 Atividade — Módulo 00

> **Antes de começar:** leia a [`AULA.md`](AULA.md) inteira e rode os 4 arquivos da pasta
> [`exemplos/`](exemplos/). A atividade cobra exatamente o que está lá.

---

## Como entregar

Você vai preencher **2 arquivos** que já estão prontos na pasta [`respostas/`](respostas/):

| Arquivo | O que é |
|---|---|
| `respostas/01-dissertativa.md` | 5 perguntas para responder escrevendo |
| `respostas/02-codigo/perfil.js` | 1 exercício de código |

> 🔒 **Estes dois arquivos ficam só na sua máquina** — o que você escrever neles nunca vai para o
> GitHub. Pode escrever à vontade, inclusive respostas que você acha que estão erradas.
>
> ⚠️ **Não escreva na pasta `_modelo/`** — ela guarda a cópia limpa dos templates (essa sim é
> publicada, para quem clonar o repositório conseguir fazer o curso). Se quiser recomeçar uma
> resposta do zero, copie o arquivo de `_modelo/` por cima do seu.
>
> Detalhes em [`respostas/LEIA-ME.md`](respostas/LEIA-ME.md).

Quando terminar os dois, me mande a mensagem:

> **"terminei o módulo 00"**

Eu leio os arquivos direto do seu computador e devolvo a correção.

---

## ⚠️ Leia isto antes de responder

**1. Responda com suas palavras.** Não copie e cole da aula nem do Google. Se você copiar, eu vou
perceber — e mais importante: você não vai aprender. Explicar com as próprias palavras é
exatamente o que uma entrevista exige.

**2. Errar aqui é de graça.** Errar na entrevista custa a vaga. Este é o lugar certo para errar.
Prefira arriscar uma resposta a deixar em branco — resposta errada eu corrijo e você aprende;
resposta em branco não me diz nada sobre o que você entendeu.

**3. Se não souber, escreva o que você acha.** Vale escrever *"não tenho certeza, mas acho que..."*.
Isso me ajuda a entender onde está a lacuna e ajustar as próximas aulas.

**4. Rode seu código antes de entregar.** O exercício de código precisa executar sem erros. Se
quebrar, leia a mensagem de erro (você aprendeu a fazer isso na aula) e conserte.

---

## Parte 1 — Questões dissertativas

📄 **Responda em:** `respostas/01-dissertativa.md`

### Questão 1 — Cliente e servidor
Explique, com suas palavras, o que acontece **desde o momento em que você digita um endereço no
navegador até a página aparecer na tela**. Cite onde entra o frontend, onde entra o backend e onde
entra o banco de dados.

> *Umas 5 a 10 linhas. Não precisa ser técnico demais — precisa mostrar que você entendeu o fluxo.*

---

### Questão 2 — O que é Node.js
Um amigo seu, que não é programador, pergunta: *"o que é esse tal de Node.js?"*.
Depois, um **entrevistador técnico** faz a mesma pergunta.

Escreva **duas respostas diferentes**:

- **a)** Para o seu amigo leigo (use uma analogia)
- **b)** Para o entrevistador (use os termos corretos)

> *Esta questão treina uma habilidade real: adaptar a explicação ao público. Você vai fazer isso
> toda semana no trabalho, ao explicar algo técnico para o time de produto.*

---

### Questão 3 — `const`, `let` e `var`
- **a)** Qual a diferença entre as três?
- **b)** Qual delas você deve usar por padrão, e por quê?
- **c)** Por que `var` é desaconselhada hoje?

---

### Questão 4 — `undefined` vs `null`
- **a)** Qual a diferença entre os dois?
- **b)** Dê **um exemplo de backend** em que cada um apareceria naturalmente.

> *Não vale repetir o exemplo do formulário que está na aula — pense em outro.*

---

### Questão 5 — Depuração (a mais importante)
Você recebe este código de um colega, que diz *"não está funcionando"*:

```js
const usuario = "Eduardo";
let idade = 27;

console.log("Nome: " + Usuario);
console.log('Idade: ${idade}');

idade = "vinte e sete";
const total = idade + 1;
console.log("Total: " + total);
```

Este código tem **3 problemas**. Para cada um, responda:

- **a)** Qual a linha e qual o problema?
- **b)** Qual mensagem de erro o Node mostraria — **ou**, se não gerar erro, o que ele imprimiria de
  errado?
- **c)** Como corrigir?

> 🎯 **Atenção:** nem todo problema gera uma mensagem de erro. Alguns bugs simplesmente fazem o
> programa imprimir a coisa errada — e esses são os **piores**, porque ninguém percebe até o cliente
> reclamar. Este é o coração da questão.
>
> 💡 **Dica:** cole o código num arquivo e rode. Investigar em vez de adivinhar — foi o hábito que a
> aula pediu para você desenvolver.

---

## Parte 2 — Exercício de código

💻 **Escreva em:** `respostas/02-codigo/perfil.js`

### Contexto

Você foi contratado para trabalhar numa startup de streaming de filmes. Sua primeira tarefa é
escrever um script que monta o **cartão de perfil** de um usuário — os dados que o backend
enviaria para o app exibir na tela.

O arquivo já está criado com os `// TODO:` indicando o que fazer.

### Requisitos

Seu programa deve:

1. Guardar em variáveis: **nome**, **idade**, **e-mail**, **plano** (ex.: `"Premium"`) e se o usuário
   **está ativo** (verdadeiro/falso)
2. Ter uma variável **`filmesAssistidos`** que começa em `0` e é **incrementada 3 vezes** ao longo
   do código (simulando o usuário assistindo filmes)
3. Ter uma variável **`dataCancelamento`** que representa *"este usuário não cancelou"* — escolha
   entre `null` e `undefined` e **justifique sua escolha num comentário**
4. Imprimir um cartão de perfil formatado usando **template literals**
5. Imprimir o **tipo** de pelo menos 3 das suas variáveis usando `typeof`
6. Calcular e imprimir **em que ano o usuário fará 60 anos** (use o ano atual: 2026)

### Regras

- ✅ Use `const` para tudo que **não muda** e `let` só para o que **muda**
- ✅ Use **template literals** (crase) — não use concatenação com `+`
- ✅ Nomes de variáveis **descritivos**, em `camelCase`
- ✅ O programa deve rodar sem erros: `node perfil.js`
- ❌ Não use `var`

### Exemplo de saída

Sua saída **não precisa ser idêntica** a esta — é só para você ter uma referência do nível esperado.
Capriche na sua.

```
========================================
       PERFIL DO USUÁRIO
========================================
Nome:      Eduardo Freyer
Idade:     27 anos
E-mail:    eduardo@email.com
Plano:     Premium
Status:    Ativo
========================================
Filmes assistidos: 3
Cancelamento:      null
========================================

--- Tipos das variáveis ---
nome:            string
idade:           number
estaAtivo:       boolean

Eduardo Freyer completará 60 anos em 2059.
```

---

## 🌟 Desafio opcional

> Só faça se tiver terminado o resto **e** estiver com vontade. Não vale nota — mas eu comento.

Adicione ao seu `perfil.js` um cálculo do **valor total já pago pelo usuário**:

- O plano Premium custa **R$ 55,90** por mês
- O usuário está assinando há **8 meses**
- Imprima o total formatado com **2 casas decimais**

> 💡 Investigue o método `.toFixed(2)` — ele aparece no exemplo `02-variaveis.js`. Tente descobrir
> sozinho o que ele faz e por que é necessário aqui. Procurar e testar por conta própria é
> literalmente o trabalho.

---

## ✅ Checklist antes de entregar

- [ ] Li a `AULA.md` inteira
- [ ] Rodei os 4 arquivos da pasta `exemplos/`
- [ ] Respondi as 5 questões dissertativas **com minhas palavras**
- [ ] Escrevi o `perfil.js` e ele roda sem erros (`node perfil.js`)
- [ ] Não usei `var` em lugar nenhum
- [ ] Usei template literals em vez de concatenação com `+`
- [ ] Justifiquei num comentário a escolha entre `null` e `undefined`

---

## 📊 Como vou corrigir

| Critério | Peso |
|---|---|
| Correção técnica (está certo?) | 40% |
| Clareza da explicação (você soube dizer por quê?) | 20% |
| Boas práticas (`const`/`let`, nomes, formatação) | 20% |
| Depuração (Questão 5) | 20% |

Para cada resposta você vai receber: o **status** (✅ correto, ⚠️ parcial, ❌ incorreto), **por que**
está errado — a causa raiz, não só o sintoma — e **como seria o certo**.

> As notas ficam **só na sua máquina**, numa pasta fora deste repositório. Nada de desempenho vai
> para o GitHub.
