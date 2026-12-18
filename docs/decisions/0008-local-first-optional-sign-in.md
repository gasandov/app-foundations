# 0008. Local-first data, sign-in only for sync

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
The owner dislikes apps that force sign-up before use. Accounts should only be needed to sync recipes across devices.

## Decision
Recetas stores all data on the device and works fully without an account. Signing in (0005) is optional and only turns on sync with the Cloudflare backend. On first sign-in, local data is uploaded and linked to the account. Signing out keeps local data.

## Consequences
- Every record needs a client-generated UUID and `updated_at`; sync resolves conflicts per record by most recent change.
- We need an on-device database for iOS, Android and web, and a sync method (open decision in the spec).
- Server features (CHEF, import) are open to guests with a daily limit per device and Cloudflare Turnstile bot checks.
- Uninstalling the app without signing in loses the data; the app should say so in Ajustes.
