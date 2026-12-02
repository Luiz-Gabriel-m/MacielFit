# Colocar o projeto no ar — Cloudflare Pages

Use quando o usuário perguntar qualquer coisa do tipo: "como coloco no ar?", "como hospedo isso?", "como deixo online?", "como mostro pros meus clientes?", "como publico?", "quero mandar o link pra alguém ver". O vibe coder não vai falar "deploy" nem "hospedagem" — reconheça a intenção.

A recomendação padrão desta skill é **Cloudflare Pages** (gratuito pra começar, rápido, SSL automático, e faz deploy sozinho a cada `git push`).

Link do painel: **https://dash.cloudflare.com/?to=/:account/workers-and-pages**

## Como o Claude deve responder

Explique em passos simples, sem jargão. O caminho recomendado é conectar o repositório do GitHub — assim, toda vez que o projeto for atualizado (`git push`), o site atualiza sozinho.

Passo a passo pra passar ao usuário:

1. Suba o projeto pro GitHub (se ainda não subiu). É só criar um repositório e dar `git push`.
2. Entre em https://dash.cloudflare.com/?to=/:account/workers-and-pages e crie uma conta grátis (ou faça login).
3. Clique em **Create application** → **Pages** → **Connect to Git** e escolha o repositório do projeto.
4. Na configuração, selecione o preset da framework e confirme o comando de build e a pasta de saída (tabela abaixo).
5. Se o projeto usa Supabase ou outras chaves, adicione as variáveis de ambiente nessa mesma tela (os mesmos nomes que estão no `.env.example`). **Nunca** cole segredos no código — vão aqui.
6. Clique em **Save and Deploy**. Em pouco tempo o site fica no ar num endereço `.pages.dev`, que já dá pra mandar pros clientes.
7. (Opcional) Dá pra ligar um domínio próprio depois, em **Custom Domains**.

## Build command e pasta de saída por stack

| Stack | Framework preset | Build command | Pasta de saída |
|-------|------------------|---------------|----------------|
| Astro | Astro | `npm run build` | `dist` |
| React + Vite | Vite (ou "None") | `npm run build` | `dist` |
| Next.js | Next.js | `npm run build` | `.next` (o preset do Next cuida disso) |

> Next.js no Cloudflare usa o preset oficial; ao escolher "Next.js" na tela de configuração, o build e a saída já vêm certos. Se pedir adaptador, é o `@cloudflare/next-on-pages` — mas normalmente o preset resolve.

## Lembretes

- As variáveis de ambiente do `.env` **não** sobem pro Git; por isso precisam ser cadastradas no painel do Cloudflare separadamente.
- Depois do primeiro deploy, cada `git push` na branch principal republica o site automaticamente. Diga isso ao usuário — é o que torna a manutenção sem esforço.
- Se o usuário quiser só um link rápido sem GitHub, dá pra usar deploy por upload direto (drag-and-drop da pasta de saída no mesmo painel), mas o caminho com Git é o recomendado.
