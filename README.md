# Studio Maciel | Maciel Fit Academia

Landing page institucional da **Maciel Fit Academia** (Toledo - MG) construída em **React 19 + Vite 8 + Three.js**, com foco em performance, SEO técnico, acessibilidade e responsividade.

- **Produção:** https://macielfit-studio-eta.vercel.app
- **Endereço:** Rua São Francisco de Assis, 585 — Toledo, MG · CEP 37630-000
- **Instagram:** [@macielfitacademia](https://www.instagram.com/macielfitacademia/)

## Scripts

```bash
npm run dev             # Servidor de desenvolvimento Vite
npm run lint            # Verificação estática Oxlint
npm run build           # Build de produção em dist/
npm run preview         # Preview local do build de produção
npm run audit:delivery  # Auditoria automatizada do checklist de 10 pontos
```

## Pixels de Rastreamento (Pós-Interação)

Os scripts de terceiros (GA4, Google Ads, Meta Pixel e Microsoft Clarity) são carregados exclusivamente após a primeira interação real do usuário (`pointerdown`, `keydown`, `scroll` ou `touchstart`) em `src/utils/deferredPixels.js`. Configure os IDs via variáveis de ambiente na Vercel:

```env
VITE_GA4_ID=G-XXXXXXXXXX
VITE_GOOGLE_ADS_ID=AW-XXXXXXXXXX
VITE_META_PIXEL_ID=000000000000000
VITE_CLARITY_ID=xxxxxxxxxx
```
