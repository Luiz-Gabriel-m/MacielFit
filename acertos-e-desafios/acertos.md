# Acertos — MacielFit

Registro do que funcionou bem no desenvolvimento para replicarmos nas próximas entregas.

---

### [2026-12-07] Auditoria AppSec e hardening completo (HSTS, CSP, .gitignore, anti-spam e auditor automatizado)
- **Contexto:** Auditoria de segurança nos 5 pilares (AppSec).
- **Detalhes:** Confirmamos 0 vulnerabilidades em `npm audit --omit=dev` e arquitetura SPA pura sem rotas privadas/banco expostos. Blindamos `.gitignore` contra vazamento de `.env*` e chaves, criamos `.env.example`, adicionamos HSTS preload + CSP + `X-Frame-Options: DENY` + `Permissions-Policy` em `vercel.json`, validamos IDs de pixels por regex estrito, adicionamos sanitização + honeypot + throttle no formulário (`ContactSection.jsx`), padronizamos `rel="noopener noreferrer"` e criamos `npm run audit:security` + `seguranca-baseline.md`.
- **Aprendizado:** Mesmo projetos estáticos precisam de HSTS, CSP, proteção contra vazamento de `.env` no Git e sanitização/anti-spam nos formulários desde o início.
- **Status:** Validado

### [2026-12-05] Auditoria 10/10 de pré-entrega (WebP -89,8%, SEO/OG/JSON-LD, pixels pós-interação e CSS enxuto)
- **Contexto:** Auditoria completa de performance, SEO técnico, acessibilidade e limpeza de produção antes do go-live final.
- **Detalhes:** Convertemos todas as 5 imagens para WebP (4,23 MB -> 431 KB, -89,8%) + `og-macielfit.jpg` (1200x630), criamos `src/utils/deferredPixels.js` (disparo apenas após primeira interação real), adicionamos `canonical`, Open Graph, Twitter Card, Schema JSON-LD (`ExerciseGym`), `robots.txt`, `sitemap.xml`, `Cache-Control` na Vercel, `skip-link`, ARIA `tabpanel`, dimensões explícitas contra CLS, removemos ~45% de CSS morto + assets do template Vite e criamos o auditor automatizado `npm run audit:delivery`.
- **Aprendizado:** Manter `scripts/pre-delivery-audit.mjs` e `scripts/optimize-images.mjs` no projeto transforma boas práticas de produção em checagem automática repetível em segundos.
- **Status:** Validado

### [2026-12-02] Otimização completa para celular (Preloader, Hero, Treino 3D e formulários)
- **Contexto:** Ajuste focado em telas de celular (`360px–640px`, iOS e Android).
- **Detalhes:** Ajustamos proporções do Preloader (`STUDIO [HALTERE] MACIEL`) com `100dvh`, `viewport-fit=cover` e `safe-area-inset` + suporte nativo a swipe touch; liberamos o scroll vertical sobre o canvas 3D com `touch-action: pan-y` e câmera orbital mais aberta (`orbitRadius 4.45`, DPR <= `1.25`) em telas estreitas; removemos colisão de botões inferiores no Hero, aplicamos `font-size: 16px` nos inputs (sem zoom automático no iOS) e desativamos `Tilt3DCard` em telas touch.
- **Aprendizado:** Sempre testar a largura real de logos horizontais em `360px` e nunca usar `touch-action: none` em canvas 3D que ocupa grande parte da tela no mobile (use `pan-y` para girar na horizontal sem travar a rolagem da página).
- **Status:** Validado

### [2026-12-02] Cursor magnético GPU + efeitos sonoros sutis em Web Audio (zero lag)
- **Contexto:** Adição de animação que acompanha o mouse e som ao passar por botões, links, abas e cards (`src/utils/uiSounds.js`, `src/components/InteractiveFX.jsx`).
- **Detalhes:** Implementamos ponto dourado + anel verde-água com inércia suave (`translate3d` puro, interrompendo o `rAF` automaticamente quando o ponteiro para) e sintetizador Web Audio leve (hover em ações, hover em cards e clique tátil com cooldown anti-spam + botão discreto `Som UI / Mudo`).
- **Aprendizado:** Parar o loop `requestAnimationFrame` assim que o anel alcança o ponteiro mantém 0% de uso de CPU/GPU em repouso e preserva a fluidez conquistada.
- **Status:** Validado

### [2026-12-02] Otimização pesada de performance (fim do lag) + integração oficial do GitHub e Vercel
- **Contexto:** Usuário reportou travamentos/lag na rolagem e pediu para trazer o vídeo oficial do Hero e o preloader do repositório `Luiz-Gabriel-m/MacielFit`, mantendo todo o nosso projeto compatível com a Vercel (`macielfit-studio-eta.vercel.app`).
- **Detalhes:**
  - Eliminamos o recalc global no `:root` durante o scroll (barra de progresso agora manipula apenas `scaleX` direto via `ref`).
  - Removemos `filter` + `transform` no `<video>` ativo e adicionamos pausa automática via `IntersectionObserver` quando o Hero sai da tela.
  - Otimizamos `Exercise3DSection.jsx` com `React.lazy`, chunk dedicado `three-vendor`, pausa automática do loop WebGL fora da viewport/aba oculta, remoção do `PCFSoftShadowMap` 1024x1024 (substituído por sombra de contato 0 custo) e teto de `pixelRatio <= 1.5`.
  - Removemos `backdrop-filter: blur` empilhado em elementos roláveis e aplicamos throttle com `rAF` no `Tilt3DCard`.
  - Integramos `/videos/hero_video.mp4`, `/images/logo.png` e o preloader fiel `STUDIO [HALTERE] MACIEL` (`#076b77` + dourado) com `vercel.json` atualizado para Vite (`dist`).
- **Aprendizado:** Nunca atualizar variáveis CSS no `:root` em eventos de scroll nem rodar WebGL + vídeo HD + `backdrop-filter` simultaneamente sem pausa por visibilidade.
- **Status:** Validado

### [2026-12-02] Página clean com vídeo no Hero e aba interativa de Exercício em 3D (Three.js)
- **Contexto:** Refinamento solicitado pelo usuário para reduzir excesso de informação, colocar vídeo da academia no fundo do Hero e criar uma aba mostrando exercício sendo executado em 3D.
- **Detalhes:** Adicionamos vídeo real em loop (`public/gym-hero.mp4`) no Hero enxuto, reduzimos o excesso de seções/blocos e criamos `src/components/Exercise3DSection.jsx` com Three.js exibindo atleta 3D articulado executando Agachamento Livre, Supino Reto e Desenvolvimento em 360° interativo com destaque dos músculos ativados em verde-água/dourado.
- **Aprendizado:** Concentrar o 3D interativo em uma aba dedicada + vídeo no Hero deixa a página muito mais limpa, sofisticada e focada no que importa.
- **Status:** Validado

### [2026-12-02] Motor de elementos 3D reativos à rolagem sem dependências pesadas
- **Contexto:** Adição de profundidade, esculturas 3D de academia e microinterações na landing page (`src/hooks/useScrollMotion.js`, `src/components/Scroll3DStage.jsx`, `Tilt3DCard.jsx`, `Reveal3D.jsx`, `KineticMarquee.jsx`, `src/styles/motion3d.css`).
- **Detalhes:** Usamos um único listener `requestAnimationFrame` atualizando CSS custom properties (`--scroll-y` e `--scroll-progress`) no root, movimentando anilha olímpica 3D, haltere 3D, anéis giroscópicos 3D, cubo 3D, parallax do Hero, grade em perspectiva e barra de progresso sem re-renders do React.
- **Aprendizado:** Dirigir animações de rolagem por variáveis CSS + `transform-style: preserve-3d` entrega visual 3D impressionante a 60fps com bundle mínimo e respeito nativo a `prefers-reduced-motion`.
- **Status:** Validado

### [2026-12-02] Identidade fiel ao Instagram `@macielfitacademia` aplicada em todo o site
- **Contexto:** Análise dos 5 prints enviados pelo usuário em `assets/`.
- **Detalhes:** Recriamos a logo oficial `MACIELFIT ACADEMIA` em SVG vetorial (`MACIEL` amarelo-ouro + `FIT` verde-água/turquesa + arco duplo + `ACADEMIA` branco) em `BrandLogo.jsx` e `favicon.svg`, adotamos tipografia esportiva condensada (`Barlow Condensed`), atualizamos o endereço completo (`Rua São Francisco de Assis, 585`) e criamos a seção dedicada `MacielFit Runners` (troféu Maior Equipe no Festival de Inverno) + destaques dos Novos Equipamentos 2026 (R1 Fitness e ClimbMill).
- **Aprendizado:** Enviar prints reais do Instagram desbloqueou a fidelidade exata da marca (logo, tom de voz, conquistas e número do endereço).
- **Status:** Validado

### [2026-12-01] Dados reais da Maciel Fit Academia (Toledo - MG) integrados ao site
- **Contexto:** Pesquisa a partir do Instagram `@macielfitacademia`.
- **Detalhes:** Atualizamos `src/data/gymData.js`, `src/components/ContactSection.jsx` e `src/App.jsx` com endereço real (`Rua São Francisco de Assis, Toledo - MG`), horários oficiais, WhatsApp `(35) 99772-0709` com envio direto de mensagem pré-preenchida, link do Instagram, destaque de Treinamento Híbrido e parceria Wellhub (Gympass Basic).
- **Aprendizado:** Mesmo quando o Instagram restringe visualização direta do feed sem login, os dados públicos estruturados já personalizam boa parte do site; prints do feed e o arquivo da logo completam a fidelidade visual.
- **Status:** Validado

### [2026-12-01] Landing page completa da MacielFit em Azul & Dourado
- **Contexto:** Primeira versão funcional da página institucional da academia (`src/App.jsx`, `src/styles/tokens.css`, `src/components/`).
- **Detalhes:** Criamos sistema de design centralizado em tokens CSS (azul-marinho profundo + dourado metálico), preloader animado, explorador interativo de ambientes com imagens editoriais coesas e seleção de plano integrada ao formulário de aula experimental.
- **Aprendizado:** Separar dados em `src/data/gymData.js` e centralizar a marca em `BrandLogo.jsx` facilita muito trocar textos, preços, endereço e a logo oficial depois.
- **Status:** Validado

### [2026-12-01] Base leve e moderna com React 19 + Vite 8 + Oxlint
- **Contexto:** Setup inicial do projeto MacielFit.
- **Detalhes:** O projeto começa limpo, rápido e atualizado (React 19.3.1, Vite 8.4.0 e Oxlint 1.94.0 para lint ultrarrápido), sem dependências pesadas ou legadas.
- **Aprendizado:** Manter o projeto enxuto e adicionar dependências apenas conforme necessidade real de produto.
- **Status:** Validado

### [2026-12-01] Skills de projeto e diário de evolução configurados desde o início
- **Contexto:** Organização inicial do repositório.
- **Detalhes:** Criação das skills em `.agents/skills/` e da pasta `acertos-e-desafios/` logo no dia 1 para manter consistência entre sessões.
- **Aprendizado:** Documentar decisões e obstáculos cedo evita retrabalho e facilita onboarding e manutenção contínua.
- **Status:** Validado
