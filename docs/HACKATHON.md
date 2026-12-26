# Sarvam Year-End Hackathon — Submission Pack (Sarvam Code)

Everything a judge — or the leaderboard scanner — needs, mapped rule by rule to the
official hackathon page (https://www.sarvam.ai/year-end-hackathon).

- **Project:** Sarvam Code
- **Developer:** Sameer Sayyad (solo) · Discord `sameer336s` · https://sameer-sayyad.netlify.app
- **Repo (public):** https://github.com/Sameer336s/sarvam-code
- **Timeline:** Dec 25–30 · build sprint · submissions close Dec 30
- **Main track (submitted):** **Stop Procrastinating** — the agent turns a coding idea into
  executed, working software instead of leaving it as a chat reply.

---

## 1. Hard rules from the hackathon page — and where this repo stands

| Rule (from the official page) | Status | Where |
|---|---|---|
| Build with at least one Sarvam AI product | ✅ 12 products integrated | `README.md` → *Sarvam products used*, `docs/SARVAM-PRODUCTS.md` |
| Keep the repo **public** | ✅ public | https://github.com/Sameer336s/sarvam-code |
| **Commit daily** during the build sprint (streak points) | ✅ commits on Dec 26 (and CI builds every push) | git history |
| Scanner should *see* Sarvam product usage in code | ✅ `api.sarvam.ai` calls with product endpoints in `extensions/sarvam-tools/worker.js` and `agy_ide_bridge/pkg/opencode/` | see the integration map below |
| Share progress on social (tag **@SarvamAI** and **@SarvamForDevs**, `#SarvamYearEndHackathon`) | ⬜ to do during build week (form: *Add a social post*) | checklist §3 |
| Send leaderboard updates with the registered Luma email | ⬜ to do after each milestone (form: *Send a leaderboard update*) | checklist §3 |
| Live link (optional, worth points) | ✅ web playground: https://sam-ai-labs.netlify.app/ | `sarvam-studio-web/` |
| Demo video (optional, worth points) | ⬜ record a 2–3 min phone screen demo before Dec 30 | checklist §4 |
| Pick **one main track** when submitting | ✅ Stop Procrastinating | this file |
| Final submission details arrive on Discord before Dec 30 | ⬜ watch Discord; submit with this repo + demo | checklist §5 |
| Solo or team of up to 4 | ✅ solo | this file |
| Product feedback form (+points, counts once) | ⬜ submit one detailed feedback on a Sarvam product | https://tally.so/r/EqK2bo |

## 2. Sarvam integration map (what the scanner and judges will find)

All calls go to the official API with the `api-subscription-key` header. The key is the
user's own, stored in app-private storage, never in the repo.

| Product | Endpoint | Code |
|---|---|---|
| Sarvam 105B Conversations | `POST /v2/chat/completions` | `extensions/sarvam-tools/worker.js` (`sarvam_chat`), `agy_ide_bridge/pkg/opencode/sarvam_models.go` (provider) |
| Sarvam Prism | `POST /v2/systemone` | `worker.js` (`sarvam_decide`) |
| Saaras | `POST /speech-to-text` | `worker.js` (`sarvam_stt`) |
| Bulbul | `POST /text-to-speech` | `worker.js` (`sarvam_tts`) |
| Dictate | `POST /v2/dictate`, `POST /v2/dictate/jobs` | `worker.js` (`sarvam_dictate`, `sarvam_dictate_job`) |
| Mayura / Sarvam Translate | `POST /translate` | `worker.js` (`sarvam_translate`) |
| Document AI (Sarvam Vision) | `POST /doc-ai/v1/job/*` | `worker.js` (`sarvam_document`) |
| Content Studio — Dubbing | dubbing jobs API | `worker.js` (`sarvam_dub`) |
| Content Studio — Voice Cloning | voice-clone API | `worker.js` (`sarvam_voice_clone`) |
| Voice Agents (Samvaad) | Voice Agents API | `worker.js` (`sarvam_voice_agents`) |
| Cowork (Managed Agents) | Managed Agents API | `worker.js` (`sarvam_agent`) |
| Embeddings | `POST /v2/embeddings` | model table in the bridge |

## 3. Leaderboard (10%) — daily checklist for build week

1. **Commit at least once a day** — even small, real commits (the streak is scanned from the public repo).
2. **Post progress** on X/LinkedIn/Instagram → tag **@SarvamAI** and **@SarvamForDevs**, add
   **#SarvamYearEndHackathon** → submit the post URL in the *Add a social post* form.
3. **Fill *Send a leaderboard update*** after every milestone (registered Luma email): repo, live link,
   demo video URL, and the Sarvam products used (pick all 12).
4. **Product feedback** (+points, once): one detailed, honest feedback entry for a Sarvam product
   used while building (e.g. Bulbul v4 or the /v2 chat API) at https://tally.so/r/EqK2bo.

## 4. Demo video plan (2–3 minutes, phone screen recording)

1. 0:00–0:20 — The problem: "you can chat with AI on a phone, but you can't *ship* with it."
2. 0:20–0:50 — Open Sarvam Code → type in Hindi/Hinglish: *"ek countdown timer wali web app banao"*
3. 0:50–1:40 — The agent (Sarvam 105B Conversations) writes the files, shows diffs, runs the server in the terminal.
4. 1:40–2:10 — The built-in browser opens the live app. Speak a change (Saaras STT) and watch it apply.
5. 2:10–2:30 — Bulbul reads the agent's summary aloud. End card: repo + track + developer.

Upload to X (tag @SarvamAI @SarvamForDevs #SarvamYearEndHackathon) and/or YouTube; put the link
in the update form and in the README (space is reserved above).

## 5. Final submission (before Dec 30, details arrive on Discord)

Checklist to have ready:
- [ ] Public repo URL (this repo)
- [ ] Live link (https://sam-ai-labs.netlify.app/)
- [ ] Demo video URL
- [ ] Main track: Stop Procrastinating
- [ ] Team: Sameer Sayyad (solo), Discord `sameer336s`
- [ ] Sarvam products used: the 12 in the table above
- [ ] APK attached to a GitHub Release: https://github.com/Sameer336s/sarvam-code/releases

## 6. Judge review mapping (90%)

| What judges reward | Evidence in this repo |
|---|---|
| Working product, not a mock-up | Full agent loop: chat → file edits → terminal → browser preview |
| Real use of Sarvam products | 12 integrations, all direct API calls (`docs/SARVAM-PRODUCTS.md`) |
| India-first / multilingual | 10 Indian languages + English in chat, voice (Saaras/Bulbul/Dictate), translation (Mayura) |
| Reproducibility | Quickstart in README (install → key → chat), CI builds the APK on every push |
| Technical depth | Go bridge (70K lines), Kotlin app (332K), Termux terminal bundled, MCP tool system |
| Fit to the track | Stop Procrastinating: the app's whole loop exists to turn an idea into executed code, on the phone, in your language |

## 7. Honest notes

- The app requires an internet connection for the Sarvam cloud APIs (by design — all models run server-side).
- The API key is the user's own; the app has no backend, no account, no telemetry.
- Built on GPL-3.0; the repo keeps the upstream licence (see LICENSE).
