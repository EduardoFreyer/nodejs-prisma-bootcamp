# 📖 Módulo 00 — Ambiente e primeiros passos

> **Tempo estimado:** 3 a 5 horas (aula + atividade)
> **Pré-requisitos:** nenhum. Este é o marco zero.

---

## 1. Por que isso importa

Você quer ser desenvolvedor backend. Antes de escrever a primeira linha de código, precisa
responder uma pergunta que **cai em toda entrevista de júnior**:

> *"O que exatamente o backend faz?"*

A maioria dos candidatos responde "é a parte que o usuário não vê". Está certo, mas é uma resposta
de quem leu um post no Instagram. Quem é contratado responde explicando **o caminho de uma
requisição**. É isso que você vai aprender agora.

Depois disso, você vai preparar o ambiente e escrever seu primeiro código. Parece básico — e é.
Mas é a base de tudo: nos próximos 18 módulos você vai usar terminal, variáveis e `console.log`
todos os dias. Um desenvolvedor sênior usa `console.log` para depurar tanto quanto um iniciante.

---

## 2. O conceito

### 2.1 O que acontece quando você acessa um site

Você digita `www.netflix.com` e aperta Enter. Em menos de um segundo, aparece a lista de filmes.
Vamos abrir essa caixa-preta.

```
   VOCÊ (Cliente)                              A NETFLIX (Servidor)
   ┌─────────────┐                             ┌──────────────────┐
   │  Navegador  │                             │                  │
   │   Chrome    │  ──── 1. requisição ────►   │   Servidor web   │
   │             │       "me dá os filmes"     │   (Node.js!)     │
   │             │                             │        │         │
   │             │                             │        ▼         │
   │             │                             │   ┌─────────┐    │
   │             │                             │   │  Banco  │    │
   │             │                             │   │ de dados│    │
   │             │                             │   └─────────┘    │
   │             │                             │        │         │
   │  Renderiza  │  ◄─── 2. resposta ───────   │   Monta a lista  │
   │  na tela    │       [{título: "..."}]     │                  │
   └─────────────┘                             └──────────────────┘

        FRONTEND                                     BACKEND
```

Repare no fluxo:

1. **O cliente pede.** Seu navegador manda uma mensagem pela internet: *"me dê a lista de filmes
   do usuário Eduardo"*. Essa mensagem é uma **requisição HTTP**.
2. **O servidor recebe e pensa.** Do outro lado tem um computador rodando um programa — pode ser
   escrito em Node.js, Java, Python. Esse programa precisa: verificar se você está logado, descobrir
   quem é você, consultar o banco de dados, filtrar o que você pode ver, montar a lista.
3. **O servidor responde.** Devolve os dados, geralmente em formato **JSON** (você vai ver muito
   isso).
4. **O cliente exibe.** O navegador transforma esses dados em imagens e botões bonitos na tela.

**Frontend** é o passo 1 e 4 — o que roda na máquina do usuário.
**Backend** é o passo 2 e 3 — o que roda no servidor.

> 💡 **A analogia do restaurante** (use essa em entrevista, funciona muito bem)
>
> O **frontend é o salão**: o cardápio bonito, a mesa, o garçom que anota seu pedido. É o que você vê.
> O **backend é a cozinha**: recebe o pedido, verifica se tem ingrediente no estoque (banco de dados),
> prepara o prato e devolve. Você nunca entra na cozinha — mas se ela parar, o restaurante inteiro para.
>
> E o **banco de dados é a despensa**: onde os ingredientes ficam guardados de forma organizada.

### 2.2 Por que o backend existe (a pergunta que separa os níveis)

Um iniciante pergunta: *"se o frontend já mostra tudo, por que preciso de backend?"* Três motivos:

**1. Segurança.** O código do frontend está **na máquina do usuário** — qualquer pessoa aperta F12
e lê tudo. Se a senha do banco de dados estivesse ali, seria roubada em minutos. O backend roda num
servidor que você controla; ninguém vê o código dele.

**2. Fonte única da verdade.** Imagine um app de banco onde o saldo é calculado no celular. Alguém
altera o código do próprio celular e vira milionário. O saldo **precisa** ser calculado num lugar
confiável, que ninguém pode adulterar.

**3. Compartilhamento.** O app Android, o iPhone e o site precisam ver os *mesmos* dados. Se cada um
guardasse os dados localmente, nada bateria. O backend é o ponto central que todos consultam.

### 2.3 O que é Node.js

Aqui vem uma parte que muita gente confunde — e que **cai em entrevista**.

JavaScript nasceu em 1995 para rodar **dentro do navegador**, fazendo coisas pequenas: validar um
formulário, mostrar um alerta. Por quase 15 anos, foi só isso.

O navegador consegue executar JavaScript porque tem dentro dele um programa chamado **motor
(engine)**. No Chrome, esse motor se chama **V8**, e é muito rápido.

Em 2009, um desenvolvedor chamado Ryan Dahl teve a ideia: *"e se eu pegasse o motor V8, tirasse do
navegador e o fizesse rodar sozinho no computador?"*

Foi isso que ele fez. **Isso é o Node.js.**

```
   ANTES (só navegador)                DEPOIS (Node.js)

   ┌──────────────────┐               ┌──────────────────┐
   │     Chrome       │               │     Node.js      │
   │  ┌────────────┐  │               │  ┌────────────┐  │
   │  │ Motor V8   │  │               │  │ Motor V8   │  │ ← o MESMO motor
   │  │ executa JS │  │               │  │ executa JS │  │
   │  └────────────┘  │               │  └────────────┘  │
   │        +         │               │        +         │
   │  DOM, window,    │               │  fs (arquivos)   │
   │  document,       │               │  http (rede)     │
   │  alert()         │               │  process         │
   └──────────────────┘               └──────────────────┘
   Mexe na PÁGINA                     Mexe no COMPUTADOR
```

**A definição que você deve saber de cor:**

> Node.js é um **ambiente de execução (runtime)** que permite rodar JavaScript fora do navegador,
> construído sobre o motor V8 do Chrome.

Repare em duas coisas importantes:

- Node.js **não é uma linguagem**. A linguagem é o JavaScript. Node é o ambiente onde ela roda.
  Dizer "eu programo em Node" é aceito no dia a dia, mas tecnicamente você programa em JavaScript.
- Node.js **não é um framework**. Express é um framework. Node é o runtime, a camada de baixo.

**O que muda entre navegador e Node:**

| No navegador você tem | No Node.js você tem |
|---|---|
| `document`, `window`, `alert()` | `fs` (ler/escrever arquivos) |
| Manipular HTML e CSS | `http` (criar servidor web) |
| Não pode ler arquivos do PC (segurança) | `process` (informações do sistema) |
| | Acesso ao sistema operacional |

Por isso `alert("oi")` funciona no navegador e **quebra** no Node — não existe janela para alertar.

### 2.4 O terminal

O terminal (ou "linha de comando", ou "prompt") é uma forma de dar ordens ao computador
**escrevendo** em vez de clicando. Todo desenvolvedor backend vive nele — servidores de produção
geralmente **não têm interface gráfica**. Só terminal.

No Windows você tem algumas opções; vamos usar o **PowerShell** (já vem instalado).

Comandos que você vai usar todos os dias:

| Comando | O que faz | Exemplo |
|---|---|---|
| `pwd` | Mostra em que pasta você está | `pwd` |
| `ls` | Lista os arquivos da pasta atual | `ls` |
| `cd pasta` | Entra numa pasta | `cd modulos` |
| `cd ..` | Volta uma pasta | `cd ..` |
| `mkdir nome` | Cria uma pasta | `mkdir teste` |
| `node arquivo.js` | **Executa um arquivo JavaScript** | `node app.js` |
| `node --version` | Mostra a versão do Node instalada | `node --version` |

> 🎯 **Dica que economiza muito tempo:** digite as primeiras letras de um nome de arquivo ou pasta
> e aperte **Tab**. O terminal completa sozinho. Isso evita erros de digitação — que são a causa
> nº 1 de "não funciona" no começo.

### 2.5 Executando seu primeiro código

Crie um arquivo chamado `ola.js` com este conteúdo:

```js
console.log("Olá, mundo!");
```

No terminal, dentro da pasta onde está o arquivo, rode:

```bash
node ola.js
```

Saída:

```
Olá, mundo!
```

Pronto — você acabou de executar JavaScript fora do navegador. É exatamente assim que um servidor
de verdade é iniciado: alguém roda `node servidor.js` numa máquina na nuvem, e ele fica ligado
esperando requisições.

**O que é `console.log`?** É a instrução que imprime algo na tela. No navegador, aparece no console
do F12. No Node, aparece no terminal. É a ferramenta de depuração mais usada do mundo — e você vai
usá-la até o último módulo deste curso.

### 2.6 Variáveis: guardando informação

Uma **variável** é uma caixa com nome onde você guarda um valor para usar depois.

```js
let nome = "Eduardo";
```

Lendo em voz alta: *"crie uma caixa chamada `nome` e coloque dentro dela o texto `Eduardo`"*.

Em JavaScript moderno existem duas formas de criar variáveis — e escolher errado é um erro comum
em code review.

#### `const` — o valor **não** vai mudar

```js
const nome = "Eduardo";
const anoNascimento = 1998;

nome = "João";  // ❌ ERRO! Não pode reatribuir uma const
```

#### `let` — o valor **vai** mudar ao longo do código

```js
let contador = 0;
contador = 1;      // ✅ permitido
contador = 2;      // ✅ permitido
```

#### `var` — a forma antiga. **Não use.**

Você vai encontrar `var` em código antigo e em tutoriais velhos. Ele existe desde 1995 e tem um
comportamento de escopo confuso que causa bugs difíceis de achar (você vai entender exatamente o
porquê no Módulo 01). Desde 2015 existem `let` e `const`, que resolvem isso.

> 💼 **A regra profissional:** use `const` por padrão. Só troque para `let` quando o compilador
> reclamar que você precisa reatribuir. Isso deixa claro para quem lê o código quais valores mudam
> e quais não mudam — e menos coisas mudando significa menos bugs.

**Regras para nomes de variáveis:**

```js
let nomeCompleto = "ok";      // ✅ camelCase — o padrão em JavaScript
let nome_completo = "evite";  // ⚠️ snake_case — padrão de Python, não de JS
let 1nome = "erro";           // ❌ não pode começar com número
let nome-completo = "erro";   // ❌ não pode ter hífen (o JS lê como subtração)
let função = "funciona";      // ⚠️ acentos funcionam, mas NUNCA use na prática
```

> 🎯 **Nomes importam mais do que você imagina.** Compare:
> ```js
> const d = 86400;              // ❌ d de quê?
> const segundosPorDia = 86400; // ✅ qualquer pessoa entende
> ```
> Em entrevista técnica e em code review, nome ruim de variável é uma das primeiras coisas
> apontadas. Você escreve código uma vez e o lê dezenas de vezes.

### 2.7 Tipos de dados primitivos

Todo valor em JavaScript tem um **tipo**. Os principais:

```js
// STRING — texto, sempre entre aspas
const nome = "Eduardo";
const cidade = 'São Paulo';      // aspas simples também valem
const saudacao = `Olá, ${nome}`; // crase = template literal (veja abaixo)

// NUMBER — números. Não existe int/float separados em JS: é tudo "number"
const idade = 27;
const preco = 19.90;
const negativo = -5;

// BOOLEAN — verdadeiro ou falso. A base de toda decisão no código
const estaLogado = true;
const ehAdmin = false;

// UNDEFINED — "essa variável existe mas ninguém colocou valor nela"
let telefone;
console.log(telefone); // undefined

// NULL — "essa variável está intencionalmente vazia"
const segundoNome = null;
```

> **`undefined` vs `null` — cai em entrevista.**
> `undefined` é o JavaScript dizendo *"ninguém definiu isso"*. É automático.
> `null` é **você** dizendo *"isto está vazio de propósito"*. É intencional.
>
> No dia a dia de backend: um campo que o usuário não preencheu no formulário chega como
> `undefined`; um campo que ele apagou de propósito você salva como `null` no banco.

Para descobrir o tipo de algo, use `typeof`:

```js
console.log(typeof "Eduardo");  // "string"
console.log(typeof 27);         // "number"
console.log(typeof true);       // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object"  ← ⚠️ ISSO É UM BUG DO JAVASCRIPT
```

Sim, `typeof null` retorna `"object"`, e isso está **errado**. É um bug da primeira versão do
JavaScript, de 1995. Nunca foi corrigido porque quebraria milhões de sites que já dependem desse
comportamento. É uma curiosidade clássica de entrevista — e um bom exemplo de como decisões
técnicas ruins podem durar 30 anos.

### 2.8 Template literals — juntando texto com variáveis

A forma antiga, com `+`:

```js
const nome = "Eduardo";
const idade = 27;
console.log("Olá, " + nome + "! Você tem " + idade + " anos.");
```

Funciona, mas é fácil errar um espaço ou esquecer um `+`. A forma moderna usa **crase** (`` ` ``) e
`${}`:

```js
console.log(`Olá, ${nome}! Você tem ${idade} anos.`);
```

Muito mais legível. Dentro de `${}` cabe qualquer expressão:

```js
console.log(`No ano que vem você terá ${idade + 1} anos.`);
```

E permite quebra de linha natural:

```js
const mensagem = `Olá, ${nome}.
Sua conta foi criada com sucesso.
Bem-vindo!`;
```

> ⚠️ **Atenção:** é **crase** (`` ` ``), não aspas simples (`'`). No teclado ABNT2, a crase fica à
> esquerda do `1`. Confundir as duas é um erro comuníssimo no começo — e o erro que aparece é
> confuso, porque `${}` dentro de aspas normais simplesmente **não é interpretado**:
> ```js
> console.log('Olá, ${nome}');  // imprime literalmente: Olá, ${nome}
> ```

---

## 3. Na prática

Na pasta [`exemplos/`](exemplos/) você tem 4 arquivos prontos e comentados. **Rode todos**, um por
um, e leia a saída com atenção:

```bash
cd modulos/00-ambiente-e-primeiros-passos/exemplos

node 01-ola-mundo.js
node 02-variaveis.js
node 03-tipos.js
node 04-erros-comuns.js
```

Não passe adiante sem rodar. Ler código e executar código produzem aprendizados diferentes — e
`04-erros-comuns.js` foi feito para você **ver o erro acontecer** de propósito.

---

## 4. 🔧 Quando quebra

Esta é a seção mais importante da aula.

Você vai passar mais tempo lendo mensagens de erro do que escrevendo código novo. A diferença entre
um júnior travado e um júnior produtivo raramente é conhecimento — é a capacidade de **ler o erro e
entender o que ele está dizendo**.

**Como ler qualquer erro de Node, em 3 passos:**

1. **Onde?** → o arquivo e a linha (ex.: `ola.js:3`)
2. **Qual o tipo?** → `SyntaxError`, `ReferenceError`, `TypeError`...
3. **O que a mensagem diz?** → leia literalmente, é mais direto do que parece

---

### Bug 1: `ReferenceError` — variável que não existe

```js
const nome = "Eduardo";
console.log(nomeCompleto);
```

```
ReferenceError: nomeCompleto is not defined
    at Object.<anonymous> (/home/projeto/app.js:2:13)
```

**O que o erro diz:** "a referência `nomeCompleto` não está definida".

**Causa:** você usou um nome que nunca foi criado. Em 90% dos casos é **erro de digitação** ou
diferença de maiúsculas/minúsculas — JavaScript diferencia: `nome`, `Nome` e `NOME` são três
variáveis distintas.

**Correção:** confira a grafia. Aqui, a variável se chama `nome`, não `nomeCompleto`.

```js
const nome = "Eduardo";
console.log(nome); // ✅
```

---

### Bug 2: `SyntaxError` — erro de escrita

```js
console.log("Olá, mundo!;
```

```
SyntaxError: Invalid or unexpected token
```

**O que o erro diz:** "encontrei um símbolo que não faz sentido aqui".

**Causa:** aspas não fechadas. `SyntaxError` significa que o código está **gramaticalmente
inválido** — o Node nem chega a executar o arquivo. É como uma frase sem verbo.

> 🎯 **Detalhe importante que confunde iniciantes:** num `SyntaxError`, a linha apontada pelo erro
> pode ser a linha **seguinte** ao problema real. O Node só percebe que algo está errado quando
> chega ao fim da linha e não achou o fechamento. Se a linha indicada parece correta, **olhe a
> linha de cima.**

**Correção:**

```js
console.log("Olá, mundo!"); // ✅
```

**Como prevenir:** use um editor de código (VS Code). Ele colore strings — se a cor "vazar" para o
resto do arquivo, você tem uma aspa aberta.

---

### Bug 3: `TypeError` — reatribuir uma constante

```js
const idade = 27;
idade = 28;
```

```
TypeError: Assignment to constant variable.
    at Object.<anonymous> (/home/projeto/app.js:2:7)
```

**O que o erro diz:** "atribuição a uma variável constante".

**Causa:** `const` cria um valor que não pode ser reatribuído.

**Correção — mas atenção ao raciocínio:** existem duas correções possíveis, e escolher a certa
exige pensar:

```js
// Opção A: se o valor REALMENTE precisa mudar, use let
let idade = 27;
idade = 28; // ✅

// Opção B: se o valor não deveria mudar, o erro está na LINHA 2, não na 1
const idade = 27;
const idadeNoAnoQueVem = idade + 1; // ✅ cria um novo valor
```

> 💡 **Isso é depuração de verdade.** O erro aponta a linha 2, mas a correção pode ser na linha 1.
> A mensagem de erro te diz *onde o programa parou* — não necessariamente *onde está o defeito*.
> Guarde isso: é válido para o curso inteiro.

---

### Bug 4: `Cannot find module` — arquivo errado ou pasta errada

```bash
node ola.js
```

```
Error: Cannot find module '/home/projeto/ola.js'
    code: 'MODULE_NOT_FOUND'
```

**O que o erro diz:** "não encontrei esse arquivo".

**Causa:** quase sempre uma destas três:
1. Você está na **pasta errada** no terminal
2. O nome do arquivo está diferente (`ola.js` vs `Ola.js` vs `ola.JS`)
3. O Windows salvou como `ola.js.txt` (a extensão real fica escondida por padrão)

**Como diagnosticar** — não chute, investigue:

```bash
pwd    # em que pasta eu estou?
ls     # o arquivo está mesmo aqui? com que nome exato?
```

> 🎯 **Esse é o hábito mais valioso que você pode desenvolver agora:** quando algo não funciona,
> **verifique suas suposições** em vez de tentar variações no escuro. Programador júnior tenta
> `node ola.js`, `node ./ola.js`, `node ola`. Programador experiente roda `ls` e vê o nome real.

---

## 5. ⚠️ O tutorial que você viu faz diferente

Ao longo deste curso você vai buscar coisas no YouTube e no Google. Três avisos que vão te poupar
horas de frustração:

**1. `var` em todo lugar.** Tutoriais anteriores a 2016 usam `var` para tudo. Não está "errado" —
ainda funciona — mas está **desatualizado**. Em código profissional hoje se usa `const` e `let`.
Se aparecer `var` numa entrevista e você usar, vai pegar mal.

**2. Aspas em vez de template literals.** Muito tutorial usa `"Olá " + nome`. Funciona, mas
`` `Olá ${nome}` `` é o padrão moderno.

**3. O mais importante para este curso:** as versões que vamos usar (Prisma 7, Express 5,
TypeScript 7) são **mais novas** que praticamente todo vídeo disponível. Quando chegarmos lá, se
você seguir um tutorial de 2024 ao pé da letra, o código **vai quebrar**. Cada módulo afetado vai
ter um box explicando a diferença.

> **Aprenda a checar a data.** Antes de seguir qualquer tutorial, olhe quando foi publicado. Em
> backend Node, conteúdo com mais de 2 anos deve ser lido com cuidado.

---

## 6. 💼 Isso cai em entrevista

**Pergunta:** *"O que é Node.js?"*

❌ **Resposta fraca:** "É um framework de JavaScript para backend."
*(Errado em dois pontos: não é framework, e não serve só para backend.)*

✅ **Resposta forte:**
> "Node.js é um ambiente de execução que permite rodar JavaScript fora do navegador. Ele usa o
> motor V8, o mesmo do Chrome, e adiciona APIs que o navegador não tem — como acesso ao sistema de
> arquivos e à rede. Isso possibilitou usar JavaScript no servidor, o que antes exigia outra
> linguagem. É importante notar que Node não é uma linguagem nem um framework: a linguagem é o
> JavaScript e o framework seria algo como o Express, que roda em cima do Node."

---

**Pergunta:** *"Qual a diferença entre `let`, `const` e `var`?"*

✅ **Resposta forte:**
> "`const` cria uma variável que não pode ser reatribuída; `let` cria uma que pode. Ambas têm
> escopo de bloco, ou seja, só existem dentro das chaves onde foram declaradas. `var` é a forma
> antiga, tem escopo de função em vez de bloco e sofre com hoisting, o que gera bugs sutis. Na
> prática eu uso `const` por padrão e só troco para `let` quando realmente preciso reatribuir —
> deixa mais claro o que muda no código."

*(Escopo e hoisting são o Módulo 01. Se o entrevistador aprofundar, você já saberá.)*

---

**Pergunta:** *"Por que não colocar toda a lógica no frontend?"*

✅ **Resposta forte:**
> "Por segurança e integridade. O código do frontend roda na máquina do usuário, então ele pode
> ler e alterar tudo — credenciais de banco jamais poderiam ficar ali. Além disso, regras de
> negócio precisam de uma fonte única da verdade: se o saldo de uma conta fosse calculado no
> celular, o usuário poderia manipulá-lo. O backend também centraliza os dados para que web,
> Android e iOS vejam a mesma informação."

---

## 7. 📌 Resumo

| Conceito | Em uma frase |
|---|---|
| **Frontend** | O que roda na máquina do usuário — o "salão do restaurante" |
| **Backend** | O que roda no servidor — a "cozinha" |
| **Requisição/Resposta** | Cliente pede, servidor processa e devolve |
| **Node.js** | Runtime que roda JavaScript fora do navegador, usando o motor V8 |
| **`node arquivo.js`** | Comando que executa um arquivo JavaScript |
| **`const`** | Variável que não muda — **use por padrão** |
| **`let`** | Variável que muda |
| **`var`** | Forma antiga — **não use** |
| **Tipos primitivos** | string, number, boolean, undefined, null |
| **`typeof null`** | Retorna `"object"` — bug histórico do JavaScript |
| **Template literal** | `` `Olá ${nome}` `` — crase, não aspas |
| **`ReferenceError`** | Variável não existe (quase sempre erro de digitação) |
| **`SyntaxError`** | Código gramaticalmente inválido — olhe a linha de cima também |
| **`TypeError`** | Operação inválida para aquele tipo/valor |

---

## ✅ Próximo passo

1. Rode os 4 arquivos da pasta [`exemplos/`](exemplos/)
2. Consulte o [`RECURSOS.md`](RECURSOS.md) se quiser reforçar algum ponto
3. Faça a [`ATIVIDADE.md`](ATIVIDADE.md)
4. Me avise: **"terminei o módulo 00"**

> Não tenha pressa e **não pule os exemplos**. Este módulo parece simples, mas as bases mal
> assentadas aqui viram confusão no Módulo 05. Se algo não ficou claro, me pergunte antes de
> avançar — perguntar é parte do processo.
