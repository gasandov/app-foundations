# 0006. Two switchable AI providers for CHEF

- **Date:** 2026-12-18
- **Status:** Accepted
- **Decided by:** owner

## Context
CHEF (menu generation and cooking Q&A) needs a language model at low cost.

## Options considered
1. **Claude Haiku 5.5** — about US$0.10/month for personal use (US$0.10 / US$0.50 per million input/output tokens).
2. **Claude Sonnet 5.5** — about US$0.50–1/month.
3. **Claude Opus 5.5** — about US$1–2/month.
4. **Cloudflare Workers AI** (e.g. Llama 3.3 70B) — free within 10,000 Neurons/day (~48k output tokens), weaker Spanish.

## Decision
Both Claude Haiku 5.5 and Cloudflare Workers AI, behind one provider interface, switchable by the owner, so both can be tried and one dropped later.

## Consequences
CHEF code must not depend on one vendor's API shape. Claude needs a Claude Console account with prepaid credit; its key lives in Worker secrets. Workers AI's free allowance is shared with transcription if Whisper is chosen.
