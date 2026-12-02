# .gitignore e .env — obrigatório em todo projeto

O Claude Code por padrão **não** cria esses arquivos ao fazer scaffold. Nesta skill isso é obrigatório: logo depois de criar o projeto, crie os três arquivos abaixo. Isso evita dois problemas clássicos do vibe coder: subir `node_modules` gigante pro Git e — pior — vazar chaves secretas (`.env`) num repositório público.

## Regras que nunca mudam

1. O arquivo `.env` (com valores reais) **NUNCA** entra no Git. Ele fica no `.gitignore`.
2. Sempre existe um `.env.example` versionado, com as chaves presentes mas **sem valores** — é o mapa do que o usuário precisa preencher.
3. Se o projeto vai usar Supabase, já deixe as chaves do Supabase no `.env` e no `.env.example`.

## Passos

1. Crie o `.gitignore` (conteúdo por stack abaixo).
2. Crie o `.env.example` com as chaves em branco.
3. Crie o `.env` copiando o `.env.example` (`cp .env.example .env`) para o usuário preencher.
4. Diga ao usuário, em uma linha, que as chaves secretas vão no `.env` e que esse arquivo não sobe pro Git.

---

## Astro

`.gitignore`:

```gitignore
# dependencias
node_modules/

# build
dist/
.astro/

# ambiente (NUNCA commitar o .env real)
.env
.env.production
.env*.local

# sistema
.DS_Store
*.log
```

## React + Vite

`.gitignore`:

```gitignore
# dependencias
node_modules/

# build
dist/
dist-ssr/

# ambiente (NUNCA commitar o .env real)
.env
.env.production
.env*.local

# sistema
.DS_Store
*.log
```

> Em Vite, variáveis expostas ao navegador precisam do prefixo `VITE_` (ex.: `VITE_SUPABASE_URL`).

## Next.js

`.gitignore` (o `create-next-app` já gera um bom `.gitignore`; garanta que estas linhas estão nele):

```gitignore
# dependencias
node_modules/

# build
.next/
out/

# ambiente (NUNCA commitar o .env real)
.env
.env*.local

# sistema
.DS_Store
*.log
```

> Em Next.js, variáveis expostas ao navegador precisam do prefixo `NEXT_PUBLIC_` (ex.: `NEXT_PUBLIC_SUPABASE_URL`).

---

## .env.example (quando o projeto usa Supabase)

Ajuste o prefixo conforme a stack (`VITE_` para Vite, `NEXT_PUBLIC_` para Next, sem prefixo para uso só no servidor).

Exemplo para **Vite**:

```dotenv
# Supabase — pegue em: Project Settings > API no painel do Supabase
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Exemplo para **Next.js**:

```dotenv
# Supabase — pegue em: Project Settings > API no painel do Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Se o projeto **não** usa banco ainda, crie um `.env.example` vazio com um comentário:

```dotenv
# Coloque aqui suas chaves e segredos. Este arquivo (.env) nunca sobe pro Git.
```
