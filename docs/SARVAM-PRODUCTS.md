# Sarvam products in Sarvam Code — integration reference

Every Sarvam product this app uses, with the exact request shape. This is the file the
hackathon judges (and the leaderboard repo scanner) can verify against the code.

Base URL: `https://api.sarvam.ai`
Auth: `api-subscription-key: <key>` on every call (the key lives only in the user's phone:
`~/.antigem_bridge/opencode/sarvam_api_key`, written by the `sarvam_set_api_key` tool or
Settings → OpenCode → Providers → Sarvam AI).

## 1. Sarvam 105B Conversations — the chat model

- **Model ID:** `sarvam-105b-conversations` (32K context, no reasoning — dialogue-tuned)
- **Endpoint:** `POST /v2/chat/completions` (OpenAI-compatible; registered with OpenCode as
  the *Sarvam Code* provider by `agy_ide_bridge/pkg/opencode/sarvam_models.go`)
- **Used for:** every agent reply, voice chat, teams, Jarvis
- **Code:** `extensions/sarvam-tools/worker.js` (`sarvam_chat`), `agy_ide_bridge/pkg/opencode/providers.go` (`cfg["model"]`), `agy_ide_bridge/pkg/opencode/sarvam_agents.go` (agent presets)
- **Error contract:** 403 bad/missing key · 402 empty credits · 429 rate limit (surfaced as the API's own message)

## 2. Sarvam Prism — structured decisions

- **Model IDs:** `sarvam-prism` (default), `clef`
- **Endpoint:** `POST /v2/systemone`
- **Tool:** `sarvam_decide(state, questions)` — noul / choice / score questions
- **Code:** `extensions/sarvam-tools/worker.js`

## 3. Saaras — speech-to-text

- **Model ID:** `saaras:v4` (22 Indian languages + English, auto-detect)
- **Endpoint:** `POST /speech-to-text` (multipart: file + model + mode)
- **Tool:** `sarvam_stt(audio_path ≤ 30 s)` — voice chat input and agent audio queries
- **Code:** `extensions/sarvam-tools/worker.js`

## 4. Bulbul — text-to-speech

- **Model ID:** `bulbul:v4-flash` (200+ persona voices)
- **Endpoint:** `POST /text-to-speech`
- **Tool:** `sarvam_tts(text, language_code, speaker?)` → saves WAV under `~/sarvam-audio/`
- **Code:** `extensions/sarvam-tools/worker.js`

## 5. Dictate — clean dictation

- **Endpoints:** `POST /v2/dictate` (≤ 30 s), `POST /v2/dictate/jobs` (≤ 1 h, polled via `GET /v2/dictate/jobs/{id}`)
- **Tools:** `sarvam_dictate`, `sarvam_dictate_job`
- **Code:** `extensions/sarvam-tools/worker.js`

## 6. Mayura / Sarvam Translate

- **Model ID:** `mayura:v1` (11 languages, `auto` source)
- **Endpoint:** `POST /translate`
- **Tool:** `sarvam_translate(input, target_language_code, source_language_code?, mode?)`
- **Code:** `extensions/sarvam-tools/worker.js`

## 7. Document AI — Sarvam Vision

- **Model ID:** `sarvam-vision-v1`
- **Endpoints:** `POST /doc-ai/v1/job/{parse,extract}` → status → results (job pattern)
- **Tool:** `sarvam_document(file_path, action)`
- **Code:** `extensions/sarvam-tools/worker.js`

## 8. Content Studio — dubbing and voice cloning

- **Endpoints:** dubbing jobs API; voice-clone API
- **Tools:** `sarvam_dub(file_path, target_languages)`, `sarvam_voice_clone(action: create|list)`
- **Code:** `extensions/sarvam-tools/worker.js`

## 9. Voice Agents (Samvaad)

- **Endpoint:** Voice Agents API (`apps.sarvam.ai`), workspace key in a separate store
- **Tool:** `sarvam_voice_agents(action, org_id?)`
- **Code:** `extensions/sarvam-tools/worker.js`

## 10. Cowork — Managed Agents

- **Endpoint:** Managed Agents API (`chat.sarvamclaw.sarvam.ai`, its own auth headers)
- **Tool:** `sarvam_agent(action: list|create|chat)`
- **Code:** `extensions/sarvam-tools/worker.js`

## 11. Embeddings

- **Model ID:** `embeddinggemma-2` (768-dim)
- **Endpoint:** `POST /v2/embeddings`
- **Tool:** `sarvam_embeddings(input, model?, save?)` — embed queries and texts for semantic search over notes, files or chat history
- **Code:** `extensions/sarvam-tools/worker.js`

## Tool catalogue

All 14 tools are declared in `extensions/sarvam-tools/manifest.json` (MCP schema) and
implemented in `extensions/sarvam-tools/worker.js` (MV3 service worker) — 15 tools:

`sarvam_status` · `sarvam_set_api_key` · `sarvam_chat` · `sarvam_decide` · `sarvam_translate` ·
`sarvam_tts` · `sarvam_stt` · `sarvam_dictate` · `sarvam_dictate_job` · `sarvam_document` ·
`sarvam_dub` · `sarvam_voice_clone` · `sarvam_agent` · `sarvam_voice_agents` · `sarvam_embeddings`

## Language coverage

| Capability | Languages |
|---|---|
| Chat (Sarvam 105B Conversations) | Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia + English — native script, romanized or code-mixed |
| Text-to-speech (Bulbul) | same 11 |
| Translation (Mayura) | same 11 |
| Speech-to-text (Saaras v4) | 22 Indian languages + English, auto-detected |

Sources: https://docs.sarvam.ai (models, endpoints, auth header, error codes).
