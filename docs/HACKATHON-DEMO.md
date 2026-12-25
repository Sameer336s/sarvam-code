# Sarvam Code — Hackathon demo guide

This guide is for recording a truthful, reproducible walkthrough of the current Android app.

## 3-minute recording plan

| Time | Show | Narration |
|---|---|---|
| 0:00–0:20 | App home screen and project workspace | “Sarvam Code brings an AI coding agent and development tools to Android.” |
| 0:20–0:45 | Settings and Sarvam provider configuration (hide the API key) | “The developer supplies their own Sarvam API key. Never show or record the key.” |
| 0:45–1:20 | Select a configured Sarvam model and send a real coding request | “The OpenCode agent uses the configured Sarvam provider to understand the task.” |
| 1:20–1:50 | Show the actual file diff or created file | “The important distinction is that the agent works with project files, not only chat replies.” |
| 1:50–2:20 | Run the project or a relevant command in the terminal | “The mobile workspace includes a terminal for executing and checking work.” |
| 2:20–2:40 | Preview the result in the built-in browser | “The developer can inspect the result without leaving the Android workspace.” |
| 2:40–3:00 | Show Sarvam Tools / MCP and the architecture diagram | “Sarvam speech, translation and other supported capabilities are exposed through the tools integration.” |

## Before recording

- Install the APK from the [latest GitHub Release](https://github.com/Sameer336s/sarvam-code/releases/latest).
- Use a test project and a working Sarvam API key with sufficient credits.
- Verify the chosen model is currently available to your account.
- Test the full workflow once before recording.
- Keep the API key, personal files, notifications and account details off-screen.
- Record the real app. Do not use mock UI, fabricated tool results or edited terminal output.

## Suggested live coding prompt

Use a small project that can be safely changed during the recording:

> Inspect this project. Explain its structure in simple Hindi, then add a small visible feature to the existing app. Show me the files you plan to change before editing. After the change, run the relevant test or build command and explain any errors.

Only claim the operations that the app successfully completes during the recording.

## Evidence checklist

- [ ] App launches on a real Android device.
- [ ] Sarvam API key is configured without exposing it.
- [ ] A Sarvam model returns a real response.
- [ ] The agent reads and changes a real project file.
- [ ] The terminal runs a real command.
- [ ] The result is shown in the preview or editor.
- [ ] At least one Sarvam MCP tool is invoked successfully.
- [ ] The recording includes the app version/build used.

## Known presentation gap

The repository currently links screenshots and the separate Bubble companion-app demo. A dedicated end-to-end Sarvam Code IDE recording should be added when it has been captured and verified. The Bubble video is not a substitute for an IDE demo.
