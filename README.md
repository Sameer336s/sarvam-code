# Sarvam Code


[![Latest Release](https://img.shields.io/github/v/release/Sameer336s/sarvam-code)](https://github.com/Sameer336s/sarvam-code/releases/latest)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Build APK](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml/badge.svg)](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml)

**An Android-first AI development workspace that brings an OpenCode coding agent, terminal, browser, code editor and Sarvam AI models together on one phone.**

Built for the **Sarvam Year-End Hackathon** on top of [AntiGem](https://github.com/antigem/antigem) (GPL-3.0), with a focus on making agentic software development accessible from Android.

**10 Indian languages + English** in chat, voice replies and translation · speech-to-text in **22 Indian languages + English**

## Quick links

| | |
| --- | --- |
| Download the app | [Get the latest APK from GitHub Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) |
| Web playground | [Run or deploy Sarvam Studio](sarvam-studio-web/README.md) · [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Sameer336s/sarvam-code) |
| Screenshots | [Sarvam Code screenshots on X](https://x.com/SamirSayyadx/status/2136458035283533961) |
| Bubble companion app | [Source and APK](https://github.com/Sameer336s/Bubble) · [Demo video](https://x.com/SamirSayyadx/status/2136322411591324010) |

---


## Hackathon submission at a glance

> **Project:** Sarvam Code  
> **One-line pitch:** An Android-first, multilingual AI coding workspace that lets developers ask an agent to understand, edit and run real project code from a phone.  
> **Suggested track fit:** **Stop Procrastinating** — the agent helps turn a coding task into executed work instead of leaving it as a chat response. Choose the final track that best matches the submission you actually make.

### Hackathon context

See the [official Sarvam Year-End Hackathon page](https://www.sarvam.ai/year-end-hackathon) for the current tracks, submission instructions and updates. The official page says the public leaderboard contributes **10%** of the final score, while judges review submissions for the remaining **90%**. That makes a clear, working demo and reproducible setup especially important.

### Why this project matters

Most AI coding workflows are designed around a laptop. Sarvam Code brings an agentic development loop to Android: ask for a change, let the OpenCode agent work with project files, run commands in the terminal, and inspect the result in the built-in browser. Sarvam's Indian-language, speech and document capabilities extend that workflow beyond English-only text chat.

### What judges should evaluate

1. **Real development workflow:** agent + project files + terminal + browser, not just a chatbot mock-up.
2. **Sarvam integration:** Sarvam chat models through the provider bridge and Sarvam product tools through the MCP extension.
3. **India-first interaction:** Hindi and other supported Indian-language chat/voice workflows.
4. **Practical mobile access:** core development tools are brought into an Android application.
5. **Reproducibility:** setup instructions, API-key configuration, build commands and tests are documented below.

### Judge quick path

- Start with the [architecture](#architecture) to understand the app and bridge.
- Review [Sarvam product integrations](#sarvam-product-integrations) and [supported models](#supported-sarvam-models).
- Follow [Install](#install) and [Configuration](#configuration) to run the app with your own key.
- Use the [manual smoke test](#testing) to verify the main Sarvam workflows.
- Review [screenshots and demo](#screenshots-and-demo) for current visual evidence.

### Demo assets

- [Complete hackathon setup and judge guide](docs/HACKATHON-SETUP.md)
- [3-minute IDE demo recording guide](docs/HACKATHON-DEMO.md)
- [Sarvam Code architecture sketch](docs/sarvam-code-architecture.svg)
- [Sarvam Code screenshots](https://x.com/SamirSayyadx/status/2136458035283533961)
- [3-minute IDE demo recording guide](docs/HACKATHON-DEMO.md)
- [Bubble companion app demo video](https://x.com/SamirSayyadx/status/2136322411591324010) — this is the floating assistant companion, not a recording of the IDE workflow.
- [Bubble source repository](https://github.com/Sameer336s/Bubble)

### Current demo status

The repository currently links screenshots and the Bubble companion demo. A dedicated Sarvam Code IDE walkthrough is **not yet published**. Do not treat the Bubble video or the design sketch as proof of IDE features. The project walkthrough should show a fresh install, API-key setup, a real agent request, a file change, terminal execution and the resulting preview.

---


## Table of contents

- [Hackathon submission at a glance](#hackathon-submission-at-a-glance)
- [Problem statement](#problem-statement)
- [Solution](#solution)
- [Features](#features)
- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Sarvam product integrations](#sarvam-product-integrations)
- [Supported Sarvam models](#supported-sarvam-models)
- [Supported languages](#supported-languages)
- [Screenshots and demo](#screenshots-and-demo)
- [Bubble companion app](#bubble--floating-sarvam-ai-assistant)
- [Install](#install)
- [Configuration](#configuration)
- [API documentation](#api-documentation)
- [Build from source](#build-from-source)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Problem statement

Most coding assistants assume a laptop: a cloud IDE tab, a desktop terminal, a VS Code extension.
On a phone there is no such thing — you can chat with a model in a browser, but you cannot
*run* the code, edit a project, or use that assistant inside your repo. And for Indian
developers, almost none of those tools speak Hindi, Tamil, Telugu or Hinglish properly.

## Solution

**Sarvam Code** turns an Android phone into an AI-powered coding workspace (an internet connection is required for Sarvam cloud APIs):

- an **OpenCode** coding agent runs inside the app and edits real project files,
- a **Termux terminal**, a **built-in browser**, a **code editor** and **git** are built in,
- the **Sarvam AI** model family (Sarvam 105B, Token Factory open-weight models, Sarvam Prism,
  Saaras, Bulbul, Dictate, Mayura / Sarvam Translate, Document AI, Voice Agents, Content Studio,
  Cowork) is available to the agent as tools **and** to you as chat models,
- everything is driven by **your own Sarvam API key** — no server of ours, no account, no telemetry.

## Features

- **OpenCode agent in the phone** — the sole coding agent in the workspace; it can read, write and run code in your project.
- **Full terminal** — Termux terminal emulator bundled, with extra keys, font and colour support.
- **Built-in browser** — open docs, preview a local site, upload files, with WebView extensions.
- **Code editor + git client** — edit files, review diffs, commit and push.
- **Sarvam chat models in the model picker** — every Sarvam chat model (see the table below) appears next to the built-in providers.
- **Sarvam Studio web playground** — a lightweight browser chat for all 11 Sarvam chat models; see [`sarvam-studio-web/`](sarvam-studio-web/README.md).
- **14 Sarvam tools (MCP)** — speech, translation, documents, dubbing, agents — callable from the agent's chat.
- **Voice in and out** — Saaras speech-to-text, Bulbul text-to-speech and Dictate for clean dictation.
- **Multilingual** — 22 Indian languages + English for speech-to-text, 11 for text-to-speech and translation.
- **Your key stays on the phone** — the API key is stored in the app's private storage (`~/.antigem_bridge/opencode/sarvam_api_key`); nothing is hardcoded in the repo.
- **Teams / group chats, mini-apps, checkpoint restore, accessibility** — inherited from AntiGem and kept working.

## Architecture

![Sarvam Code full system architecture sketch](docs/sarvam-code-architecture.svg)

The sketch maps the Android app, OpenCode agent, local Go bridge, terminal/browser workspace and Sarvam cloud services. See the [full hackathon setup and judge guide](docs/HACKATHON-SETUP.md) for the end-to-end flow and reproducible demo checklist.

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
4. Chat replies come from the **Sarvam Code provider** that the Go bridge registers with OpenCode — the model list is in `agy_ide_bridge/pkg/opencode/sarvam_models.go`.
5. Code is edited and run in the **Termux terminal**; the **browser** previews the result.

**Repository layout**

| Path | What it is |
| --- | --- |
| `app/` | Android app (Kotlin, Jetpack Compose), package `ai.sarvamc` |
| `chat-engine/`, `chat-models/` | chat backends, model/agent domain models (`AgentKind`, etc.) |
| `agy_ide_bridge/` | Go bridge: OpenCode provider config, Sarvam model list, MCP host |
| `sarvam-studio-web/` | Optional Node.js web playground for Sarvam chat models |
| `extensions/sarvam-tools/` | Sarvam Tools plugin — `worker.js`, `manifest.json`, skill doc |
| `extensions/google-flow/` | Google Flow extension |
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
| CI | GitHub Actions (`build-apk.yml`, `main.yml`) |

## Sarvam product integrations

Every integration below is a real HTTP call to the official Sarvam API — no mock buttons.

| # | Sarvam product | Tool in the app | Endpoint |
| --- | --- | --- | --- |
| 1 | **Sarvam 105B** | `sarvam_chat` | `POST /v2/chat/completions` |
| 2 | **Token Factory** (GLM, Gemma, DeepSeek, Kimi, Qwen) | `sarvam_chat` | `POST /v2/chat/completions` |
| 3 | **Sarvam Prism** (decisions) | `sarvam_decide` | `POST /v2/systemone` |
| 4 | **Saaras** (speech-to-text) | `sarvam_stt` | `POST /speech-to-text` |
| 5 | **Bulbul** (text-to-speech) | `sarvam_tts` | `POST /text-to-speech` |
| 6 | **Dictate** | `sarvam_dictate`, `sarvam_dictate_job` | `POST /v2/dictate`, `POST /v2/dictate/jobs` |
| 7 | **Mayura / Sarvam Translate** | `sarvam_translate` | `POST /translate` |
| 8 | **Document AI** (Sarvam Vision) | `sarvam_document` | `POST /doc-ai/v1/job/{parse,extract,…}` |
| 9 | **Voice Agents** (Samvaad) | `sarvam_voice_agents` | Voice Agents API |
| 10 | **Content Studio** (dubbing, voice cloning) | `sarvam_dub`, `sarvam_voice_clone` | dubbing / voice-clone jobs |
| 11 | **Cowork** (Sarvam Managed Agents) | `sarvam_agent` | Managed Agents API |

Plus **Embeddings** (`embeddinggemma-2`, `POST /v2/embeddings`) — see the model table.

All 14 tools are declared in `extensions/sarvam-tools/manifest.json` and implemented in
`extensions/sarvam-tools/worker.js`.

## Supported Sarvam models

Live list from `GET https://api.sarvam.ai/v2/models` (25 Dec 2026). Chat models are registered
with OpenCode as the **Sarvam Code** provider by `agy_ide_bridge/pkg/opencode/sarvam_models.go`.

| Model | ID | Context | Images |
| --- | --- | --- | --- |
| Sarvam 105B | `sarvam-105b` | 128K | — |
| Sarvam 105B Conversations | `sarvam-105b-conversations` | 32K | — |
| GLM 5.3 | `glm5.3` | 1M | — |
| GLM 5.3 Flash | `glm5.3-flash` | 1M | ✓ |
| Gemma 4 31B | `gemma4` | 256K | ✓ |
| DeepSeek V4.1 Flash 1017 | `deepseekv4.1-flash-1017` | 1M | ✓ |
| DeepSeek V4.1 Flash 1017 Interactive | `deepseekv4.1-flash-1017-interactive` | 1M | ✓ |
| DeepSeek V4.1 Flash 1214 | `deepseekv4.1-flash-1214` | 1M | ✓ |
| DeepSeek V4 Pro | `deepseekv4-pro` | 1M | — |
| Kimi K3.1 Pro | `kimi-k3.1-pro` | 1M | ✓ |
| Qwen 3.8 27B | `qwen38-27b` | 256K | ✓ |
| Clef (Prism decisions) | `clef` | 64K | — |
| Sarvam Prism | `sarvam-prism` | 32K | — |
| EmbeddingGemma 2 | `embeddinggemma-2` | 8K | — |

Speech and language models: **Saaras v4** (speech-to-text), **Bulbul v3** (text-to-speech,
speakers `shubh` / `roopa`), **Mayura v1** / **sarvam-translate** (translation),
**Dictate v1** (dictation), **Sarvam Vision v1** (Document AI).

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
| Chat (Sarvam 105B) | the 10 Indian languages above + English, native script, romanized or code-mixed |
| Text-to-speech (Bulbul v3) | the same 11 |
| Translation (Mayura) | the same 11 |
| Speech-to-text (Saaras v4) | 22 Indian languages + English, auto-detected |

Sources: Sarvam docs for [supported languages](https://docs.sarvam.ai/api/getting-started/supported-languages) and [models](https://docs.sarvam.ai/api/getting-started/models). Other chat models in the picker have their own language coverage.

## Install

**From GitHub Releases** (recommended)

1. Open [Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) and download the APK
   (`SarvamCode-*-debug.apk`).
2. Allow *Install unknown apps* for your browser / file manager.
3. Install, then open **Sarvam Code**.

Requirements: Android 7.0+ (API 24+), `arm64-v8a` / `armeabi-v7a`, internet.

## Configuration

1. Get a Sarvam API key from [dashboard.sarvam.ai](https://dashboard.sarvam.ai) → **API keys** → create.
2. In the app: **Settings → OpenCode → Providers → Sarvam AI**, paste the key.
   (Or open the **Sarvam Tools** extension and call `sarvam_set_api_key`.)
3. Pick a Sarvam model in the chat's model picker — the list comes from the bridge's model table.
4. (Optional) **Settings → WebView Extensions → Sarvam Tools** → enable it, then
   **Settings → MCP → Custom AntiGem Plugin MCP → Sarvam Tools** to give the agent the 14 Sarvam tools.

The key is stored in the app's private local storage at `~/.antigem_bridge/opencode/sarvam_api_key`. It must not be committed to Git or embedded in source code. Sarvam requests send it to `api.sarvam.ai`; review the app's storage and network implementation before making stronger security guarantees.

## API documentation

The tools and the endpoints they call:

| Tool | Inputs | Endpoint |
| --- | --- | --- |
| `sarvam_status` | — | reports whether a key is saved and which models/tools are available |
| `sarvam_set_api_key` | `api_key` | saves the key for every Sarvam tool and the Sarvam Code provider |
| `sarvam_chat` | `messages`, `model` (default `sarvam-105b`) | `POST /v2/chat/completions` |
| `sarvam_decide` | `state`, `questions` (noul / choice / score), `model` (`sarvam-prism` or `clef`) | `POST /v2/systemone` |
| `sarvam_translate` | `input`, `target_language_code`, `source_language_code` | `POST /translate` |
| `sarvam_tts` | `text`, `language_code`, `speaker` | `POST /text-to-speech` → saves a WAV under `~/sarvam-audio/` |
| `sarvam_stt` | `audio_path` (≤ 30 s) | `POST /speech-to-text` |
| `sarvam_dictate` | `audio_path` (≤ 30 s) | `POST /v2/dictate` |
| `sarvam_dictate_job` | `audio_path` (≤ 1 h) | `POST /v2/dictate/jobs` → poll `GET /v2/dictate/jobs/{id}` |
| `sarvam_document` | `file_path`, `action` = parse / extract | `POST /doc-ai/v1/job/{action}` → status → results |
| `sarvam_dub` | `file_path`, `target_languages` | dubbing job |
| `sarvam_voice_clone` | `action` = create / list | voice-clone job |
| `sarvam_agent` | `action` = list / create / chat | Cowork (Managed Agents) |
| `sarvam_voice_agents` | `action`, workspace `org_id` | Voice Agents API |

Auth header: `api-subscription-key: <YOUR_KEY>` (Bearer also accepted). Errors from Sarvam are
returned as the API's own message (401/403 key, 402 credits, 429 rate limit).

Official docs: <https://docs.sarvam.ai>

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

Output: `app/build/outputs/apk/debug/antiGem-debug.apk`

You can also run the **Build APK** workflow from the **Actions** tab on GitHub — it builds on
every push to `main`, on tags `v*` and on pull requests.

## Testing

```bash
# unit tests of the app module (118 *Test*.kt files)
./gradlew :app:testDebugUnitTest

# the Go bridge
cd agy_ide_bridge && go test ./...
```

Manual smoke test after installing:

1. Save the API key → `sarvam_status` shows the models and tools.
2. Chat with `sarvam-105b` and with a Token Factory model (e.g. `gemma4`).
3. `sarvam_translate`: Hindi → Tamil; `sarvam_tts`: speak the reply; `sarvam_stt`: transcribe a 10 s clip.
4. `sarvam_decide`: a yes/no question; `sarvam_document`: parse a PDF; `sarvam_dictate`: a short clip.

## Screenshots and demo

- [Sarvam Code screenshots on X](https://x.com/SamirSayyadx/status/2136458035283533961)
- [Bubble demo video on X](https://x.com/SamirSayyadx/status/2136322411591324010)

A dedicated end-to-end Sarvam Code IDE demo video is still pending. Until it is published, use the linked screenshots and the reproducible judge walkthrough below; the Bubble video demonstrates the companion app, not the IDE.

## Roadmap

- [ ] Record the demo video (setup → chat → tool calls → terminal → edit → run).
- [ ] Screenshots embedded in the README.
- [ ] One-tap "try all Sarvam tools" demo chat.
- [ ] Offline fallback: on-device models (LiteRT-LM) when there is no network.
- [ ] Streaming responses for `sarvam_chat`.
- [ ] Save chat transcripts and tool outputs to Markdown for sharing.

## Contributing

Issues and pull requests are welcome. Please keep changes focused and verify that
`:app:assembleDebug` compiles cleanly before opening a PR.

## License

Licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](LICENSE).

Sarvam Code is a modified fork of [AntiGem](https://github.com/antigem/antigem) (GPL-3.0).
Sarvam AI APIs are used under the Sarvam AI terms of use.


## Bubble — Floating Sarvam AI Assistant

[Bubble](https://github.com/Sameer336s/Bubble) is a companion Android app (v1.0.1, Android 8.0+, MIT) in its own repository. A floating bubble sits above any app; tap it to type or talk in a mini-chat.

[Source and APK](https://github.com/Sameer336s/Bubble) · [Demo video](https://x.com/SamirSayyadx/status/2136322411591324010)

**What v1.0.1 does**

- Drag to move, tap to open the mini-chat, long-press to stop.
- Text chat, push-to-talk or hands-free voice, optional spoken replies.
- Pipeline: `mic / typing → Saaras v4 → sarvam-105b-conversations → Bulbul v3`
- Your Sarvam API key is entered in the app and kept in its private preferences.

**Bubble design**

Bubble is a separate companion app; its UI concept is not the Sarvam Code IDE architecture. The Sarvam Code system sketch is documented in [docs/sarvam-code-architecture.svg](docs/sarvam-code-architecture.svg).
