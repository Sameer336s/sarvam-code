# Sarvam Code

[![Build APK](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml/badge.svg)](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml)
[![Latest Release](https://img.shields.io/github/v/release/Sameer336s/sarvam-code)](https://github.com/Sameer336s/sarvam-code/releases/latest)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

Android coding workspace running **OpenCode** with **Sarvam AI** models and bundled Sarvam Tools MCP integration.

Modified from [AntiGem](https://github.com/antigem/antigem) (GPL-3.0; see [LICENSE](LICENSE)).

---

## Problem and Solution

Most AI coding agents assume a laptop and an English-speaking developer. Many learners and developers in India work from an Android phone and think in their own language.

Sarvam Code runs a coding agent on the phone itself, uses Sarvam 105B by default, and asks every bundled agent to reply in the language you write in. The Sarvam Tools plugin lets the agent call Sarvam's speech, translation and document APIs while it works.

## Architecture

```mermaid
flowchart LR
  U[User on Android] --> APP[Sarvam Code app<br/>Kotlin / Compose]
  APP --> BR[Local bridge<br/>Go]
  BR --> OC[OpenCode agent]
  OC -->|chat| SV2[api.sarvam.ai/v2<br/>Sarvam 105B, Token Factory]
  OC -->|MCP| PL[Sarvam Tools plugin<br/>JavaScript]
  PL --> API[Sarvam APIs<br/>Saaras, Bulbul, Translate,<br/>Prism, Document AI and more]
```

**Stack:** Kotlin and Jetpack Compose (app), Go (bridge), JavaScript (Sarvam Tools plugin), OpenCode (agent), GitHub Actions (APK build).

## Languages

The plugin accepts a language name (`Marathi`), a short code (`mr`) or a full code (`mr-IN`) for translation and speech.

| Language | Code | Language | Code |
| --- | --- | --- | --- |
| Hindi | `hi-IN` | Kannada | `kn-IN` |
| Bengali | `bn-IN` | Malayalam | `ml-IN` |
| Tamil | `ta-IN` | Marathi | `mr-IN` |
| Telugu | `te-IN` | Punjabi | `pa-IN` |
| Gujarati | `gu-IN` | Odia | `od-IN` |

English (`en-IN`) is also supported. Other scheduled languages can be translated with `sarvam-translate:v1` when you give the source language. The app's own menus are in English.

Example prompts, with Sarvam Tools added:

- "मेरे प्रोजेक्ट का README मराठी में अनुवाद करो" (translate the README into Marathi)
- "Say 'build passed' in Tamil and save the audio"
- "Transcribe ~/Download/note.m4a"

## Download & Install

Grab the latest Android APK from **[GitHub Releases](https://github.com/Sameer336s/sarvam-code/releases/latest)**:

- **File:** `SarvamCode-v3.0.0-beta.5-debug.apk`
- **Package ID:** `ai.sarvamc` (installs side-by-side with earlier `opencode-sarvam` builds)
- **Requirements:** Android 7.0+ (API 24+), `arm64-v8a` / `armeabi-v7a`

### Quick Start
1. Install the APK on your Android device.
2. Inside the app, install OpenCode.
3. Open **Settings → OpenCode → Providers → Sarvam AI** and paste your API key from `dashboard.sarvam.ai`.
4. (Optional) Enable **Settings → WebView Extensions → Sarvam Tools**, then add **Settings → MCP → Custom AntiGem Plugin MCP → Sarvam Tools** to use Sarvam speech, translation, document, and agent tools inside chat.

---

## Key Changes from AntiGem
- OpenCode is the sole agent in the workspace
- Added Sarvam Code agents (coding and non-coding)
- Default model set to `sarvam-105b`
- App name set to **Sarvam Code** with package ID `ai.sarvamc`
- Restored `buildSrc` Gradle helpers so CI and local builds work from a clean clone

---

## Supported Sarvam Models

The bundled **Sarvam Tools** plugin (`extensions/sarvam-tools`) saves your API key to `~/.antigem_bridge/opencode/sarvam_api_key`. The bridge reads that key and exposes a **Sarvam Code** provider on `https://api.sarvam.ai/v2` (OpenAI-compatible):

| Model | ID |
| --- | --- |
| Sarvam 105B | `sarvam-105b` |
| Sarvam 105B Conversations | `sarvam-105b-conversations` |
| GLM-5.3 / GLM-5.3 Flash | `glm5.3`, `glm5.3-flash` |
| Gemma 4 31B | `gemma4` |
| DeepSeek V4.1 Flash 1017 / 1214 | `deepseekv4.1-flash-1017`, `deepseekv4.1-flash-1214` |
| DeepSeek V4 Pro | `deepseekv4-pro` |
| Kimi K3.1 Pro | `kimi-k3.1-pro` |
| Qwen 3.8 27B | `qwen38-27b` |

`deepseekv4-pro` and `kimi-k3.1-pro` need access enabled for your organisation. Decision models (Sarvam Prism, Clef) are not chat models; use the `sarvam_decide` tool.

---

## Bundled Sarvam Tools (MCP)

| Tool | Description |
| --- | --- |
| `sarvam_set_api_key` | Save the Sarvam API key (also unlocks the Sarvam Code models above) |
| `sarvam_status` | Show whether a key is saved and which models/tools are available |
| `sarvam_chat` | Sarvam 105B, Conversations and Token Factory models |
| `sarvam_decide` | Sarvam Prism Decisions API (yes/no, choice, score with probabilities) |
| `sarvam_translate` | Mayura / Sarvam Translate |
| `sarvam_tts` | Bulbul text-to-speech (saves WAV under `~/sarvam-audio/`) |
| `sarvam_stt` | Saaras v4 speech-to-text (clips up to 30s) |
| `sarvam_dictate` | Clean speech-to-text dictation (clips up to 30s) |
| `sarvam_dictate_job` | Async dictation for recordings up to 1 hour |
| `sarvam_document` | Document AI (Sarvam Vision): parse PDF/scans to Markdown or extract fields |
| `sarvam_dub` | Content Studio dubbing for video/audio into Indian languages |
| `sarvam_voice_clone` | Content Studio instant voice cloning |
| `sarvam_agent` | Cowork (Sarvam Managed Agents): list, create, and chat with agents |
| `sarvam_voice_agents` | Voice Agents (Samvaad): list workspace deployments/campaigns |

Products covered: **Sarvam 105B**, **Token Factory** (GLM, Gemma, DeepSeek, Kimi, Qwen), **Sarvam Prism**, **Saaras**, **Bulbul**, **Dictate**, **Mayura / Sarvam Translate**, **Document AI (Sarvam Vision)**, **Voice Agents**, **Content Studio** (dubbing, voice cloning), and **Cowork** (Managed Agents).

---

## Error Handling and Security

- Requests time out after 120 seconds. Rate-limit (429) and busy (503) replies are retried up to 3 times.
- Failed POSTs are not repeated after a network error, to avoid creating a billed job twice.
- No API key is committed to this repository. Your key is stored on the device, in the plugin storage and the bridge data folder (unencrypted).
- Text, audio and files you pass to a `sarvam_*` tool are sent to Sarvam's servers.

## Testing

```bash
node --experimental-vm-modules --test app/src/test/browserextensions/*.test.mjs
cd agy_ide_bridge && go test ./...
```

The Sarvam Tools tests stub the network: they check request shape, language codes and error handling, not the live API.

## Roadmap

- Voice input and spoken replies in the chat screen using Saaras and Bulbul
- App menus in Indian languages
- Demo video and screenshots

## Building from Source

### Prerequisites
- **JDK 21**
- **Android SDK** Platform `37.2` and Build-Tools `37.0.0`
- **NDK** `27.1.12297006`
- **Go** `1.26.12+`

### Build Debug APK
```bash
chmod +x gradlew
./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
```
Output: `app/build/outputs/apk/debug/antiGem-debug.apk`

You can also run the **Build APK** workflow from the **Actions** tab on GitHub.

---

## Contributing

Issues and pull requests are welcome. Please keep changes focused and verify that `:app:assembleDebug` compiles cleanly before opening a PR.

## License

Licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](LICENSE) for details.
