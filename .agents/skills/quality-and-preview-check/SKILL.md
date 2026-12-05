---
name: quality-and-preview-check
description: >-
  Use this skill before finishing a coding task in MacielFit to run Oxlint, verify the
  Vite production build, and confirm the local preview server is healthy.
---

# Quality & Preview Verification (MacielFit)

Run this checklist before delivering changes to the user.

## Verification Steps

1. **Lint Check:**
   ```bash
   npm.cmd run lint
   ```
   Resolve all errors and review warnings from Oxlint (`.oxlintrc.json`).

2. **Build Check:**
   ```bash
   npm.cmd run build
   ```
   Confirm Vite bundles cleanly with zero unresolved imports or syntax errors.

3. **10-Point Pre-Delivery Audit:**
   ```bash
   npm.cmd run audit:delivery
   ```
   Verify a `10/10` score (deferred pixels, WebP + lazy loading, CLS dimensions, canonical/OG/Twitter/JSON-LD, responsiveness, zero leftovers, accessibility & cache headers).

4. **Dev Preview Check:**
   - Check if a Vite dev server is already running for the project (Vite 8 uses `vite:command-lock`; the active instance may already be serving on `http://localhost:8080/` or `http://localhost:5173/`).
   - Start with `npm.cmd run dev` only if no instance is active, verify HTTP 200, and share the active URL clearly.

4. **Quick Sanity Review:**
   - Check that no unintended temporary files were left behind.
   - Confirm `index.html` and `src/` changes render without runtime errors.
