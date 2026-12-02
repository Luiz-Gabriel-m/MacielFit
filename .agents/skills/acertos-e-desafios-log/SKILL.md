---
name: acertos-e-desafios-log
description: >-
  Use this skill whenever completing a feature, fixing a bug, overcoming a blocker,
  or making an architectural decision in MacielFit so wins and challenges are recorded
  in the acertos-e-desafios/ folder.
---

# Registro de Acertos e Desafios (MacielFit)

Procedure to maintain continuous learning and project memory inside `acertos-e-desafios/`.

## Folder Files

- `acertos-e-desafios/acertos.md`: What worked well, validated practices, productivity wins.
- `acertos-e-desafios/desafios.md`: Bugs, blockers, technical pitfalls, root causes, and solutions.
- `acertos-e-desafios/decisoes.md`: Key technical and product decisions (lightweight ADRs).

## When to Update

- **Acerto:** A pattern, library choice, UI component, or workflow that solved a problem cleanly and should be repeated.
- **Desafio:** A bug, config snag, UX issue, or architectural roadblock that took effort to resolve or still needs attention.
- **Decisão:** Choosing a styling approach, state management tool, backend/auth provider, routing library, or major feature scope.

## Entry Format

Append new entries at the top of the corresponding section (most recent first) using:

```markdown
### [YYYY-MM-DD] Título curto e objetivo
- **Contexto:** Onde/quando aconteceu.
- **Detalhes / Causa:** O que funcionou ou o que gerou o problema.
- **Ação / Aprendizado:** O que replicar ou evitar daqui para frente.
- **Status:** Resolvido | Em acompanhamento | Aberto
```

## Validation

- Confirm the entry is concise (3–6 lines), objective, and links to affected files when relevant.
- Never delete historical entries; update their status instead so the evolution of MacielFit stays traceable.
