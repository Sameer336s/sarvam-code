[![Download APK](https://img.shields.io/github/downloads/Sameer336s/sarvam-code/latest/SarvamCode-debug.apk?label=Download%20APK&style=for-the-badge)](https://github.com/Sameer336s/sarvam-code/releases/download/v1.0/SarvamCode-debug.apk)

# Sarvam Code

[![Latest Release](https://img.shields.io/github/v/release/Sameer336s/sarvam-code)](https://github.com/Sameer336s/sarvam-code/releases/latest)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Download APK](https://shields.io)](https://github.com/Sameer336s/sarvam-code/releases/latest)


**Sarvam Year-End Hackathon submission (Dec 25–30)** · Track: **Stop Procrastinating** · Solo entry

**An Android-first AI coding workspace, built on Sarvam AI.** An OpenCode coding agent, a real Linux terminal, a browser, a code editor and Sarvam's model family — all on one phone, in your own language.

**Developer:** Sameer Sayyad · Discord: `sameer336s` · [sameer-sayyad.netlify.app](https://sameer-sayyad.netlify.app)

> 📱 **New here?** Simple step-by-step usage guide: **[docs/HOW-TO-USE.md](docs/HOW-TO-USE.md)**

> 🧑‍⚖️ **Judges, 3-minute path:** [download the APK](https://github.com/Sameer336s/sarvam-code/releases/latest) → paste your key from [dashboard.sarvam.ai](https://dashboard.sarvam.ai) → type *"ek countdown timer web app banao"* → watch it build, run and open in the browser. Deep-dive: [Sarvam product map](docs/SARVAM-PRODUCTS.md) · [rule-by-rule submission pack](docs/HACKATHON.md) · [user guide](docs/HOW-TO-USE.md)

---

## The problem it solves

Coding assistants assume a laptop. On a phone you can chat with a model in a browser, but you cannot **run** the code, edit a real project, or work inside your repo — and almost none of those tools speak Hindi, Tamil, Telugu or Hinglish. So an idea that hits you at 11 PM usually stays a chat message, not shipped code. That is procrastination built into the tooling.

**Sarvam Code closes the loop on the phone itself:** ask in your language → the agent edits real project files → the code runs in a real Linux terminal → the result opens in the built-in browser. One prompt goes in, working software comes out — no laptop, no English requirement, no "I'll do it tomorrow".

## How it works

```
You (chat / voice, any Indian language)
        │
        ▼
┌─────────────────────────── Android phone ───────────────────────────┐
│  Compose chat UI → OpenCode coding agent (reads / edits / runs code).        │
│        │                         │                                            |
│  Termux terminal            agy_ide_bridge (Go)                               |
│  (pkg, python, node, git)   ├── registers the Sarvam provider                │
│        │                    └── hosts the Sarvam Tools MCP plugin            │
│  Built-in browser ◄──────────────┘         │                               │
│  (live preview of what      Sarvam API key │ (private storage,                │
│   the agent just built)     never leaves the phone)                           │
└───────────────────────────────────────────────────────────────────┘
        │
        ▼
  api.sarvam.ai — chat, decisions, speech, translation, documents, dubbing, agents
```

1. You type in the chat or speak (Saaras turns speech into text, Dictate cleans it up).
2. The **OpenCode agent** decides: answer, edit a file, run a command, or call a Sarvam tool.
3. Chat replies come from **Sarvam 105B Conversations** through the Sarvam Code provider (`https://api.sarvam.ai/v2`, OpenAI-compatible).
4. The 14 **Sarvam Tools** MCP tools (`extensions/sarvam-tools/worker.js`) give the agent speech, translation, documents, dubbing and agent capabilities.
5. Code runs in the **Termux terminal**; the **browser** previews the result. You ship, not just read.

## What makes it different

| | Laptop AI IDEs | Browser chatbots | **Sarvam Code** |
|---|---|---|---|
| Where | Desktop only | Anywhere, chat only | **Pocket, everywhere** |
| Code runs? | Yes | ❌ never | ✅ real Linux terminal |
| Sees its own output? | Sometimes | ❌ | ✅ built-in browser preview |
| Your language? | English-first | Partial | ✅ 10 Indian languages, voice-first (Saaras + Bulbul) |
| Sarvam products | ❌ | 1-2 | ✅ 12, wired into one agent |

Known pieces, new take: an agent + terminal + editor + browser loop designed for the *smallest screen*, where voice is the primary input and every capability is Sarvam's. That combination doesn't exist today.

## Why it fits "Stop Procrastinating"

Three real moments this wins:

1. **11 PM idea** — no laptop nearby. Prompt in Hinglish, agent builds, browser shows it working. Idea shipped, not scrolled past.
2. **"I'll fix it tomorrow" bug** — you remember a bug while commuting. Open the repo in the editor, tell the agent, review the diff, commit. Done before you reach home.
3. **Homework/help scripts for family** — family asks in Marathi or Tamil; you build the tool by *speaking*, Bulbul explains the result back.

The tool removes every excuse between having an idea and running code.

## Sarvam products used

Every row is a real HTTP call to Sarvam's official API (`https://api.sarvam.ai`) — no mock buttons. Mix detail for judges: [docs/SARVAM-PRODUCTS.md](docs/SARVAM-PRODUCTS.md).

| # | Sarvam product | Where it is used | Endpoint |
|---|---|---|---|
| 1 | **Sarvam 105B Conversations** | the app's chat model (agent replies, voice chat) | `POST /v2/chat/completions` |
| 2 | **Sarvam Prism** | `sarvam_decide` tool — structured decisions | `POST /v2/systemone` |
| 3 | **Saaras** | `sarvam_stt` — speech-to-text in 22+ languages | `POST /speech-to-text` |
| 4 | **Bulbul** | `sarvam_tts` — text-to-speech, replies read aloud | `POST /text-to-speech` |
| 5 | **Dictate** | `sarvam_dictate` / `sarvam_dictate_job` — clean dictation | `POST /v2/dictate[/jobs]` |
| 6 | **Mayura / Sarvam Translate** | `sarvam_translate` — chat and UI language bridging | `POST /translate` |
| 7 | **Document AI (Sarvam Vision)** | `sarvam_document` — parse/extract files | `POST /doc-ai/v1/job/*` |
| 8 | **Content Studio (Dubbing)** | `sarvam_dub` | dubbing jobs API |
| 9 | **Content Studio (Voice Cloning)** | `sarvam_voice_clone` | voice-clone jobs API |
| 10 | **Voice Agents (Samvaad)** | `sarvam_voice_agents` | Voice Agents API |
| 11 | **Cowork (Managed Agents)** | `sarvam_agent` | Managed Agents API |
| 12 | **Embeddings** | `sarvam_embeddings` — semantic search (embeddinggemma-2, 768 dims) | `POST /v2/embeddings` |

## Why this is buildable in 5 days and judged well

- **Reproducible:** install the APK, paste your Sarvam key, chat. Setup and validation steps: [docs/HACKATHON.md](docs/HACKATHON.md).
- **Demoable:** one prompt → the agent builds an animated web app → it runs in the terminal → it opens in the browser. All on the phone screen.
- **India-first:** chat, voice and translation in 10 Indian languages + English — native script, romanized or code-mixed.
- **UI in your language:** the app **ships built-in in 10 Indian languages + English** (Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia) — Settings → Language, works offline.

## Quickstart

1. Get a key: [dashboard.sarvam.ai](https://dashboard.sarvam.ai) → **API keys**.
2. Install the APK from [Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) (Android 7.0+, arm64).
3. In the app: **Settings → OpenCode → Providers → Sarvam AI**, paste the key (or call `sarvam_set_api_key`).
4. Chat. The model is already **Sarvam 105B Conversations**; the agent has the terminal, editor and browser.

The key is stored in the app's private storage only (`~/.antigem_bridge/opencode/sarvam_api_key`) — never committed, never sent anywhere except `api.sarvam.ai`.

## Repository layout

| Path | What it is |
| --- | --- |
| `app/` | Android app (Kotlin, Jetpack Compose), package `ai.sarvamc` |
| `chat-engine/`, `chat-models/` | chat backends, model/agent domain models |
| `agy_ide_bridge/` | Go bridge: OpenCode provider config, Sarvam model list, MCP host |
| `extensions/sarvam-tools/` | Sarvam Tools plugin — `worker.js`, `manifest.json` (14 MCP tools) |
| `sarvam-studio-web/` | Web playground for Sarvam 105B Conversations (Netlify-ready) |
| `termux-terminal-emulator/`, `termux-am/` | bundled Termux terminal and Android terminal API |
| `netcap/`, `pet-engine/`, `i18n-core/`, `wire-proto/` | network capture, floating pet, i18n, wire protocol |
| `docs/HACKATHON.md` | **hackathon submission pack: rules checklist and judge mapping** |
| `.github/workflows/build-apk.yml` | CI: builds the APK on every push |

## Build from source

Prerequisites: JDK 21, Android SDK platform 37.2 + build-tools 37.0.0, NDK 27.1, Go 1.26.

```bash
./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
```

## License

[GPL-3.0](LICENSE)

## Developer

**Sameer Sayyad** · Discord `sameer336s` · [sameer-sayyad.netlify.app](https://sameer-sayyad.netlify.app) · [GitHub](https://github.com/Sameer336s)
