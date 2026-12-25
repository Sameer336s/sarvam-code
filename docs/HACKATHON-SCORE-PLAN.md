# Hackathon Score Plan — Sarvam Code

This is an execution checklist for the Sarvam Year-End Hackathon leaderboard. It records the scoring rules visible on the official hackathon page and the gaps visible in the repository/leaderboard snapshot shared by the project owner. It is not a claim that untested features have been approved by Sarvam.

## Current observed position

- Builder: Samir Akbar Sayyad
- Team: Zero
- Observed leaderboard rank: **29**
- Observed leaderboard points: **185**
- Observed stage: **Building (30 points)**
- Observed build days: **1**
- Observed approved posts: **5**
- Products displayed on the leaderboard row: **10**
- The row does not currently display Voice Agents.
- Repository README says a dedicated end-to-end IDE demo video is still pending.

The leaderboard is only 10% of the final score. Judges determine the other 90% from the submitted project, so a working, reproducible demonstration matters more than cosmetic score optimisation.

## Official scoring rules copied from the live hackathon page

| Category | Rule |
| --- | --- |
| Progress | Started 10; Building 30; Shipped 50. Only the latest stage counts. |
| Sarvam products | First 3 products used by real code features: 10 points each. Each additional product: 5 points. |
| Build streak | 5 points per qualifying build day. The page also advertises a 15-point bonus for committing on all 5 days. |
| Project score | 0–10 for each of five judging questions: works, Sarvam depth, usefulness, originality, polish (50 max). |
| Indian languages | 2 points per working Indian language, up to 10 languages (20 max). |
| Live link | 10 points once, for a link anyone can open and use. |
| Demo video | 10 points once, for a video showing the project working. |
| README | 5 additional points for clear setup steps. |
| Social posts | 4 points per approved post, up to 5 posts per day. |
| Product feedback | 10 points once, using the registered email. |

Always follow the current official page if the scoring rules change.

## Product audit

The owner-provided leaderboard snapshot displays these 10 products:

1. Sarvam 105B
2. Token Factory
3. Sarvam Prism
4. Saaras
5. Bulbul
6. Dictate
7. Mayura / Sarvam Translate
8. Document AI
9. Content Studio
10. Cowork

If all 10 are genuinely used by working features and accepted by the hackathon, the product score is:
- First 3: 3 × 10 = 30
- Next 7: 7 × 5 = 35
- **Total: 65 points**

The repository also declares a Voice Agents tool (sarvam_voice_agents) in extensions/sarvam-tools/manifest.json and implements workspace deployment/campaign listing in worker.js. However, the leaderboard snapshot does not display Voice Agents. This tool currently requires a separate Voice Agents API key plus org_id and workspace_id, and supports listing deployments or campaigns. Do not count it as an earned product until the feature is actually configured, successfully demonstrated, and appears as recognised on the leaderboard (or the organisers confirm it).

## Highest-priority execution plan

### P0 — Earn Shipped

- [ ] Submit the final hackathon submission.
- [ ] Ensure the public README has reproducible setup steps, prerequisites, API-key configuration, build instructions and a test checklist.
- [ ] Provide a working public live link or a real demo video.
- [ ] Confirm the profile stage changes from Building to Shipped.

Building → Shipped is a potential **+20 points** (50 − 30).

### P0 — Publish a real end-to-end demo

Record the actual Android app, not a mock-up. Keep API keys and personal data hidden.

Required sequence:
1. Launch Sarvam Code on Android.
2. Configure the Sarvam API key without exposing it.
3. Select Sarvam 105B and receive a real response.
4. Open a real project and ask the agent to inspect it.
5. Let the agent make a small, visible file edit.
6. Review the diff.
7. Run a relevant terminal command and show the real output.
8. Preview the result in the browser or app.
9. Demonstrate one additional Sarvam capability that succeeds live (for example Hindi-to-English translation, Saaras transcription, or Bulbul speech).
10. Show the repository and setup instructions.

Upload the recording publicly and add the exact video URL to the README and final submission.

### P1 — Verify every product shown on the leaderboard

For each product, keep evidence of the working feature and its successful API response. A README mention, manifest entry, or unused button is not proof of use.

| Product | Feature to demonstrate |
| --- | --- |
| Sarvam 105B | Real coding/chat response |
| Token Factory | Real response from one Token Factory model |
| Sarvam Prism | Real structured decision result |
| Saaras | Transcribe a real audio clip |
| Bulbul | Generate and play/save real speech |
| Dictate | Produce cleaned dictation from a real recording |
| Mayura / Sarvam Translate | Translate a real sample between supported languages |
| Document AI | Parse a real PDF/image or extract fields |
| Content Studio | Complete a real dubbing or voice-cloning operation |
| Cowork | Create/list an agent and complete a real agent turn |
| Voice Agents (not currently shown) | Configure its separate key/workspace and successfully list a deployment or campaign; confirm the hackathon recognises it |

Avoid demoing expensive or long-running operations unless the account has credits and the operation has been tested beforehand.

### P1 — Languages

The README lists 10 Indian languages for chat/TTS/translation and broader speech recognition coverage. Test each language separately in the actual app. Count only languages that work end-to-end in a feature that judges can reproduce. Keep a short test transcript or screenshot for each language.

### P1 — Build and test evidence

Run these commands from the repository root in a clean environment:

\`\`\`bash
./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
./gradlew :app:testDebugUnitTest
cd agy_ide_bridge && go test ./...
\`\`\`

Do not state that tests passed unless the commands complete successfully. Check the GitHub Actions Build APK workflow and attach the APK artifact/release from the successful run.

### P2 — Daily score maintenance

- Make a meaningful code commit on each remaining eligible hackathon day; do not create empty or misleading commits just to trigger a streak.
- Share up to 5 distinct, genuine build updates per day (4 points each, subject to approval).
- Complete the Sarvam product feedback form using the email used for hackathon registration.
- Recheck the leaderboard after updates are reviewed; do not assume a submission or post has been approved until the score changes.

## Submission quality checklist

- [ ] Exact APK tested on a clean Android device.
- [ ] App launches and the main workflow works.
- [ ] Sarvam API key is never committed, printed, or shown in the recording.
- [ ] At least one full agent workflow is demonstrated: inspect → edit → run → verify.
- [ ] At least one Indian-language workflow is demonstrated.
- [ ] Product integrations claimed in the submission have real evidence.
- [ ] README has clear setup steps.
- [ ] Demo video is public and linked.
- [ ] Live link is public and usable, if submitted for live-link points.
- [ ] Final submission is sent and the leaderboard stage shows Shipped.
- [ ] Product feedback form is submitted with the registered email.

## Important

Rank depends on other builders' scores and tie-break timing. This plan can maximise verifiable points and submission quality, but cannot guarantee a specific rank or a track win.
