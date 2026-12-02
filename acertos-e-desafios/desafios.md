# Desafios — MacielFit

Registro de obstáculos, pendências, bugs encontrados e soluções aplicadas.

---

### [2026-12-02] Preloader cortando nas laterais e scroll preso no 3D em telas de celular
- **Contexto:** Revisão mobile (`360px–430px`) do Preloader e das seções do site.
- **Causa:** `.intro-brand-row` com `flex-wrap: nowrap` e `font-size >= 2.1rem` ultrapassava 360px de largura; `#intro-screen` usava `100vh` (cortando com a barra do navegador mobile); `.exercise3d-canvas` tinha `touch-action: none` (travando o scroll vertical ao deslizar o dedo sobre o 3D) e câmera fixa próxima demais para telas retrato.
- **Ação / Aprendizado:** Redimensionamos a tipografia e o haltere do preloader abaixo de `640px` com `100dvh` + `safe-area`, mudamos o canvas 3D para `touch-action: pan-y` com câmera adaptativa (`orbitRadius 4.45` e `fov 42` em mobile) e ajustamos espaçamentos, CTAs full-width e inputs `16px`.
- **Status:** Resolvido

### [2026-12-02] Lag / travamento na rolagem com vídeo + Three.js + variáveis CSS no `:root`
- **Contexto:** Teste no preview após adicionar o vídeo no Hero e o visualizador Three.js.
- **Causa:** 4 gargalos simultâneos na GPU/compositor: (1) atualizar `--scroll-y` no `:root` a cada frame forçava recálculo de estilo no DOM inteiro; (2) aplicar CSS `filter` + `transform` sobre `<video>` tocando forçava recomposição contínua do vídeo; (3) Three.js rodava `requestAnimationFrame` com `shadowMap` 1024x1024 100% do tempo mesmo fora da tela; (4) `backdrop-filter: blur` em vários elementos durante o scroll.
- **Ação / Aprendizado:** Isolamos a barra de progresso via `ref`, removemos `filter`/`transform` do vídeo, pausamos vídeo e Three.js automaticamente fora da viewport via `IntersectionObserver`, removemos `shadowMap` em favor de sombra de contato leve, tiramos `backdrop-filter` dos cards e separamos `three` em chunk lazy (`three-vendor`).
- **Status:** Resolvido

### [2026-12-02] `vercel.json` do GitHub antigo apontava `outputDirectory: "."` (estático)
- **Contexto:** Preparação para publicar o novo projeto React + Vite na mesma URL da Vercel (`macielfit-studio-eta.vercel.app`).
- **Causa:** O repositório anterior no GitHub era HTML/CSS/JS estático puro sem build, então `vercel.json` tinha `"outputDirectory": "."`.
- **Ação / Aprendizado:** Atualizamos `vercel.json` com `"framework": "vite"`, `"buildCommand": "npm run build"` e `"outputDirectory": "dist"` para garantir deploy automático sem quebrar o link em produção.
- **Status:** Resolvido

### [2026-12-01] Logo oficial e fotos reais da academia ainda não estão na pasta
- **Contexto:** O usuário mencionou a logo do preloader em azul e dourado, mas não havia arquivo de logo nem fotos reais no repositório atual.
- **Causa:** O workspace foi iniciado do template limpo, sem os assets originais da marca.
- **Ação / Aprendizado:** Com os 5 prints do `@macielfitacademia` enviados em `assets/`, recriamos a logo oficial `MACIELFIT ACADEMIA` em SVG vetorial fiel (`src/components/BrandLogo.jsx` e `public/favicon.svg`). Para a galeria, mantemos fotos editoriais limpas até o usuário querer enviar fotos originais sem interface do Instagram.
- **Status:** Em acompanhamento (logo vetorial fiel pronta; fotos reais originais opcionais)

### [2026-12-01] `npm.ps1` bloqueado pela política de execução do PowerShell no Windows
- **Contexto:** Execução inicial de `npm run lint` e `npm run dev` no PowerShell.
- **Causa:** A ExecutionPolicy do Windows bloqueia scripts `.ps1` (`C:\Program Files\nodejs\npm.ps1`).
- **Ação / Aprendizado:** Usar `npm.cmd` (ex.: `npm.cmd run dev`, `npm.cmd run lint`, `npm.cmd run build`) em comandos PowerShell. Já registrado nas skills do projeto para evitar o erro novamente.
- **Status:** Resolvido

### [2026-12-01] Escopo funcional e identidade do produto ainda não documentados
- **Contexto:** Análise inicial do repositório.
- **Causa:** O projeto está no template inicial (`src/App.jsx` apenas com o título `"MacielFit"`), sem README de produto, briefing ou backlog definido.
- **Ação / Próximo passo:** Definido com o usuário: Landing page institucional da academia MacielFit em azul e dourado com foco em apresentar a estrutura, modalidades, planos e captação de aula experimental.
- **Status:** Resolvido

### [2026-12-01] Metadados temporários no `index.html`
- **Contexto:** Leitura de `index.html`.
- **Causa:** O arquivo ainda possui `lang="en"` e `<title>carcara-scaffold-tmp</title>` vindos do scaffold.
- **Ação / Próximo passo:** Atualizado para `lang="pt-BR"`, `<title>MacielFit — Academia de Alta Performance</title>` e favicon azul/dourado.
- **Status:** Resolvido

### [2026-12-01] Repositório Git ainda não inicializado
- **Contexto:** Verificação do controle de versão na raiz do workspace.
- **Causa:** Não há pasta `.git` criada ainda em `MacielFit`.
- **Ação / Próximo passo:** Repositório conectado ao remoto oficial `https://github.com/Luiz-Gabriel-m/MacielFit.git`, com branch de backup preservando a versão estática anterior antes do novo commit em `main`.
- **Status:** Resolvido
