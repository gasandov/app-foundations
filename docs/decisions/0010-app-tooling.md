# 0010. App tooling for Expo apps

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
Before scaffolding the Recipes app (and future Expo apps in this monorepo), the owner chose the supporting tools. All are free and open source.

## Options considered
For UI, gluestack-ui v5, React Native Paper, Tamagui v2 and React Native Reusables were compared; gluestack-ui and Tamagui in depth. For the rest, Expo's standard choices were proposed.

## Decision
- **Workspaces:** pnpm workspaces.
- **Navigation:** Expo Router.
- **UI components:** gluestack-ui v5 (components copied into the repo via its CLI), styled with **Uniwind** (stable; NativeWind 5 was still a release candidate).
- **Animations:** Reanimated.
- **Tests:** Jest with `jest-expo`.
- **Lint and format:** ESLint (Expo config) + Prettier.
- **Spanish strings:** one typed module per app (`src/i18n/es.ts`), no translation library.

## Consequences
Tailwind-style classes are the styling language across apps. gluestack components live in our code, so upgrades are re-copies through its CLI. Revisit NativeWind if Uniwind support in gluestack lags.
