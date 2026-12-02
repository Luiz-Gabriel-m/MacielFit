# Scaffold — React + Vite (sistema / app com login / SaaS)

Use quando o usuário quer um **sistema ou aplicativo interativo**: tem login, painel, dados, cada usuário vê o seu — um SaaS, um dashboard, uma área logada. React + Vite entrega uma SPA rápida e simples de evoluir. (Se as páginas também precisam **aparecer no Google**, aí é Next.js — veja `references/nextjs.md`.)

## Defaults desta skill (não pergunte, apenas aplique)

- **TypeScript**: sim (template `react-ts`).
- **Estilo**: Tailwind CSS. Nada de CSS cru solto.
- **Rotas**: `react-router-dom` (o app quase sempre terá mais de uma tela).
- **Gerenciador de pacotes**: `npm`.

## Passos

Já tendo o nome do projeto (perguntado no Passo 4 do SKILL.md):

```bash
npm create vite@latest NOME_DO_PROJETO -- --template react-ts
cd NOME_DO_PROJETO
npm install
npm install react-router-dom
npm install -D tailwindcss @tailwindcss/vite
```

Configure o Tailwind (plugin oficial do Vite):

1. Em `vite.config.ts`, importe e adicione o plugin:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

2. No topo de `src/index.css`, deixe só:

```css
@import "tailwindcss";
```

Depois:

1. Crie `.gitignore`, `.env.example` e `.env` conforme `references/gitignore-env.md` (seção **React + Vite**). Lembre: variáveis expostas ao navegador precisam do prefixo `VITE_`.
2. Substitua a tela padrão do Vite por uma inicial simples e bonita (exemplo abaixo).
3. Rode `npm run dev` e mostre o endereço local ao usuário.

## Tela inicial (não deixe a página padrão do Vite)

Substitua `src/App.tsx` por um ponto de partida limpo com Tailwind (ajuste ao que o usuário descreveu):

```tsx
export default function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-950 px-6 text-center text-neutral-100">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">NOME_DO_PROJETO</h1>
      <p className="max-w-md text-neutral-400">Seu app está no ar. A partir daqui montamos as telas, o login e os dados.</p>
      <button className="rounded-full bg-white px-6 py-3 font-medium text-neutral-900 transition hover:bg-neutral-200">
        Entrar
      </button>
    </main>
  );
}
```

> Quando o usuário pedir login/banco de dados, use Supabase e **consulte a skill `supabase-postgres-best-practices` antes de escrever SQL**. Guarde `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no `.env`.

## Deploy

Cloudflare Pages: preset **Vite** (ou "None"), build `npm run build`, pasta de saída `dist`. Ver `references/deploy-cloudflare.md`.
