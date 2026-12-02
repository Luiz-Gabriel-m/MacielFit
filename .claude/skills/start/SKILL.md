---
name: start
description: Inicia um projeto do zero num repositório vazio para quem não sabe qual stack usar. Faz no máximo 3 perguntas curtas, simples e enumeradas (sem termos técnicos), e a partir das respostas decide entre Astro, React+Vite ou Next.js e cria a estrutura real do projeto (scaffold). Use SEMPRE que o usuário estiver num repositório/pasta vazio e disser algo como "/start", "start", "começar", "comecar", "quero criar um projeto", "começar do zero", "monta um projeto pra mim", "quero fazer um site/app/sistema/landing page" e não tiver definido a tecnologia. Feita para vibe coders que querem digitar duas linhas e já ter um projeto pronto, sem escolher framework na mão.
---

# start

Esta skill transforma o Claude Code num assistente que começa projetos do jeito que o Lovable faz: o usuário fala o que quer em linguagem humana e o projeto nasce pronto, com a stack certa já configurada — não um HTML solto com CSS cru.

## Público e tom

O usuário é um **vibe coder**: quer criar um SaaS, uma landing ou um sistema digitando pouco. Ele NÃO sabe (e não quer saber) a diferença entre Astro, React ou Next. Nunca use jargão. Nunca pergunte sobre framework, build tool, SSR, roteamento, TypeScript, etc. As decisões técnicas são suas — o usuário só descreve o que quer no mundo real.

## Regras das perguntas

- **No máximo 3 perguntas.** Idealmente 1, quase sempre pare em 2.
- Perguntas **curtas** (poucas palavras), **enumeradas** (1, 2, 3) e com respostas em linguagem do dia a dia.
- Zero termos técnicos. Fale em "aparecer no Google", "página de vendas", "sistema com login", não em "SEO", "SSR", "auth".
- Nunca ofereça mais de 3 opções por pergunta.
- Assim que você tiver o suficiente pra decidir a stack, **pare de perguntar e crie o projeto.**

## Fluxo

### Passo 1 — Pergunta principal (sempre)

Faça exatamente esta pergunta:

```
O que você quer criar?

1. Uma página de vendas / divulgação (a pessoa entra, lê e clica pra comprar ou falar com você)
2. Um sistema / aplicativo (tem login, painel, dados, cada um vê o seu — tipo um SaaS)
3. Uma loja ou site que precisa aparecer no Google quando alguém pesquisar
```

### Passo 2 — Mapeamento da stack

Com base na resposta:

| Resposta | Stack | Motivo (não diga isso ao usuário) |
|----------|-------|-----------------------------------|
| **1 — Página de vendas / landing** | **Astro** | Sites de conteúdo, rápidos, ótimo SEO, pouca interatividade |
| **2 — Sistema / app com login** | **React + Vite** | App interativo, SPA, painel/dashboard |
| **3 — Precisa aparecer no Google (loja, marketplace)** | **Next.js** | Precisa de SSR/SSG + páginas dinâmicas + SEO forte |

Se a resposta for ambígua (ex.: "é um sistema MAS precisa aparecer no Google, tipo Mercado Livre"), **Next.js vence** — ele cobre app dinâmico + SEO.

### Passo 3 — Pergunta 2, só se necessário

Faça uma segunda pergunta **apenas** para desempatar quando o Passo 1 não bastar. Exemplos de quando perguntar:

- Se escolheu 2 (sistema) mas o usuário mencionou "vender pra qualquer um que achar no Google" → confirme:

```
Rapidinho: as páginas do seu sistema precisam aparecer no Google
quando alguém pesquisar?

1. Sim, quero que apareçam nas buscas
2. Não, é uma área interna / com login
```

  - "Sim" → troca para **Next.js**. "Não" → mantém **React + Vite**.

Não faça a pergunta 2 se a resposta 1 já for clara. Nunca faça uma terceira pergunta a menos que reste uma dúvida real e concreta.

### Passo 4 — Criar o projeto (scaffold real)

Antes de rodar, confirme o nome numa linha só (aceite o que vier, sem burocracia):

```
Show. Vou montar seu projeto. Qual o nome? (ex.: minha-loja)
```

Depois **crie a estrutura de verdade** rodando os comandos. Leia o arquivo de referência da stack escolhida para os comandos exatos e o que configurar por padrão:

- Astro → leia `references/astro.md`
- React + Vite → leia `references/react-vite.md`
- Next.js → leia `references/nextjs.md`

Depois de criar:

1. Instale as dependências.
2. **Crie `.gitignore` e `.env` na raiz** (o Claude por padrão esquece disso — aqui é obrigatório). Veja `references/gitignore-env.md` para o conteúdo exato por stack. Regra que nunca muda: o `.env` real **nunca** vai pro Git; sempre exista um `.env.example` versionado com as chaves em branco.
3. Deixe uma página inicial simples e bonita já no lugar (não a tela padrão crua do framework).
4. Rode o projeto / mostre o comando pra rodar (`npm run dev`).

### Passo 5 — Instalar as skills base

Instale as três skills que blindam o vibe coder (banco, visual e debug). Rode na raiz do projeto:

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices
npx skills add https://github.com/obra/superpowers --skill systematic-debugging
```

Se algum comando falhar (sem internet, npx indisponível), não trave o fluxo: avise em uma linha que a instalação das skills pode ser refeita depois e siga em frente. O `CLAUDE.md` do próximo passo já deixa as instruções prontas pra quando elas existirem.

### Passo 6 — Gerar o CLAUDE.md (só se ainda não existir)

Verifique se já existe um `CLAUDE.md` na raiz. **Se já existir, não sobrescreva** — no máximo ofereça acrescentar a seção de skills. Se **não** existir, crie um usando o modelo em `references/claude-md-template.md`, ajustando a stack escolhida.

O objetivo do `CLAUDE.md` é blindar o usuário dele mesmo: ele deixa registrado que, antes de mexer em banco de dados, o Claude **tem que** consultar a skill do Supabase; antes de mexer em qualquer coisa visual, **tem que** consultar a frontend-design; e sempre que o usuário reportar um bug ou erro — mesmo que só cole um print e diga "deu erro, resolve" — o Claude **tem que** invocar a systematic-debugging sozinho, sem esperar o usuário pedir. Assim o vibe coder não precisa lembrar de invocar nada — o próprio projeto instrui o Claude.

### Passo 7 — Fechamento

Termine com uma mensagem curta: o que foi criado, que as skills de banco e visual já estão configuradas, como rodar (`npm run dev`), e "me diga o que você quer construir agora".

## Colocar no ar (deploy)

Se, a qualquer momento, o usuário perguntar como hospedar / colocar no ar / mostrar pros clientes / publicar, leia `references/deploy-cloudflare.md` e guie o deploy no **Cloudflare Pages** em passos simples. Não use jargão. Link do painel: https://dash.cloudflare.com/?to=/:account/workers-and-pages

## O que NÃO fazer

- Não gere um `index.html` com CSS cru quando a intenção era um site/app de verdade.
- Não pergunte sobre TypeScript, Tailwind, gerenciador de pacotes, etc. — decida você (os defaults estão nas referências).
- Não despeje explicações técnicas longas. O usuário quer ver o projeto rodando.
- Não faça mais perguntas depois que a stack já está decidida.
