# 0004. Cloudflare (Workers + D1 + R2) as the backend

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
Apps need a database, file storage, server functions (AI agent, recipe import) and sign-in, on free tiers, with room for many future apps.

## Options considered
1. **Cloudflare** — Workers (100k requests/day, 10 ms CPU per request), D1 SQLite (5 GB, 10 databases), R2 files (10 GB, free egress), web hosting; never paused. No built-in sign-in.
2. **Supabase** — Postgres, built-in sign-in, storage, functions; 2 free projects, ~500 MB, pauses after a week unused.
3. **Firebase** — NoSQL; server functions need the pay-as-you-go plan.
4. Also reviewed: Convex (0.5 GB, auth included, vendor-specific), Neon (Postgres only, needs separate server code), Appwrite (2 free projects).

## Decision
Cloudflare.

## Consequences
Database is SQLite (D1): keep queries portable. Sign-in is added with a library (see the Recipes spec open decisions). Heavy CPU work (e.g. audio transcription) must run in an external or Cloudflare AI service, not inside a Worker.
