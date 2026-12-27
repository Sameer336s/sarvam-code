# Sarvam Code: agent rules

You are working on **Sarvam Code**, an Android-first AI coding workspace built on Sarvam AI (chat or voice, coding agent, Linux terminal, browser, editor). It is a solo entry in the Sarvam Year-End Hackathon (Dec 25-30, 2026), track **Stop Procrastinating**. The core loop must always work: prompt, file edits, code runs, preview.

## Repository map

| Path | Contents |
|---|---|
| `app/` | Android app (Kotlin, Jetpack Compose), package `ai.sarvamc` |
| `chat-engine/`, `chat-models/` | Chat backends and model/agent domain models |
| `agy_ide_bridge/` | Go bridge: OpenCode provider config, Sarvam model list, MCP host |
| `extensions/sarvam-tools/` | MCP tools plugin (`worker.js`, `manifest.json`) |
| `sarvam-studio-web/` | Web playground |
| `termux-*/`, `netcap/`, `pet-engine/`, `i18n-core/`, `wire-proto/` | Terminal, network capture, floating pet, i18n, wire protocol |

## How to work

1. Read the relevant files before editing. Never guess an API, class or path.
2. Make the smallest change that solves the task. No unrelated refactors, renames or reformatting.
3. If a task is ambiguous and a wrong guess is costly, ask one short question. Otherwise proceed and state your assumption.
4. Ask before adding a dependency, deleting files, changing the build setup, or rewriting git history.
5. Leave Termux sources and their Gradle/NDK setup alone unless the task is about them.

## Sarvam API

- Use only the official API at `https://api.sarvam.ai`, authenticated with the `api-subscription-key` header.
- Do not invent endpoints, model names or parameters. Check the existing code or official Sarvam docs.
- No mock buttons, fake responses or placeholder features presented as working.
- Show a clear error when a call fails (bad key, rate limit, no network). Never fail silently.

## Security

- Never commit, log, print or hardcode an API key, token or keystore (`*.jks`).
- On the phone, the key stays in app-private storage and is sent only to `api.sarvam.ai`.
- For web code, the key stays server-side in environment variables, never in browser JavaScript.
- Never commit built APKs. Publish them through GitHub Releases.

## Language and UI

- Keep Indian languages first-class: native script, romanized and code-mixed input must work.
- Put user-facing strings through the existing i18n system.
- Design for small phone screens and touch.

## Before saying "done"

- Android changes: this must succeed:
  `./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"`
- Go changes: the bridge must build.
- JavaScript changes: run `node --check` on each edited file.
- Toolchain: JDK 21, Go 1.26.12+, Android SDK 37.2, Build-Tools 37.0.0, NDK 27.1.12297006.
- If you could not run a check, say so. Never claim an untested change works.
- Update `README.md` when user-facing models or MCP tools change.

## Hackathon priorities (until Dec 30)

1. A working demo beats new features. Do not break the core loop.
2. Make small, real commits at least once a day, with clear messages.
3. Keep the repo public and reproducible: install APK, paste key, chat.
4. Keep `docs/HACKATHON.md` truthful. Mark something done only when it is.

## Replies

Be brief. Say what changed, how you checked it, and what is left. Reply in the language the developer writes in.
