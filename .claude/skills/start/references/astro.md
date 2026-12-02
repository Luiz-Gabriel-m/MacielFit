# Scaffold — Astro (página de vendas / landing / site de conteúdo)

Use quando o usuário quer um site que **aparece bem no Google** e é feito de conteúdo/apresentação com pouca interação: landing page, página de vendas, divulgação, portfólio, blog. Astro entrega páginas rápidas e ótimo SEO.

## Defaults desta skill (não pergunte, apenas aplique)

- **TypeScript**: sim, `strict`.
- **Estilo**: Tailwind CSS (via integração oficial). Nada de CSS cru solto.
- **Template inicial**: `minimal` (partimos limpos e montamos uma home bonita nós mesmos).
- **Gerenciador de pacotes**: `npm`.

## Passos

Já tendo o nome do projeto (perguntado no Passo 4 do SKILL.md):

```bash
npm create astro@latest NOME_DO_PROJETO -- --template minimal --typescript strict --install --no-git --skip-houston
cd NOME_DO_PROJETO
npx astro add tailwind --yes
```

> Se a flag interativa mudar em alguma versão e o comando pedir confirmação, aceite os defaults (template minimal, TypeScript strict). O objetivo é não travar o fluxo.

Depois:

1. As dependências já foram instaladas pelo `--install`. Se por algum motivo não foram, rode `npm install`.
2. Crie `.gitignore`, `.env.example` e `.env` conforme `references/gitignore-env.md` (seção **Astro**).
3. Substitua a home padrão por uma landing simples e bonita (exemplo abaixo).
4. Rode `npm run dev` e mostre o endereço local ao usuário.

## Home inicial (não deixe a tela crua do framework)

Crie/substitua `src/pages/index.astro` por algo enxuto e apresentável, usando Tailwind. Exemplo de ponto de partida (ajuste o texto ao que o usuário descreveu):

```astro
---
const titulo = "NOME_DO_PROJETO";
---
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="Descrição curta do projeto para o Google." />
    <title>{titulo}</title>
  </head>
  <body class="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
    <main class="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 class="text-4xl font-semibold tracking-tight sm:text-6xl">{titulo}</h1>
      <p class="text-lg text-neutral-400">Sua página no ar em segundos. Edite este texto para contar o que você oferece.</p>
      <a href="#" class="rounded-full bg-white px-6 py-3 font-medium text-neutral-900 transition hover:bg-neutral-200">Comece agora</a>
    </main>
  </body>
</html>
```

## Deploy

Cloudflare Pages: preset **Astro**, build `npm run build`, pasta de saída `dist`. Ver `references/deploy-cloudflare.md`.
