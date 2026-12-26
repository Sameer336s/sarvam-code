# Hackathon Judge Validation — Sarvam Code

This document is an evidence checklist, not a claim that every test has already passed. Mark an item **PASS** only after running it on the exact commit and APK submitted to the hackathon. Attach a screenshot, short recording, CI run, or sanitized log for each important result.

## 1. Works — 10 points target

### Required end-to-end acceptance test

- [ ] Install the exact submitted APK on a clean supported Android device.
- [ ] Launch the app and create/open a real local project.
- [ ] Configure a valid Sarvam API key without exposing it.
- [ ] Select Sarvam 105B and receive a real response.
- [ ] Ask the coding agent to inspect a file and explain its role.
- [ ] Ask it to make a small, reviewable code change.
- [ ] Inspect the resulting diff and confirm the intended file changed.
- [ ] Run the relevant test/build command in the integrated terminal.
- [ ] Verify the output in the browser or app preview.
- [ ] Restart the app and confirm the configured provider remains available.

**Evidence to publish:** one uninterrupted screen recording showing prompt → file inspection → edit → diff → terminal execution → verified result.

## 2. Sarvam depth — 10 points target

Only count integrations that complete successfully using real Sarvam services. A model name, manifest declaration, tool schema, or documentation row is not sufficient evidence by itself.

| Integration | Live acceptance test | Evidence |
| --- | --- | --- |
| Sarvam 105B | Real coding/chat response | [ ] |
| Token Factory | Real response from a listed model | [ ] |
| Sarvam Prism | Structured decision response | [ ] |
| Saaras | Transcribe a real supported audio clip | [ ] |
| Bulbul | Generate and play/save real speech | [ ] |
| Dictate | Produce cleaned text from a real recording | [ ] |
| Mayura / Translate | Translate a real sample | [ ] |
| Document AI | Parse a real PDF or image | [ ] |
| Content Studio | Complete a real supported dubbing/voice operation | [ ] |
| Cowork | Complete a real managed-agent operation | [ ] |
| Voice Agents | Configure the separate workspace/key and complete a supported operation | [ ] |

For each test record: date, app commit, model/product, input type (never the secret), success/failure, sanitized response, and any credit/rate-limit constraints.

## 3. Usefulness — 10 points target

Demonstrate a specific problem solved for a real mobile developer:

1. A developer has only an Android phone and a project folder.
2. They describe a change in Hindi, English, or Hinglish.
3. The agent inspects the real project rather than inventing unseen files.
4. It edits code, runs a relevant command, and helps verify the outcome.

- [ ] Record one realistic task from an existing sample project.
- [ ] Explain the user problem and the measurable time/steps saved.
- [ ] Show the result, including limitations or failures honestly.

## 4. Originality — 10 points target

Sarvam Code is based on the GPL-3.0 Sarvam Code project. Be transparent about that foundation. The original contribution should be demonstrated as the Sarvam-centred Android workflow, not claimed as a wholly new IDE engine.

- [ ] Show Sarvam as the primary model/tool layer in the real workflow.
- [ ] Demonstrate a complete Indian-language-to-code task, not only translation in isolation.
- [ ] Explain what the Android-first integration makes possible that the upstream base does not provide out of the box.
- [ ] Attribute upstream components and document project-specific changes.

## 5. Polish — 10 points target

- [ ] README opens with a concise problem, solution, APK, live link, and demo.
- [ ] Demo is public, accessible without special permissions, and shows the submitted build.
- [ ] Screenshots are current and captured from the submitted build.
- [ ] Setup instructions work from a clean checkout.
- [ ] API-key setup and security boundaries are clear.
- [ ] CI build and automated tests pass on the submitted commit.
- [ ] Known limitations, supported Android versions, and network requirements are stated.
- [ ] No credentials, personal data, fake output, or unsupported product claims appear in the repo or demo.

## Build and test commands

Run from the repository root in a clean environment:

```bash
./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
./gradlew :app:testDebugUnitTest
(cd agy_ide_bridge && go test ./...)
```

Save the CI run URL and the exact commit SHA. Do not mark tests as passing unless each command exits successfully.

## Final evidence bundle

- [ ] Public repository URL
- [ ] Exact APK/release URL and SHA-256
- [ ] Public demo video URL
- [ ] Public live link (only if the live experience is functional and representative)
- [ ] Current screenshots
- [ ] Successful CI run
- [ ] Sanitized product test evidence
- [ ] Final hackathon submission confirmation

## Scoring integrity

The five judging dimensions are decided by the hackathon judges. This checklist can improve the quality and verifiability of the submission, but it cannot guarantee a 50/50 score, a leaderboard position, or a prize.
