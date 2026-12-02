# Scaffold — Next.js (loja / marketplace / app que precisa aparecer no Google)

Use quando o projeto é um **app dinâmico QUE TAMBÉM precisa aparecer no Google**: loja, marketplace, catálogo com páginas de produto, qualquer sistema cujas páginas devem ser encontradas nas buscas. Next.js junta SSR/SSG (bom SEO) com páginas dinâmicas. Na dúvida entre "sistema" e "aparecer no Google", **Next.js vence** — ele cobre os dois.

## Defaults desta skill (não pergunte, apenas aplique)

- **TypeScript**: sim.
- **Estilo**: Tailwind CSS.
- **Roteamento**: App Router (`app/`).
- **Estrutura**: `src/` + import alias `@/*`.
- **ESLint**: sim.
- **Gerenciador de pacotes**: `npm`.

## Passos

Já tendo o nome do projeto (perguntado no Passo 4 do SKILL.md), rode o `create-next-app` **com todas as flags** para não cair em perguntas interativas:

```bash
npx create-next-app@latest NOME_DO_PROJETO --ts --tailwind --app --src-dir --eslint --import-alias "@/*" --use-npm --no-turbopack
cd NOME_DO_PROJETO
```

> As flags acima respondem sozinhas o questionário do `create-next-app`. Se uma versão nova adicionar uma pergunta extra, aceite o default. As dependências já são instaladas pelo próprio comando.

Depois:

1. Se por algum motivo as dependências não foram instaladas, rode `npm install`.
2. Crie/garanta `.gitignore`, `.env.example` e `.env` conforme `references/gitignore-env.md` (seção **Next.js**). O `create-next-app` já gera um bom `.gitignore` — só confirme que o `.env` está ignorado. Variáveis expostas ao navegador precisam do prefixo `NEXT_PUBLIC_`.
3. Substitua a home padrão do Next por uma inicial simples e bonita (exemplo abaixo).
4. Rode `npm run dev` e mostre o endereço local ao usuário.

## Home inicial (não deixe a tela padrão do Next)

Substitua `src/app/page.tsx` por um ponto de partida limpo com Tailwind (ajuste ao que o usuário descreveu):

```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-950 px-6 text-center text-neutral-100">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">NOME_DO_PROJETO</h1>
      <p className="max-w-md text-neutral-400">Seu site está no ar e pronto para aparecer nas buscas. A partir daqui montamos as páginas e os dados.</p>
      <a href="#" className="rounded-full bg-white px-6 py-3 font-medium text-neutral-900 transition hover:bg-neutral-200">
        Ver produtos
      </a>
    </main>
  );
}
```

Para SEO, ajuste o `metadata` em `src/app/layout.tsx` (título e descrição reais do projeto) — é o que aparece no Google.

> Quando o usuário pedir login/banco de dados, use Supabase e **consulte a skill `supabase-postgres-best-practices` antes de escrever SQL**. Guarde `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` no `.env`.

## Deploy

Cloudflare Pages: preset **Next.js**, build `npm run build`. O preset cuida da saída; se pedir adaptador, é o `@cloudflare/next-on-pages`. Ver `references/deploy-cloudflare.md`.
