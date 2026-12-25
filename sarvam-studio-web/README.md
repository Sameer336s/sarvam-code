# Sarvam Studio

A fast, dependency-free Sarvam AI chat playground with a responsive interface, light/dark themes, multilingual prompts, model selection, and a server-side API proxy.

## Start

1. Use Node.js 18 or newer.
2. Copy `.env.example` to `.env.local` and set `SARVAM_API_KEY` to a **fresh** Sarvam API key.
3. Run `npm start`, then open <http://localhost:3000>.

The API key is read only by the local Node server. It is never sent to the browser; do not add it to frontend files or commit `.env.local`. The server binds to `127.0.0.1` by default.

## Deploy to Netlify

The repository-root `netlify.toml` publishes this app's `public/` folder and routes `/api/chat` to a Netlify Function. Import the `Sameer336s/sarvam-code` repository into Netlify with the repository root as the base directory. In **Site configuration → Environment variables**, add `SARVAM_API_KEY` with your new Sarvam key, then deploy or trigger a redeploy. Do not put the key in `index.html`, frontend JavaScript, or a committed `.env` file.

## Models

The model selector includes all 11 chat models listed in this repository's Sarvam Code provider (`agy_ide_bridge/pkg/opencode/sarvam_models.go`): Sarvam 105B, Sarvam 105B Conversations, GLM 5.3, GLM 5.3 Flash, Gemma 4 31B, DeepSeek V4.1 Flash 1017, DeepSeek V4.1 Flash 1214, DeepSeek V4 Pro, Kimi K3.1 Pro, Qwen 3.8 27B, and Clef. Chat requests use Sarvam's OpenAI-compatible `/v2/chat/completions` API.

The model IDs are allowlisted in `server.js` and mirrored in `public/index.html`. Keep both in sync with the Sarvam Code provider model table if the catalog changes. The app keeps the current conversation in memory only; refreshing the page clears it.
