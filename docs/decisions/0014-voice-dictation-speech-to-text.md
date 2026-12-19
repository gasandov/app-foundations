# 0014. Voice dictation: speech to text

- **Date:** 2026-12-19
- **Status:** Accepted
- **Decided by:** gasandov (owner)

## Context
The owner added a requirement on 2026-12-19: a user can dictate a recipe aloud
instead of typing it, and the app builds a draft for review before saving. The
speech has to become text before the CHEF provider (0006) can extract the
recipe. The app runs on iOS, Android and web, and must stay free first.

## Options considered
1. **Cloud Whisper only** — record, upload, transcribe with Workers AI Whisper
   (0007). One path everywhere, no new library, free within the daily allowance
   shared with import (about 240 audio minutes a day); no live text.
2. **On-device only** — the platform's speech recognizer (iOS Speech, Android
   SpeechRecognizer, the browser's Web Speech API), e.g. through
   `expo-speech-recognition`. Free, live text while speaking, uses no
   allowance; a new library, and no support on Firefox web.
3. **Both, on-device first** — on-device where available, Whisper as the
   fallback. Best experience; the most code to build and test.

## Decision
Option 3, "Both, on-device first" (owner, 2026-12-19). Maximum recording
length: 5 minutes, kept in configuration. Voice dictation ships in milestone 4,
together with assisted import.

## Consequences
- Two transcription paths behind one interface, both feeding the same
  extraction and draft review. Tests cover the fallback choice.
- Falls back to Whisper when the device or browser has no recognizer (e.g.
  Firefox), when Spanish (es-MX) is not available, or when recognition fails.
- Some platform recognizers send audio to Apple or Google; prefer on-device
  mode where the platform offers it. Long dictations may need the recognizer
  restarted in segments to reach 5 minutes.
- The speech library is confirmed with the owner when the task is built.
- Only the Whisper path uploads audio, and it is deleted after transcription.
