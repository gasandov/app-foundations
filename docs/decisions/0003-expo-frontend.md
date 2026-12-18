# 0003. React Native with Expo for app frontends

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
Recipes (and future apps) must run on iPhone, Android and the web. The owner's preferred stacks were React Native or Solid.

## Options considered
1. **React Native with Expo** — one TypeScript codebase for iOS, Android and web with native screens; free to build and test on a phone.
2. **Solid + Capacitor** — Solid web app wrapped as mobile apps (web view); lighter on web, less native on phones.
3. **Solid, web only (PWA)** — simplest, fully free, no store apps.

## Decision
React Native with Expo.

## Consequences
Frontends are TypeScript + Expo. Publishing to stores costs extra (Apple US$99/year, Google US$25 once) and is optional for personal use; the web build and Expo development builds are free.
