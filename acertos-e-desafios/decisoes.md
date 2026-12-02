# Decisões Técnicas e de Produto — MacielFit

Registro objetivo das escolhas feitas ao longo do desenvolvimento.

---

### [2026-12-02] Mesclagem com GitHub oficial (Vídeo Hero + Preloader + Deploy Vercel + Backup)
- **Contexto:** Integração do projeto React 19 + Vite 8 ao repositório oficial `https://github.com/Luiz-Gabriel-m/MacielFit.git` ligado à Vercel (`https://macielfit-studio-eta.vercel.app`).
- **Decisão:** Adotar o vídeo oficial `public/videos/hero_video.mp4`, o logo `public/images/logo.png` e o preloader interativo `STUDIO [HALTERE] MACIEL` (`#076b77` + dourado) do GitHub, configurar `vercel.json` para Vite (`dist`), manter backup da versão anterior em branch `backup/site-estatico-anterior` + arquivo `.bundle` local, e aplicar otimizações de performance 60fps.
- **Motivo:** Preserva a identidade/vídeo já validados no link em produção, garante histórico recuperável com segurança e entrega a nova experiência limpa e fluida no mesmo domínio Vercel.
- **Status:** Ativa

### [2026-12-02] Direção editorial clean + Hero em vídeo + Visualizador de Exercícios 3D com Three.js
- **Contexto:** Feedback do usuário pedindo página mais clean (menos texto/blocos no Hero), vídeo de fundo da academia no Hero e aba dedicada de exercício sendo executado em 3D.
- **Decisão:** Adotar `three` apenas para o palco interativo `Exercise3DSection.jsx` (3 exercícios articulados com câmera orbital 360°), servir `public/gym-hero.mp4` no Hero com `poster` editorial, e enxugar a página para 5 seções essenciais (`Nosso Espaço`, `Treino 3D`, `Runners`, `Planos`, `Contato`).
- **Motivo:** Muito mais respiro visual, leitura imediata e impacto real tanto no vídeo de abertura quanto na simulação 3D interativa.
- **Status:** Ativa

### [2026-12-02] Elementos 3D de rolagem em CSS 3D GPU + rAF (sem Three.js pesado)
- **Contexto:** Pedido de elementos 3D reativos à rolagem e efeitos interativos na landing page.
- **Decisão:** Implementar esculturas 3D em `preserve-3d` (anilha olímpica, haltere, anéis giroscópicos e cubo) dirigidas por `--scroll-progress` via `requestAnimationFrame`, somadas a cards com tilt 3D especular (`Tilt3DCard`), entradas em perspectiva (`Reveal3D`) e faixa cinética (`KineticMarquee`).
- **Motivo:** Mantém o carregamento ultrarrápido (~80 kB gzip) e 60fps constantes inclusive em celulares, sem aumentar o bundle em centenas de kilobytes com bibliotecas WebGL pesadas.
- **Status:** Ativa

### [2026-12-02] Identidade fiel ao Instagram `@macielfitacademia` (Escuro Atlético + Verde-Água + Amarelo-Ouro + Barlow Condensed)
- **Contexto:** Prints oficiais do perfil e feed da Maciel Fit Academia analisados em `assets/`.
- **Decisão:** Adotar logo vetorial fiel (`MACIEL` amarelo-ouro + `FIT` verde-água/turquesa + arco duplo + `ACADEMIA` branco), tipografia display condensada (`Barlow Condensed`), tarjas em verde-água e conteúdo autêntico da academia (Rua São Francisco de Assis, 585, Novos Equipamentos 2026, grupo MacielFit Runners e Wellhub Basic).
- **Motivo:** Máxima coerência entre o site institucional, o Instagram oficial da academia e o ecossistema Clínica Maciel.
- **Status:** Ativa

### [2026-12-01] Identidade visual atualizada para Verde-Água & Dourado Metálico
- **Contexto:** Refinamento visual solicitado pelo usuário.
- **Decisão:** Migrar toda a paleta para verde-água profundo (`#041517` / `#072225` / `#0f3d42` com destaques `#38cfc6` / `#7beae2`) combinado com dourado metálico (`#f6dc8d` / `#d4a337` / `#b0811e`), atualizando tokens, preloader, logo, favicon e as 4 fotografias editoriais da academia.
- **Motivo:** Alinhamento fiel à identidade desejada para a MacielFit com visual exclusivo, harmônico e sofisticado.
- **Status:** Ativa

### [2026-12-01] Identidade visual Azul-Marinho & Dourado Metálico com CSS Tokens
- **Contexto:** Direcionamento do usuário para landing page da academia MacielFit.
- **Decisão:** Adotar paleta dark-navy (`#050d1c` / `#09162e` / `#0f2247`) combinada com dourado metálico (`#f6dc8d` / `#d4a337` / `#b0811e`), tipografia `Montserrat` + `Plus Jakarta Sans`, e componentes modulares sem bibliotecas pesadas de UI.
- **Motivo:** Visual premium de alto impacto, excelente contraste, carregamento leve e total flexibilidade para futuras personalizações.
- **Status:** Substituída pela paleta Verde-Água & Dourado

### [2026-12-01] Skills do agente armazenadas em `.agents/skills/`
- **Contexto:** Padronização do fluxo de desenvolvimento assistido no Antigravity.
- **Decisão:** Criar skills versionáveis em `.agents/skills/` (`macielfit-dev-workflow`, `ui-ux-fitness-design`, `acertos-e-desafios-log`, `quality-and-preview-check`).
- **Motivo:** Descoberta automática pelo Antigravity no workspace e fácil compartilhamento via Git.
- **Status:** Ativa

### [2026-12-01] Stack inicial mantida em React 19 + Vite 8 + Oxlint (JS)
- **Contexto:** Avaliação inicial do `package.json`.
- **Decisão:** Manter a stack atual até definirmos os requisitos do MVP (estilização, roteamento, banco de dados/backend e eventual migração para TypeScript).
- **Motivo:** Evitar over-engineering antes de validar o escopo com o usuário.
- **Status:** Ativa
