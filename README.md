# Sarvam Code (opencode-sarvam)

Android coding workspace running OpenCode with Sarvam models.
Modified (Dec 2026) from AntiGem (https://github.com/antigem/antigem), GPL-3.0; see LICENSE.

## Changes
OpenCode is the only agent; Sarvam Code agents added (coding and non-coding); default model sarvam-105b; app name
"Sarvam Code" and ID `ai.sarvamc` (installs alongside the earlier opencode-sarvam build).

### Sarvam models in the model picker
The bundled **Sarvam Tools** plugin (extensions/sarvam-tools) saves the Sarvam API key to
`~/.antigem_bridge/opencode/sarvam_api_key`. The bridge reads that key and adds a **Sarvam Code** provider to the
OpenCode config with these chat models, all on `https://api.sarvam.ai/v2` (OpenAI-compatible):

| Model | ID |
| --- | --- |
| Sarvam 105B | `sarvam-105b` |
| Sarvam 105B Conversations | `sarvam-105b-conversations` |
| GLM-5.3 / GLM-5.3 Flash | `glm5.3`, `glm5.3-flash` |
| Gemma 4 31B | `gemma4` |
| DeepSeek V4.1 Flash 1017 / 1214, DeepSeek V4 Pro | `deepseekv4.1-flash-1017`, `deepseekv4.1-flash-1214`, `deepseekv4-pro` |
| Kimi K3.1 Pro | `kimi-k3.1-pro` |
| Qwen 3.8 27B | `qwen38-27b` |
| Clef (Sarvam Prism decisions) | `clef` |

### Sarvam tools section
**Sarvam Tools** is a bundled plugin (Settings → WebView Extensions → Sarvam Tools). Enable it, then add
Settings → MCP → Custom AntiGem Plugin MCP → Sarvam Tools to give a chat these tools:

- `sarvam_set_api_key` — save the Sarvam API key (also unlocks the Sarvam Code models above)
- `sarvam_status` — is a key saved, which models and tools are available
- `sarvam_chat` — Sarvam 105B, Sarvam 105B Conversations, Token Factory models, Clef (Prism)
- `sarvam_decide` — Sarvam Prism Decisions API: yes/no, choice and score questions with a probability for each option
- `sarvam_translate` — Mayura / Sarvam Translate
- `sarvam_tts` — Bulbul text-to-speech (saves a WAV under `~/sarvam-audio/`)
- `sarvam_stt` — Saaras v4 speech-to-text for a file up to 30 seconds
- `sarvam_dictate` — Dictate: speech to clean text for a clip up to 30 seconds
- `sarvam_dictate_job` — Dictate for a recording up to 1 hour (async job)
- `sarvam_document` — Document AI (Sarvam Vision): parse a PDF or scan to Markdown, or extract fields with a schema
- `sarvam_dub` — Content Studio dubbing: dub a video or audio file into Indian languages, with download links
- `sarvam_voice_clone` — Content Studio instant voice cloning: create a clone, list clones, speak in a cloned voice
- `sarvam_agent` — Cowork (Sarvam Managed Agents): list, create and chat with agents
- `sarvam_voice_agents` — Voice Agents (Samvaad): list the deployments or campaigns in a workspace (needs its own API key)

Sarvam products covered: Sarvam 105B, Token Factory (GLM, Gemma, DeepSeek, Kimi, Qwen), Sarvam Prism, Saaras, Bulbul,
Dictate, Mayura / Sarvam Translate, Document AI (Sarvam Vision), Voice Agents, Content Studio (dubbing, voice cloning)
and Cowork (Managed Agents).

## Build
JDK 21, Android SDK (API 37), NDK 27.1.12297006, Go 1.26.12+
    ./gradlew assembleDebug
APK: app/build/outputs/apk/debug/  (or run the "Build APK" GitHub Action)

## Use
Install OpenCode from the app, then Settings > OpenCode > Providers > Sarvam AI and paste your API key.
