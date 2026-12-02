---
name: macielfit-dev-workflow
description: >-
  Use this skill when building features, refactoring components, or organizing files
  in the MacielFit React 19 + Vite 8 + Oxlint project.
---

# MacielFit Development Workflow

Standard workflow and project conventions for developing **MacielFit**.

## Stack & Commands

- **Framework:** React 19 (`src/main.jsx`, `src/App.jsx`)
- **Bundler / Dev Server:** Vite 8 (`vite.config.js`)
- **Linter:** Oxlint (`.oxlintrc.json`)
- **Dev server:** `npm.cmd run dev` (use `npm.cmd` on Windows PowerShell to avoid `.ps1` ExecutionPolicy blocks)
- **Lint:** `npm.cmd run lint`
- **Production build:** `npm.cmd run build`
- **Preview production build:** `npm.cmd run preview`

## Recommended Folder Structure (as the app grows)

```text
src/
├── assets/        # Images, icons, static media
├── components/    # Reusable UI components
├── pages/         # Route/screen-level views
├── hooks/         # Custom React hooks
├── services/      # API calls, storage, external integrations
├── data/          # Mock data, constants, domain catalogs
├── styles/        # Design tokens, global styles, utilities
├── App.jsx
└── main.jsx
```

## Implementation Steps

1. Check `acertos-e-desafios/decisoes.md` and `acertos-e-desafios/desafios.md` before introducing new patterns or dependencies to avoid repeating past issues.
2. Keep components focused, small, and single-responsibility. Export one main component per file so `react/only-export-components` (Oxlint) stays clean.
3. Follow React 19 hooks rules strictly (`react/rules-of-hooks` is set to `error` in `.oxlintrc.json`).
4. Prefer semantic HTML (`header`, `nav`, `main`, `section`, `article`, `button`) and accessible labels in Portuguese (`pt-BR`) for user-facing UI.
5. After changes, run verification:
   - `npm run lint`
   - `npm run build`
6. When completing a meaningful milestone or solving a tricky issue, log it in `acertos-e-desafios/` using the `acertos-e-desafios-log` skill.
