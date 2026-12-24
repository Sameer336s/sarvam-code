# Sarvam Code

[![Build APK](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml/badge.svg)](https://github.com/Sameer336s/sarvam-code/actions/workflows/build-apk.yml)
[![Latest Release](https://img.shields.io/github/v/release/Sameer336s/sarvam-code)](https://github.com/Sameer336s/sarvam-code/releases/latest)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

Android coding workspace running **OpenCode** with **Sarvam AI** models and bundled Sarvam Tools MCP integration.

Modified from [AntiGem](https://github.com/antigem/antigem) (GPL-3.0; see [LICENSE](LICENSE)).

---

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
| Clef (Sarvam Prism decisions) | `clef` |

---

## Bundled Sarvam Tools (MCP)

| Tool | Description |
| --- | --- |
| `sarvam_set_api_key` | Save the Sarvam API key (also unlocks the Sarvam Code models above) |
| `sarvam_status` | Show whether a key is saved and which models/tools are available |
| `sarvam_chat` | Sarvam 105B, Conversations, Token Factory models, and Clef (Prism) |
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
