# Baseline de Segurança (AppSec — 5 Pilares) — MacielFit

Documento de controle de segurança do **MacielFit** (`https://macielfit-studio-eta.vercel.app`).

## Arquitetura Atual (2026-12-07)
- **Frontend SPA estático (React 19 + Vite 8)** servido via HTTPS/TLS na Vercel.
- **Sem backend próprio, sem login e sem banco de dados** no repositório atual.
- **Verificação automatizada:** execute `npm run audit:security` + `npm audit --omit=dev`.

## Controles Ativos Hoje
1. **Proteção de segredos:** `.gitignore` bloqueia `.env`, `.env.*`, `*.pem`, `*.key`, `*.p12`, `*.pfx`; `.env.example` documenta apenas variáveis públicas `VITE_*`.
2. **Transporte & Browser Hardening (`vercel.json`):** `Strict-Transport-Security` (2 anos + `includeSubDomains; preload`), `Content-Security-Policy` com `frame-ancestors 'none'` e `upgrade-insecure-requests`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy`.
3. **Anti-abuso & sanitização de entrada:** `ContactSection.jsx` aplica limite de tamanho, validação de telefone, sanitização contra caracteres de controle/tags, campo honeypot oculto e throttle de 3 envios/minuto; dados ficam apenas em memória efêmera (sem `localStorage`).
4. **Injeção segura de scripts:** `deferredPixels.js` valida todos os IDs por regex estrito antes de montar URLs externas.
5. **Links externos & DOM seguro:** 100% dos links `target="_blank"` usam `rel="noopener noreferrer"` e zero usos de `dangerouslySetInnerHTML`, `innerHTML` ou `eval`.

---

## Requisitos Obrigatórios ao Introduzir Backend / Portal do Aluno / Banco de Dados
Quando o projeto evoluir para incluir API, autenticação ou banco (ex.: Supabase/PostgreSQL):

1. **Autenticação & Autorização (Pilar 1):** Middleware de verificação de JWT/sessão `HttpOnly; Secure; SameSite=Lax` em todas as rotas privadas + checagem explícita de ownership (`resource.userId === authUser.id`) ou role (`admin`/`trainer`) para prevenir IDOR.
2. **Hashing de Senhas (Pilar 2):** Usar exclusivamente `Argon2id` ou `bcrypt` (cost `>= 12`), nunca MD5/SHA1/texto puro, e sempre omitir `password_hash` nos `SELECT`/serializadores de resposta.
3. **Rate Limiting Server-Side (Pilar 3):** Limitar por IP + conta em `/login`, `/register`, `/forgot-password` e OTP (ex.: 5 tentativas / 15 min retornando HTTP `429 Too Many Requests` + `Retry-After`) via Redis/Upstash ou middleware dedicado.
4. **Row-Level Security no Banco (Pilar 4):** Ativar `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` em 100% das tabelas PostgreSQL/Supabase com políticas explícitas `SELECT`, `INSERT`, `UPDATE`, `DELETE` vinculadas a `auth.uid() = user_id` (sem usar `service_role` no cliente).
5. **Criptografia de Dados Sensíveis (Pilar 5):** Criptografar PII sensível em repouso com **AES-256-GCM** (chave de 32 bytes em KMS/env server-side, nunca em `VITE_*`) ou `pgcrypto`, com rotação de chaves e TLS obrigatório em trânsito.
