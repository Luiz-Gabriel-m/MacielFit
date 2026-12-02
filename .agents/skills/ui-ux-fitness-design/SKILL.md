---
name: ui-ux-fitness-design
description: >-
  Use this skill when designing pages, layouts, design tokens, or UI components for
  MacielFit to ensure a cohesive, responsive, high-impact fitness web experience.
---

# UI/UX Fitness Design Guidelines (MacielFit)

Guidelines for creating clean, energetic, mobile-first interfaces for **MacielFit**.

## Core Principles

1. **Mobile-First & Responsive:** Fitness users frequently access plans, workouts, and progress on phones. Design layouts starting from `360px–430px` viewports and scale smoothly to tablet and desktop (`768px`, `1024px`, `1280px+`).
2. **Design Tokens First:** Centralize colors, spacing, typography, border radius, and shadows as CSS custom properties (`:root` in `src/styles/tokens.css` or `src/index.css`) instead of hardcoding values inline.
3. **Strong Visual Hierarchy:**
   - Clear primary action per screen/section (e.g., começar treino, agendar avaliação, ver plano).
   - High contrast ratios (WCAG AA minimum) on both dark and light surfaces.
   - Generous whitespace and readable line heights for metrics, reps, sets, and schedules.
4. **Performance & Clarity:**
   - Keep animations purposeful and lightweight (`transform`, `opacity`).
   - Respect `prefers-reduced-motion`.
   - Avoid clutter: surface key metrics (progress, streaks, next session, goals) cleanly.

## Pre-Delivery Visual Checklist

- [ ] No horizontal overflow on mobile (`375px`) or desktop (`1280px+`).
- [ ] All interactive elements have clear `:hover`, `:focus-visible`, and `:active` states.
- [ ] Typography hierarchy is consistent (`h1` > `h2` > `h3` > body > caption).
- [ ] Copy is natural, direct, and in Brazilian Portuguese (`pt-BR`).
- [ ] Page `<title>` and `lang="pt-BR"` in `index.html` reflect MacielFit.
