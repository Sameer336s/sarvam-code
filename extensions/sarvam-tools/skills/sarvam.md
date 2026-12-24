---
name: Sarvam AI tools
description: Use the sarvam_* tools for Sarvam 105B chat, Token Factory models, Prism decisions, Mayura translation, Bulbul speech, Saaras speech-to-text, Dictate, Document AI, Content Studio dubbing and voice cloning, Voice Agents and Cowork agents.
---

# Sarvam AI tools

The `sarvam_*` tools call Sarvam's APIs with the user's Sarvam API key.

## Before the first call

1. Call `sarvam_status`. If `api_key_saved` is false, ask the user for their Sarvam API key (dashboard.sarvam.ai → API keys) and save it with `sarvam_set_api_key`. Never print the key back.
2. Saving the key also writes it for the app's Sarvam Code models (Sarvam 105B, Token Factory, Prism). Tell the user the model picker shows them after OpenCode restarts.
3. Voice Agents has its own key (Voice Agents → Settings → API keys). Pass it once as `api_key` to `sarvam_voice_agents`; it is saved after that.

## Tools

- `sarvam_chat {prompt, model?, system?, temperature?}` — Sarvam 105B (default `sarvam-105b`), `sarvam-105b-conversations` for dialogue, Token Factory models (`glm5.3`, `glm5.3-flash`, `gemma4`, `deepseekv4.1-flash-1017`, `deepseekv4.1-flash-1214`, `deepseekv4-pro`, `kimi-k3.1-pro`, `qwen38-27b`) and `clef` (Sarvam Prism decisions). Use it for an answer in an Indian language or a second opinion; the app's own model is usually better for coding.
- `sarvam_decide {state, questions, model?}` — Sarvam Prism Decisions API. Every answer comes back as a probability, with no text to parse. Question types: `noul` (yes/no, answer `noul` is the probability of yes), `choice` (`criteria` maps option ID → description, 2-255 options), `score` (`criteria` is a list of levels, lowest first, 2-10). Ask several questions about the same `state` in one call. `model`: `sarvam-prism` (default) or `clef` (also reads images).
- `sarvam_translate {input, target_language_code, source_language_code?, model?, mode?}` — Mayura (`mayura:v1`, 11 languages, `auto` source, modes formal / modern-colloquial / classic-colloquial / code-mixed) or `sarvam-translate:v1` (all 22 scheduled languages, formal only, 2000 characters). Codes look like `hi-IN`, `ta-IN`, `en-IN`.
- `sarvam_tts {text, language_code, speaker?, model?}` — Bulbul v4 Flash (`bulbul:v4-flash`, default speaker `shubh_enhi_ads`) or `bulbul:v3` (names such as `shubh`, `ritu`, `simran`). It saves a WAV under `~/sarvam-audio/` and returns the path; show the path to the user.
- `sarvam_stt {audio_path, language_code?, mode?}` — Saaras v4 for an audio file of 30 seconds or less. `mode`: `transcribe` (default), `translate` (English), `verbatim`, `translit`, `codemix`.
- `sarvam_dictate {audio_path, language_code?, mode?, style?, vocabulary?, output_rules?}` — Dictate: speech to clean, finished text (punctuation, no false starts, numbers as digits) for a clip of 30 seconds or less. `mode`: `codemix` (default), `transcribe`, `translit`, `verbatim`. `style`: `{preset: none|light|clean, rules}`. `vocabulary` fixes the spelling of names.
- `sarvam_dictate_job {audio_path? | audio_url?, job_id?, ...}` — Dictate for a recording up to 1 hour. Starts the job, waits for it (default 120 s, set `max_wait_s`), and returns the text; if the job is still running it returns the `job_id` to check again.
- `sarvam_document {action, file_path, language?, schema?, output_format?, job_id?, max_wait_s?}` — Document AI (Sarvam Vision). `parse` turns a PDF or scanned page into Markdown with layout and tables kept (the text is also saved to `~/sarvam-docs/`); `extract` pulls out the fields of a JSON `schema` as structured data.
- `sarvam_dub {media_path, target_languages, source_language?, export_options?, voice_cloning?, num_speakers?, register?, job_name?, job_id?, max_wait_s?}` — Content Studio dubbing: dubs a video or audio file into Indian languages with each speaker's voice cloned, and returns the download links for the dubbed video, audio and subtitles. Dubbing takes minutes, so it may return a `job_id` to check again.
- `sarvam_voice_clone {action, name?, language?, audio_path?, voice_id?, text?, language_code?}` — Content Studio instant voice cloning. `create` from a 10-15 second clip returns a `voice_id`; `list` shows the cloned voices; `speak` saves speech in a cloned voice under `~/sarvam-audio/`.
- `sarvam_agent {action, name?, instructions?, agent_id?, message?, session_id?, max_wait_s?}` — Cowork (Sarvam Managed Agents): `list` the agents, `create` one, or `chat` with one. Pass `session_id` to continue the conversation.
- `sarvam_voice_agents {org_id, workspace_id, action?, api_key?}` — Voice Agents (Samvaad): `deployments` (default) or `campaigns` in a workspace. Needs the workspace `org_id` and `workspace_id` and a Voice Agents API key.

## Limits

- Sarvam 105B and Token Factory models are chat models; for speech, translation and transcription use the matching tool instead of asking a chat model to do it.
- `sarvam_stt` and `sarvam_dictate` take 30 seconds or less; use `sarvam_dictate_job` for a long recording.
- `sarvam_decide` returns probabilities only: no temperature, no streaming, and Sarvam Prism does not read images (use `clef` through `sarvam_chat`).
- Dubbing, Document AI and Dictate jobs are asynchronous and billed per request; do not send the same request twice.
- An error from the API names the status and message; report it to the user instead of retrying blindly.
