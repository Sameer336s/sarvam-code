# Sarvam Code

[![Latest Release](https://img.shields.io/github/v/release/Sameer336s/sarvam-code)](https://github.com/Sameer336s/sarvam-code/releases/latest)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Build APK](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml/badge.svg)](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml)

**An Android-first AI coding workspace, built on Sarvam AI. An OpenCode coding agent, a real Linux terminal, a browser, a code editor and Sarvam's model family — all on one phone, in your own language.**

Built for the **Sarvam Year-End Hackathon** (GPL-3.0).

**Developer:** Sameer Sayyad · Discord: `sameer336s` · [sameer-sayyad.netlify.app](https://sameer-sayyad.netlify.app)

**10 Indian languages + English** in chat, voice replies and translation · speech-to-text in **22 Indian languages + English**

## Quick links

| | |
| --- | --- |
| Download the app | [Get the latest APK from GitHub Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) |
| Web playground | [Live link](https://sam-ai-labs.netlify.app/) |
| Developer website | [sameer-sayyad.netlify.app](https://sameer-sayyad.netlify.app) |

---

## What is Sarvam Code?

Most AI coding workflows assume a laptop. **Sarvam Code** turns an Android phone into a complete AI development workspace (an internet connection is required for the Sarvam cloud APIs):

- an **OpenCode** coding agent runs inside the app and edits real project files,
- a **Termux terminal**, a **built-in browser**, a **code editor** and **git** are built in,
- **Sarvam 105B Conversations** powers the chat — the dialogue-tuned Sarvam model (32K context, no reasoning), the only chat model in the app,
- every other Sarvam product is available to the agent as **14 MCP tools**: speech, translation, documents, dubbing, agents,
- everything is driven by **your own Sarvam API key** — no server of ours, no account, no telemetry.

## Features

- **OpenCode agent in the phone** — the sole coding agent in the workspace; it can read, write and run code in your project.
- **Sarvam 105B Conversations** — the one chat model, tuned for real-time dialogue and voice agents in 10 Indian languages + English.
- **Full terminal** — Termux terminal emulator bundled, with extra keys, font and colour support.
- **Built-in browser** — open docs, preview a local site, upload files, with WebView extensions.
- **Code editor + git client** — edit files, review diffs, commit and push.
- **14 Sarvam tools (MCP)** — speech, translation, documents, dubbing, agents — callable from the agent's chat.
- **Voice in and out** — Saaras speech-to-text, Bulbul text-to-speech and Dictate for clean dictation.
- **Multilingual** — 22 Indian languages + English for speech-to-text, 11 for text-to-speech and translation.
- **Your key stays on the phone** — the API key is stored in the app's private storage (`~/.antigem_bridge/opencode/sarvam_api_key`); nothing is hardcoded in the repo.

## Add your Sarvam API key

Sarvam Code never ships with a key and never sends it anywhere except `api.sarvam.ai`:

1. Get a key from [dashboard.sarvam.ai](https://dashboard.sarvam.ai) → **API keys** → create.
2. In the app: **Settings → OpenCode → Providers → Sarvam AI**, paste the key. (Or call the `sarvam_set_api_key` tool in the Sarvam Tools extension.)
3. Chat — the model is already set to **Sarvam 105B Conversations**.

The key is stored in the app's private local storage. It must not be committed to Git or embedded in source code.

## Architecture

```mermaid
flowchart TB
    subgraph Phone["Android phone — Sarvam Code (ai.sarvamc)"]
        UI["Compose UI<br/>chat · editor · terminal · browser · settings"]
        VM["ChatViewModel<br/>chat-engine"]
        AG["OpenCode agent<br/>runs in the workspace"]
        TERM["Termux terminal emulator"]
        WEB["Built-in WebView browser"]
        BR["agy_ide_bridge (Go)<br/>local bridge / MCP host"]
        EXT["extensions/sarvam-tools<br/>worker.js — 14 MCP tools"]
        KEY["Sarvam API key<br/>~/.antigem_bridge/opencode/sarvam_api_key"]
        UI --> VM --> AG
        AG --> BR
        BR --> EXT
        BR --> TERM
        UI --> WEB
        KEY --> BR
        KEY --> EXT
    end
    EXT -->|"chat / decide / translate / tts / stt / dictate / doc-ai / dub / agents"| API["api.sarvam.ai"]
    BR -->|"Sarvam Code provider (OpenAI-compatible /v2)"| API
```

**Flow**

1. You type in the chat (or speak — Saaras / Dictate turns speech into text).
2. The **OpenCode agent** decides what to do: answer, edit a file, or call a Sarvam tool.
3. Tool calls go through the **Sarvam Tools MCP plugin** (`extensions/sarvam-tools/worker.js`) to `https://api.sarvam.ai`.
4. Chat replies come from the **Sarvam Code provider** that the Go bridge registers with OpenCode (base URL `https://api.sarvam.ai/v2`) — the model list is in `agy_ide_bridge/pkg/opencode/sarvam_models.go`.
5. Code is edited and run in the **Termux terminal**; the **browser** previews the result.

**Repository layout**

| Path | What it is |
| --- | --- |
| `app/` | Android app (Kotlin, Jetpack Compose), package `ai.sarvamc` |
| `chat-engine/`, `chat-models/` | chat backends, model/agent domain models |
| `agy_ide_bridge/` | Go bridge: OpenCode provider config, Sarvam model list, MCP host |
| `sarvam-studio-web/` | Optional Node.js web playground for Sarvam chat models |
| `extensions/sarvam-tools/` | Sarvam Tools plugin — `worker.js`, `manifest.json`, skill doc |
| `termux-terminal-emulator/`, `termux-am/` | bundled Termux terminal and Android terminal API |
| `i18n-core/`, `netcap/`, `pet-engine/`, `wire-proto/` | i18n strings, network capture, pet engine, wire protocol |
| `.github/workflows/build-apk.yml` | CI: builds the debug APK on every push |

## Technology stack

| Layer | Used |
| --- | --- |
| App | Kotlin 2.5, Jetpack Compose, Coroutines, kotlinx.serialization |
| Build | Gradle 9.6.1, Android Gradle Plugin 9.5.1, JDK 21, `compileSdk 37.2`, `minSdk 24` |
| Native / bridge | Go 1.26 (`agy_ide_bridge`), NDK 27.1.12297006 |
| Agent | OpenCode |
| Plugins | WebView extension (MV3 `worker.js`) exposing MCP tools |
| AI | Sarvam AI REST APIs (`https://api.sarvam.ai`) |
| CI | GitHub Actions (`build-apk.yml`) |

## Sarvam product integrations

Every integration below is a real HTTP call to the official Sarvam API — no mock buttons. The base URL is `https://api.sarvam.ai`; the products that live on their own endpoints use those.

| # | Sarvam product | Tool in the app | Endpoint |
| --- | --- | --- | --- |
| 1 | **Sarvam 105B Conversations** | chat model | `POST /v2/chat/completions` |
| 2 | **Sarvam Prism** (decisions) | `sarvam_decide` | `POST /v2/systemone` |
| 3 | **Saaras** (speech-to-text) | `sarvam_stt` | `POST /speech-to-text` |
| 4 | **Bulbul** (text-to-speech) | `sarvam_tts` | `POST /text-to-speech` |
| 5 | **Dictate** | `sarvam_dictate`, `sarvam_dictate_job` | `POST /v2/dictate`, `POST /v2/dictate/jobs` |
| 6 | **Mayura / Sarvam Translate** | `sarvam_translate` | `POST /translate` |
| 7 | **Document AI** (Sarvam Vision) | `sarvam_document` | `POST /doc-ai/v1/job/{parse,extract,…}` |
| 8 | **Voice Agents** (Samvaad) | `sarvam_voice_agents` | Voice Agents API |
| 9 | **Content Studio** (dubbing, voice cloning) | `sarvam_dub`, `sarvam_voice_clone` | dubbing / voice-clone jobs |
| 10 | **Cowork** (Sarvam Managed Agents) | `sarvam_agent` | Managed Agents API |
| 11 | **Embeddings** | `embeddinggemma-2` | `POST /v2/embeddings` |

Auth header: `api-subscription-key: <YOUR_KEY>`. Official docs: <https://docs.sarvam.ai>

## The chat model: Sarvam 105B Conversations

Sarvam Code runs **one** chat model, by design:

| Model | ID | Context | Why |
| --- | --- | --- | --- |
| Sarvam 105B Conversations | `sarvam-105b-conversations` | 32K | Dialogue-tuned for real-time conversation and voice agents; native Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia + English, native script, romanized or code-mixed |

All other Sarvam products (Prism decisions, Saaras, Bulbul, Dictate, Mayura, Document AI, dubbing, voice cloning, Voice Agents, Cowork) are reachable through the 14 MCP tools.

## Supported languages

| Language | Native name | Code |
| --- | --- | --- |
| Hindi | हिन्दी | `hi-IN` |
| Bengali | বাংলা | `bn-IN` |
| Tamil | தமிழ் | `ta-IN` |
| Telugu | తెలుగు | `te-IN` |
| Marathi | मराठी | `mr-IN` |
| Gujarati | ગુજરાતી | `gu-IN` |
| Kannada | ಕನ್ನಡ | `kn-IN` |
| Malayalam | മലയാളം | `ml-IN` |
| Punjabi | ਪੰਜਾਬੀ | `pa-IN` |
| Odia | ଓଡ଼ିଆ | `od-IN` |
| English (India) | English | `en-IN` |

| Capability | Coverage |
| --- | --- |
| Chat (Sarvam 105B Conversations) | the 10 Indian languages above + English, native script, romanized or code-mixed |
| Text-to-speech (Bulbul) | the same 11 |
| Translation (Mayura) | the same 11 |
| Speech-to-text (Saaras) | 22 Indian languages + English, auto-detected |

## Install

**From GitHub Releases** (recommended)

1. Open [Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) and download the APK.
2. Allow *Install unknown apps* for your browser / file manager.
3. Install, then open **Sarvam Code**.

Requirements: Android 7.0+ (API 24+), `arm64-v8a` / `armeabi-v7a`, internet.

## Build from source

### Prerequisites

- **JDK 21**
- **Android SDK** platform `37.2` and build-tools `37.0.0`
- **NDK** `27.1.12297006`
- **Go** `1.26.12+`

### Build the debug APK

```bash
chmod +x gradlew
./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
```

CI builds the debug APK on every push to `main`; grab it from the Actions run or from Releases.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep changes focused, never commit API keys or keystores, and make sure `:app:assembleDebug` succeeds before submitting a PR.

## License

[GPL-3.0](LICENSE)

## Developer

**Sameer Sayyad** · Discord `sameer336s` · [sameer-sayyad.netlify.app](https://sameer-sayyad.netlify.app) · [GitHub](https://github.com/Sameer336s)
