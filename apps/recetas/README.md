# Recetas

Spanish-language recipes, weekly menu and grocery list app. Rules: [CLAUDE.md](CLAUDE.md). Spec: [docs/specs/recetas-v1.md](../../docs/specs/recetas-v1.md).

## Run it

From the repository root:

```bash
pnpm install
pnpm --filter @app-foundations/recetas start   # then press w for web, or scan the QR code with Expo Go
```

## Checks

```bash
pnpm lint && pnpm typecheck && pnpm test
```

## Layout

- `src/app/` — screens (Expo Router; each file is a route).
- `src/components/ui/` — gluestack-ui components, added with `npx gluestack-ui add <name> --path src/components/ui`.
- `src/i18n/es.ts` — every user-facing string, in Spanish.
