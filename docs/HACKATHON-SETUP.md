# Sarvam Code — Hackathon Setup & Judge Guide

This guide is the shortest reproducible path from a fresh Android install to a real agentic coding task. It describes the intended app flow; verify each step on the exact APK you submit.

## 1. What Sarvam Code is

Sarvam Code is an Android-first development workspace. It combines a Compose-based Android UI with an OpenCode coding agent, a Go workspace bridge, a Termux terminal, a WebView browser, and a Sarvam Tools MCP extension.

![Sarvam Code architecture sketch](sarvam-code-architecture.svg)

## 2. System flow

1. The user opens a project in the Android workspace.
2. The user sends a coding task in chat or dictates it using a supported speech workflow.
3. OpenCode interprets the task and decides whether to answer, inspect files, edit code, run a command, or call a tool.
4. The local `agy_ide_bridge` connects OpenCode to the Sarvam provider and hosts the Sarvam Tools MCP extension.
5. When enabled and configured, the extension sends the requested Sarvam operation to `https://api.sarvam.ai`.
6. The agent can work with project files and terminal commands. The built-in browser can be used to inspect documentation or preview a local web app.
7. The agent returns a summary; the developer reviews the diff and verifies the result.

**Important boundaries:** Sarvam cloud API calls require an internet connection and a valid API key. The app is not an offline Sarvam client. Do not claim that every listed integration has been exercised in the demo unless it has.

## 3. Install and configure

1. Open [GitHub Releases](https://github.com/Sameer336s/sarvam-code/releases/latest) and download the APK asset for the latest release.
2. On Android, allow installation from the browser or file manager when prompted, then install the APK.
3. Open the app and navigate to **Settings → OpenCode → Providers → Sarvam AI**.
4. Create or copy a key from [Sarvam Dashboard](https://dashboard.sarvam.ai) and paste it into the provider configuration.
5. If you want agent tool access, enable **Settings → WebView Extensions → Sarvam Tools**, then enable the Sarvam Tools entry in **Settings → MCP**.
6. Select an available Sarvam chat model in the model picker.
7. Open a sample project and send the test task below.

The README currently documents the key location as app-private storage at `~/.antigem_bridge/opencode/sarvam_api_key`. Never place a real key in source files, screenshots, recordings, Git history, or the APK repository. Treat the key as a secret even if the app stores it locally.

## 4. Recommended judge demo (about 3 minutes)

Use a tiny project that can be understood at a glance. Record the phone screen with notifications hidden and a stable network connection.

### Demo script

**0:00–0:25 — The problem**
- Show Sarvam Code running on Android.
- Say: “A phone can chat with AI, but a developer needs an agent that can inspect a project, edit files, run commands and verify the result.”

**0:25–0:50 — Setup**
- Show the Sarvam provider selected and a model chosen.
- Do not reveal the API key. If showing settings, keep the key field masked.

**0:50–1:35 — Real agent task**
- Open a simple project.
- Ask: “Inspect this project. Find the main screen, explain its structure, then add a clear empty state and a retry button. Keep the existing style.”
- Show the agent reading files and making a real change. Do not use a pre-written fake transcript.

**1:35–2:15 — Execute and verify**
- Show the changed file or diff.
- Run the relevant build, test, or project command in the terminal.
- Show the actual command output. If the build fails, show the failure honestly and explain the next debugging step.

**2:15–2:45 — Sarvam-native capability**
- Demonstrate one working Sarvam feature such as Hindi chat, translation, speech-to-text, or text-to-speech.
- Show the actual response from the service. Avoid listing integrations that you have not tested live.

**2:45–3:00 — Close**
- Summarise the workflow: prompt → agent → real project edit → terminal → verified output.
- Show the repository and setup guide.

## 5. Pre-submission verification checklist

- [ ] Install the exact release APK on a clean Android device.
- [ ] Confirm app launch and project/workspace access.
- [ ] Confirm the Sarvam key can be entered without appearing in logs, screenshots or source.
- [ ] Confirm a Sarvam chat request succeeds with the selected model.
- [ ] Confirm one real agent file edit and inspect the diff.
- [ ] Run a relevant command and capture its real output.
- [ ] Confirm the browser preview if the chosen demo project uses one.
- [ ] If MCP is part of the demo, enable it and test one tool end-to-end.
- [ ] Capture fresh screenshots from the submitted build.
- [ ] Run the repository's documented Gradle and Go tests; publish results only after they pass.
- [ ] Check the release asset, version, permissions and API-key handling before submission.

## 6. What judges should look for

- **Usefulness:** a real coding task is completed, not merely discussed.
- **Sarvam integration:** show at least one actual Sarvam model or product call.
- **India-first UX:** demonstrate Hindi or another supported Indian language naturally.
- **Agentic execution:** show file access, an edit, command execution and a reviewed result.
- **Reproducibility:** the repository, APK, configuration steps and evidence are easy to find.

## 7. Honest demo status

The Bubble companion application is a separate floating assistant app. Its demo video is not a Sarvam Code IDE walkthrough and should not be presented as one. Replace this note after publishing a dedicated recording of the actual Sarvam Code build.
