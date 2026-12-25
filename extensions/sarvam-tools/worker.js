// Sarvam Tools: Sarvam AI's model APIs as AntiGem plugin (MCP) tools.
// Docs: https://docs.sarvam.ai — every call sends the Sarvam API key in the api-subscription-key header.

const API = 'https://api.sarvam.ai';
// Cowork (Managed Agents) has its own base URL and its own auth headers.
const MANAGED_API = 'https://chat.sarvamclaw.sarvam.ai';
// Voice Agents (Samvaad) is a workspace API with a separate key.
const VOICE_AGENTS_API = 'https://apps.sarvam.ai/api/scheduling';

const KEY_STORE = 'sarvam_api_key';
const VOICE_AGENTS_KEY_STORE = 'sarvam_voice_agents_key';
// The bridge reads this file to add the Sarvam Code provider (Sarvam 105B, Token Factory, Prism) to the model picker.
const KEY_FILE = '~/.antigem_bridge/opencode/sarvam_api_key';
const AUDIO_DIR = '~/sarvam-audio';
const DOC_DIR = '~/sarvam-docs';

const CHAT_MODELS = [
  'sarvam-105b', 'sarvam-105b-conversations',
  'glm5.3', 'glm5.3-flash', 'gemma4',
  'deepseekv4.1-flash-1017', 'deepseekv4.1-flash-1214', 'deepseekv4-pro',
  'kimi-k3.1-pro', 'qwen38-27b',
];

// English + the 10 Indian languages that Sarvam 105B, Mayura and Bulbul all support.
const CORE_LANGUAGES = {
  english: 'en-IN', hindi: 'hi-IN', bengali: 'bn-IN', tamil: 'ta-IN', telugu: 'te-IN', gujarati: 'gu-IN',
  kannada: 'kn-IN', malayalam: 'ml-IN', marathi: 'mr-IN', punjabi: 'pa-IN', odia: 'od-IN',
};

// Accepts "Marathi", "mr" or "mr-IN"; anything else is passed through for the API to check.
function languageCode(value) {
  const v = String(value || '').trim();
  const low = v.toLowerCase();
  if (CORE_LANGUAGES[low]) return CORE_LANGUAGES[low];
  const match = Object.values(CORE_LANGUAGES).find((c) => c.toLowerCase() === low || c.slice(0, 2) === low);
  return match || v;
}

const REQUEST_TIMEOUT_MS = 120000;
const MAX_ATTEMPTS = 3;
const STATUS_HINTS = {
  401: 'Check the API key (sarvam_set_api_key).',
  403: 'The key was refused. Check the API key and that your account has access.',
  429: 'Rate limit or credits exhausted. Wait, or check your balance at dashboard.sarvam.ai.',
  503: 'Sarvam is busy. Try again shortly.',
};

// 429 and 503 mean the request was not processed, so any method may be sent again. Network errors and other
// 5xx are retried only for GET: a repeated POST could create (and bill) a second job.
async function send(url, init) {
  const isGet = init.method === 'GET';
  for (let attempt = 1; ; attempt++) {
    let res;
    try {
      res = await fetch(url, Object.assign({signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)}, init));
    } catch (e) {
      if (isGet && attempt < MAX_ATTEMPTS) { await sleep(1000 * attempt); continue; }
      const why = e && e.name === 'TimeoutError' ? 'timed out' : 'failed (' + ((e && e.message) || e) + ')';
      throw new Error('Request to Sarvam ' + why + '. Check the internet connection and try again.');
    }
    const retry = res.status === 429 || res.status === 503 || (isGet && res.status >= 500);
    if (!retry || attempt >= MAX_ATTEMPTS) return res;
    await sleep(1000 * attempt);
  }
}

const MIME = {
  wav: 'audio/wav', mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', opus: 'audio/opus',
  flac: 'audio/flac', aiff: 'audio/aiff', amr: 'audio/amr', wma: 'audio/x-ms-wma',
  mp4: 'video/mp4', mov: 'video/quicktime', mkv: 'video/x-matroska', webm: 'video/webm',
  avi: 'video/x-msvideo', flv: 'video/x-flv', wmv: 'video/x-ms-wmv',
  pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', tif: 'image/tiff', tiff: 'image/tiff',
};

function mimeOf(path) {
  const ext = String(path).split('.').pop().toLowerCase();
  return MIME[ext] || 'application/octet-stream';
}

function baseName(path) {
  const parts = String(path).split(/[\\/]/);
  return parts[parts.length - 1] || 'file';
}

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function storedKey() {
  const got = await chrome.storage.local.get(KEY_STORE);
  const key = (got && got[KEY_STORE]) || '';
  if (key) return String(key).trim();
  try {
    const text = await chrome.antigem.readFile({path: KEY_FILE});
    if (text && text.trim()) return text.trim();
  } catch (e) { /* no file yet */ }
  return '';
}

async function needKey() {
  const key = await storedKey();
  if (!key) throw new Error('No Sarvam API key saved. Call sarvam_set_api_key with the key from dashboard.sarvam.ai first.');
  return key;
}

function headers(key, json) {
  const h = {'api-subscription-key': key, 'Authorization': 'Bearer ' + key};
  if (json) h['Content-Type'] = 'application/json';
  return h;
}

// One request helper: JSON body, FormData body, or none. Pass extraHeaders to replace the default
// api-subscription-key headers (Managed Agents does not take that header).
async function request(url, key, method, body, extraHeaders) {
  const h = extraHeaders ? Object.assign({}, extraHeaders) : headers(key, false);
  let payload;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    h['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await send(url, {method: method || 'GET', headers: h, body: payload});
  const text = await res.text();
  if (!res.ok) throw new Error('Sarvam ' + url.replace(API, '').slice(0, 120) + ' answered ' + res.status + ': ' + text.slice(0, 600) + (STATUS_HINTS[res.status] ? ' ' + STATUS_HINTS[res.status] : ''));
  if (!text) return {};
  try { return JSON.parse(text); } catch (e) { return {raw: text}; }
}

function sarvamJson(path, key, body) {
  return request(API + path, key, 'POST', body);
}

function sarvamGet(path, key) {
  return request(API + path, key, 'GET');
}

async function fileBlob(path) {
  const b64 = await chrome.antigem.readFile({path, encoding: 'base64'});
  if (!b64) throw new Error('Could not read ' + path);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], {type: mimeOf(path)});
}

async function fileForm(path) {
  const form = new FormData();
  form.append('file', await fileBlob(path), baseName(path));
  return form;
}

// Poll check() every `everyMs` until it returns {done: true} or `maxWaitS` runs out.
async function waitFor(check, maxWaitS, everyMs) {
  const deadline = Date.now() + Math.max(0, maxWaitS) * 1000;
  for (;;) {
    const out = await check();
    if (out.done || Date.now() >= deadline) return out;
    await sleep(everyMs || 4000);
  }
}

function maxWait(args, fallback) {
  return typeof args.max_wait_s === 'number' && args.max_wait_s > 0 ? args.max_wait_s : fallback;
}

// ---------------------------------------------------------------- chat

async function chat(args) {
  const key = await needKey();
  const prompt = typeof args.prompt === 'string' ? args.prompt.trim() : '';
  if (!prompt) throw new Error('prompt is required');
  const model = args.model || 'sarvam-105b';
  if (!CHAT_MODELS.includes(model)) throw new Error('Unknown Sarvam model ' + model + '. Use one of: ' + CHAT_MODELS.join(', '));
  const messages = [];
  if (args.system) messages.push({role: 'system', content: String(args.system)});
  messages.push({role: 'user', content: prompt});
  const body = {model, messages};
  if (typeof args.temperature === 'number') body.temperature = args.temperature;
  const data = await sarvamJson('/v2/chat/completions', key, body);
  const choice = data && data.choices && data.choices[0];
  const content = choice && choice.message ? choice.message.content : '';
  if (!content) return JSON.stringify(data).slice(0, 2000);
  return content;
}

// ---------------------------------------------------------------- Sarvam Prism (Decisions API)

async function decide(args) {
  const key = await needKey();
  if (args.state === undefined || args.state === null) throw new Error('state is required: the text, object or array to decide on');
  if (!args.questions || typeof args.questions !== 'object' || Array.isArray(args.questions)) {
    throw new Error('questions is required: an object of question ID -> {type: "noul"|"choice"|"score", instructions, criteria}');
  }
  const model = args.model || 'sarvam-prism';
  if (model !== 'sarvam-prism' && model !== 'clef') throw new Error('model must be sarvam-prism (default) or clef');
  const data = await sarvamJson('/v2/systemone', key, {model, state: args.state, questions: args.questions});
  return JSON.stringify(data.answers || data);
}

// ---------------------------------------------------------------- translate

async function translate(args) {
  const key = await needKey();
  const input = typeof args.input === 'string' ? args.input : '';
  if (!input.trim()) throw new Error('input is required');
  if (!args.target_language_code) throw new Error('target_language_code is required, e.g. hi-IN');
  const source = args.source_language_code ? languageCode(args.source_language_code) : 'auto';
  const target = languageCode(args.target_language_code);
  // Mayura covers the core languages only; the other scheduled languages need Sarvam Translate.
  const core = Object.values(CORE_LANGUAGES);
  const extended = !core.includes(target) || (source !== 'auto' && !core.includes(source));
  const model = args.model || (extended ? 'sarvam-translate:v1' : 'mayura:v1');
  if (model === 'sarvam-translate:v1' && source === 'auto') {
    throw new Error('source_language_code is required with sarvam-translate:v1 (used for languages outside the core 11)');
  }
  const body = {input, source_language_code: source, target_language_code: target, model};
  if (args.mode) body.mode = args.mode;
  const data = await sarvamJson('/translate', key, body);
  return data.translated_text || JSON.stringify(data);
}

// ---------------------------------------------------------------- Bulbul (text to speech)

async function tts(args) {
  const key = await needKey();
  const text = typeof args.text === 'string' ? args.text : '';
  if (!text.trim()) throw new Error('text is required');
  if (!args.language_code) throw new Error('language_code is required, e.g. hi-IN');
  const model = args.model || 'bulbul:v4-flash';
  const body = {text, language_code: languageCode(args.language_code), model};
  if (args.speaker) body.speaker = args.speaker;
  const data = await sarvamJson('/text-to-speech', key, body);
  const audio = data && data.audios && data.audios[0];
  if (!audio) throw new Error('Sarvam returned no audio: ' + JSON.stringify(data).slice(0, 400));
  const path = AUDIO_DIR + '/tts-' + stamp() + '.wav';
  await chrome.antigem.writeFile({path, data: audio, encoding: 'base64'});
  return 'Saved speech to ' + path;
}

// ---------------------------------------------------------------- Saaras (speech to text)

async function stt(args) {
  const key = await needKey();
  if (!args.audio_path) throw new Error('audio_path is required');
  const form = await fileForm(args.audio_path);
  form.append('model', 'saaras:v4');
  form.append('mode', args.mode || 'transcribe');
  if (args.language_code) form.append('language_code', languageCode(args.language_code));
  const data = await request(API + '/speech-to-text', key, 'POST', form);
  const out = [];
  if (data.transcript) out.push(data.transcript);
  if (data.language_code) out.push('(language: ' + data.language_code + ')');
  return out.length ? out.join(' ') : JSON.stringify(data).slice(0, 2000);
}

// ---------------------------------------------------------------- Dictate

function addDictateFields(form, args) {
  if (args.language_code) form.append('language_code', args.language_code);
  if (args.mode) form.append('mode', args.mode);
  if (args.style) form.append('style', typeof args.style === 'string' ? args.style : JSON.stringify(args.style));
  if (args.vocabulary) form.append('vocabulary', typeof args.vocabulary === 'string' ? args.vocabulary : JSON.stringify(args.vocabulary));
  if (args.context) form.append('context', typeof args.context === 'string' ? args.context : JSON.stringify(args.context));
  if (args.output_rules) form.append('output_rules', args.output_rules);
  if (args.model) form.append('model', args.model);
}

// A clip of 30 seconds or less.
async function dictate(args) {
  const key = await needKey();
  if (!args.audio_path) throw new Error('audio_path is required (a clip of 30 seconds or less; for longer recordings use sarvam_dictate_job)');
  const form = await fileForm(args.audio_path);
  addDictateFields(form, args);
  const data = await request(API + '/v2/dictate', key, 'POST', form);
  return data.text || data.transcript || JSON.stringify(data).slice(0, 2000);
}

// A recording up to 1 hour, as an async job. Pass job_id to check a job that is still running.
async function dictateJob(args) {
  const key = await needKey();
  let jobId = args.job_id;
  if (!jobId) {
    const form = new FormData();
    if (args.audio_path) form.append('file', await fileBlob(args.audio_path), baseName(args.audio_path));
    else if (args.audio_url) form.append('audio_url', args.audio_url);
    else throw new Error('audio_path or audio_url is required');
    addDictateFields(form, args);
    const job = await request(API + '/v2/dictate/jobs', key, 'POST', form);
    jobId = job.job_id;
    if (!jobId) throw new Error('Sarvam did not return a job_id: ' + JSON.stringify(job).slice(0, 400));
  }
  const out = await waitFor(async () => {
    const st = await sarvamGet('/v2/dictate/jobs/' + encodeURIComponent(jobId), key);
    if (st.job_state === 'Completed') return {done: true, text: (st.result && (st.result.text || st.result.transcript)) || ''};
    if (st.job_state === 'Failed') return {done: true, error: (st.error && (st.error.message || st.error.code)) || 'job failed'};
    return {done: false, state: st.job_state || 'Accepted'};
  }, maxWait(args, 120), 4000);
  if (out.text !== undefined) return out.text;
  if (out.error) throw new Error('Dictate job ' + jobId + ' failed: ' + out.error);
  return 'Dictate job ' + jobId + ' is still ' + out.state + '. Call sarvam_dictate_job with job_id "' + jobId + '" to read the result.';
}

// ---------------------------------------------------------------- Document AI (Sarvam Vision)

function parseResultText(res) {
  const lines = [];
  const docs = (res && res.documents) || [];
  for (const doc of docs) {
    for (const page of doc.pages || []) {
      const blocks = (page.blocks || []).slice().sort((a, b) => (a.reading_order || 0) - (b.reading_order || 0));
      for (const block of blocks) if (block && block.text) lines.push(block.text);
    }
  }
  return lines.join('\n\n');
}

async function documentTool(args) {
  const key = await needKey();
  const action = args.action || 'parse';
  if (action !== 'parse' && action !== 'extract') throw new Error("action must be 'parse' or 'extract'");
  let jobId = args.job_id;
  if (!jobId) {
    if (!args.file_path) throw new Error('file_path is required (a PDF or page image on the phone)');
    const form = await fileForm(args.file_path);
    if (args.language) form.append('language', args.language);
    form.append('output_format', args.output_format || (action === 'parse' ? 'md' : 'json'));
    if (action === 'extract') {
      if (!args.schema) throw new Error('schema is required for extract: a JSON schema object of the fields to pull out');
      form.append('schema', typeof args.schema === 'string' ? args.schema : JSON.stringify(args.schema));
    }
    const job = await request(API + '/doc-ai/v1/job/' + action, key, 'POST', form);
    jobId = job.job_id;
    if (!jobId) throw new Error('Sarvam did not return a job_id: ' + JSON.stringify(job).slice(0, 400));
  }
  const out = await waitFor(async () => {
    const st = await sarvamGet('/doc-ai/v1/job/' + encodeURIComponent(jobId) + '/status', key);
    if (['completed', 'partially_completed'].includes(st.status)) return {done: true, status: st.status};
    if (['failed', 'rejected'].includes(st.status)) return {done: true, error: 'job ' + st.status + ': ' + JSON.stringify(st).slice(0, 300)};
    return {done: false, state: st.status || 'pending'};
  }, maxWait(args, 120), 5000);
  if (out.error) throw new Error('Document AI ' + out.error);
  if (!out.done) return 'Document AI job ' + jobId + ' is still ' + out.state + '. Call sarvam_document with job_id "' + jobId + '" and action "' + action + '" to read the result.';

  const res = await sarvamGet('/doc-ai/v1/job/' + encodeURIComponent(jobId) + '/results', key);
  if (action === 'extract') {
    return JSON.stringify(res.result !== undefined ? res.result : res).slice(0, 6000);
  }
  const text = parseResultText(res);
  if (!text) return JSON.stringify(res).slice(0, 2000);
  const path = DOC_DIR + '/' + baseName(args.file_path || 'document') + '-' + stamp() + '.md';
  try { await chrome.antigem.writeFile({path, data: text}); } catch (e) { /* the text is still returned below */ }
  return text.slice(0, 6000) + (text.length > 6000 ? '\n\n…(truncated; the full text is in ' + path + ')' : '');
}

// ---------------------------------------------------------------- Content Studio: dubbing

const DUB_TERMINAL = ['completed', 'partial_failure', 'failed', 'deleted'];

async function dub(args) {
  const key = await needKey();
  let jobId = args.job_id;
  if (!jobId) {
    if (!args.media_path) throw new Error('media_path is required (a video or audio file on the phone)');
    if (!Array.isArray(args.target_languages) || !args.target_languages.length) {
      throw new Error('target_languages is required: an array like ["hi-IN", "ta-IN"]');
    }
    const body = {src_lang: args.source_language || 'auto', target_langs: args.target_languages};
    if (Array.isArray(args.export_options) && args.export_options.length) body.export_options = args.export_options;
    if (typeof args.voice_cloning === 'boolean') body.voice_cloning = args.voice_cloning;
    if (args.num_speakers) body.num_speakers = args.num_speakers;
    if (args.register) body.register = args.register;
    body.job_name = args.job_name || baseName(args.media_path);
    const created = await sarvamJson('/dubbing/jobs', key, body);
    const data = created.data || created;
    jobId = data.job_id;
    if (!jobId || !data.upload_url) throw new Error('Sarvam did not return a job: ' + JSON.stringify(created).slice(0, 400));
    const blob = await fileBlob(args.media_path);
    const up = await fetch(data.upload_url, {
      method: 'PUT',
      headers: {'Content-Type': mimeOf(args.media_path), 'x-ms-blob-type': 'BlockBlob'},
      body: blob,
    });
    if (!up.ok) throw new Error('Uploading the media to the dubbing job failed: ' + up.status + ' ' + (await up.text()).slice(0, 300));
    await sarvamJson('/dubbing/jobs/' + encodeURIComponent(jobId) + '/start', key, {});
  }
  const out = await waitFor(async () => {
    const st = await sarvamGet('/dubbing/jobs/' + encodeURIComponent(jobId) + '/live-status', key);
    const d = st.data || st;
    if (DUB_TERMINAL.includes(d.status)) return {done: true, status: d.status, error: d.error_message};
    return {done: false, status: d.status || 'queued', progress: d.progress, step: d.current_step_label};
  }, maxWait(args, 90), 10000);
  if (!out.done) return 'Dubbing job ' + jobId + ' is still ' + out.status + (out.progress ? ' (' + out.progress + '%)' : '') + '. Call sarvam_dub with job_id "' + jobId + '" to check it again.';
  if (out.status === 'failed') throw new Error('Dubbing job ' + jobId + ' failed: ' + (out.error || 'no reason given'));
  const exp = await sarvamGet('/dubbing/jobs/' + encodeURIComponent(jobId) + '/export-status?limit=100', key);
  const list = (exp.data && (exp.data.exports || exp.data)) || [];
  const files = [];
  for (const item of Array.isArray(list) ? list : []) {
    if (item.status === 'completed' && !item.is_stale && item.download_url) {
      files.push({language: item.target_language, format: item.export_type, url: item.download_url});
    }
  }
  return JSON.stringify({job_id: jobId, status: out.status, files});
}

// ---------------------------------------------------------------- Content Studio: instant voice cloning

async function voiceClone(args) {
  const key = await needKey();
  const action = args.action || 'create';
  if (action === 'list') {
    const data = await sarvamGet('/voices', key);
    return JSON.stringify(data).slice(0, 4000);
  }
  if (action === 'create') {
    if (!args.name) throw new Error('name is required');
    if (!args.language) throw new Error('language is required, e.g. hi-IN');
    if (!args.audio_path) throw new Error('audio_path is required: a clear 10-15 second clip of one speaker');
    const form = await fileForm(args.audio_path);
    form.append('name', args.name);
    form.append('language', args.language);
    if (args.style) form.append('style', args.style);
    if (args.gender) form.append('gender', args.gender);
    if (typeof args.remove_background_noise === 'boolean') form.append('remove_background_noise', String(args.remove_background_noise));
    const data = await request(API + '/voices/create', key, 'POST', form);
    const d = data.data || data;
    return JSON.stringify({voice_id: d.voice_id, status: d.status, reference_text: d.reference_text});
  }
  if (action === 'speak') {
    if (!args.voice_id) throw new Error('voice_id is required');
    if (!args.text) throw new Error('text is required');
    const form = new FormData();
    form.append('voice_id', args.voice_id);
    form.append('text', args.text);
    if (args.language_code) form.append('language_code', args.language_code);
    const data = await request(API + '/voices/clone', key, 'POST', form);
    const audio = data.audio_b64 || data.audio;
    if (!audio) throw new Error('Sarvam returned no audio: ' + JSON.stringify(data).slice(0, 300));
    const path = AUDIO_DIR + '/clone-' + stamp() + '.wav';
    await chrome.antigem.writeFile({path, data: audio, encoding: 'base64'});
    return 'Saved cloned-voice speech to ' + path;
  }
  throw new Error("action must be 'create', 'list' or 'speak'");
}

// ---------------------------------------------------------------- Cowork (Managed Agents)

function managedHeaders(key) {
  return {'Authorization': 'Bearer ' + key, 'X-Panja-Origin': 'managed_agents'};
}

async function agent(args) {
  const key = await needKey();
  const action = args.action || 'list';
  if (action === 'list') {
    const data = await request(MANAGED_API + '/v2/agents', key, 'GET', undefined, managedHeaders(key));
    return JSON.stringify(data).slice(0, 4000);
  }
  if (action === 'create') {
    if (!args.name) throw new Error('name is required');
    const data = await request(MANAGED_API + '/v2/agents', key, 'POST', {name: args.name, instructions: args.instructions || ''}, managedHeaders(key));
    return JSON.stringify({id: data.id, name: data.name});
  }
  if (action === 'chat') {
    if (!args.agent_id) throw new Error('agent_id is required');
    if (!args.message) throw new Error('message is required');
    let sessionId = args.session_id;
    if (!sessionId) {
      const s = await request(MANAGED_API + '/v1/conversations', key, 'POST', {agentId: args.agent_id}, managedHeaders(key));
      sessionId = s.id;
      if (!sessionId) throw new Error('Could not start a session: ' + JSON.stringify(s).slice(0, 300));
    }
    const message = {id: crypto.randomUUID(), role: 'user', parts: [{type: 'text', text: args.message}]};
    const r = await request(MANAGED_API + '/v1/responses', key, 'POST', {id: sessionId, stream: false, message}, managedHeaders(key));
    const responseId = r.responseId || r.response_id || r.id;
    if (!responseId) throw new Error('Sarvam did not return a response id: ' + JSON.stringify(r).slice(0, 300));
    const base = '/v1/conversations/' + encodeURIComponent(sessionId) + '/responses/' + encodeURIComponent(responseId);
    const out = await waitFor(async () => {
      const st = await request(MANAGED_API + base + '/status', key, 'GET', undefined, managedHeaders(key));
      const status = st.status || (st.data && st.data.status);
      if (status === 'completed') return {done: true};
      if (status === 'failed') return {done: true, error: (st.error && st.error.message) || 'the turn failed'};
      if (status === 'requires_action') return {done: true, error: 'the agent is waiting for a tool result or an approval'};
      if (status === 'stopped') return {done: true, error: 'the turn was stopped'};
      return {done: false, status: status || 'in_progress'};
    }, maxWait(args, 90), 3000);
    if (out.error) throw new Error('Cowork turn ' + responseId + ': ' + out.error);
    if (!out.done) return 'Cowork turn ' + responseId + ' is still running in session ' + sessionId + '. Call sarvam_agent with action "chat", agent_id and session_id "' + sessionId + '" again to read the reply.';
    const res = await request(MANAGED_API + base, key, 'GET', undefined, managedHeaders(key));
    const texts = [];
    for (const item of res.output || []) {
      for (const part of item.parts || []) if (part.type === 'text' && part.text) texts.push(part.text);
    }
    return (texts.join('\n') || JSON.stringify(res).slice(0, 2000)) + '\n\n(session: ' + sessionId + ')';
  }
  throw new Error("action must be 'list', 'create' or 'chat'");
}

// ---------------------------------------------------------------- Voice Agents (Samvaad)

async function voiceAgents(args) {
  if (!args.org_id || !args.workspace_id) throw new Error('org_id and workspace_id are required (from the Voice Agents workspace)');
  let key = args.api_key;
  if (!key) {
    const got = await chrome.storage.local.get(VOICE_AGENTS_KEY_STORE);
    key = got && got[VOICE_AGENTS_KEY_STORE];
  }
  if (!key) throw new Error('No Voice Agents API key saved. Create one in Voice Agents -> Settings -> API keys and call this tool with api_key.');
  if (args.api_key) await chrome.storage.local.set({[VOICE_AGENTS_KEY_STORE]: args.api_key});
  const action = args.action || 'deployments';
  if (action !== 'deployments' && action !== 'campaigns') throw new Error("action must be 'deployments' or 'campaigns'");
  const url = VOICE_AGENTS_API + '/v1/orgs/' + encodeURIComponent(args.org_id) + '/workspaces/' + encodeURIComponent(args.workspace_id) + '/' + action;
  const res = await fetch(url, {headers: {'X-API-Key': key, 'Authorization': 'Bearer ' + key}});
  const text = await res.text();
  if (!res.ok) throw new Error('Voice Agents ' + action + ' answered ' + res.status + ': ' + text.slice(0, 600));
  return text.slice(0, 4000);
}

// ---------------------------------------------------------------- key + status

async function setKey(args) {
  const key = typeof args.api_key === 'string' ? args.api_key.trim() : '';
  if (!key) throw new Error('api_key is required');
  await chrome.storage.local.set({[KEY_STORE]: key});
  let saved = 'saved in the plugin';
  try {
    await chrome.antigem.writeFile({path: KEY_FILE, data: key});
    saved += ' and in ' + KEY_FILE + ' (the Sarvam Code models in the model picker appear after the app restarts OpenCode)';
  } catch (e) {
    saved += ' (could not write ' + KEY_FILE + ': ' + e.message + ')';
  }
  return 'Sarvam API key ' + saved + '.';
}

async function status() {
  const key = await storedKey();
  const va = await chrome.storage.local.get(VOICE_AGENTS_KEY_STORE);
  return JSON.stringify({
    api_key_saved: Boolean(key),
    voice_agents_key_saved: Boolean(va && va[VOICE_AGENTS_KEY_STORE]),
    chat_models: CHAT_MODELS,
    tools: [
      'sarvam_status', 'sarvam_set_api_key', 'sarvam_chat', 'sarvam_decide', 'sarvam_translate',
      'sarvam_tts', 'sarvam_stt', 'sarvam_dictate', 'sarvam_dictate_job', 'sarvam_document',
      'sarvam_dub', 'sarvam_voice_clone', 'sarvam_agent', 'sarvam_voice_agents',
    ],
  });
}

const TOOLS = {
  sarvam_status: status,
  sarvam_set_api_key: setKey,
  sarvam_chat: chat,
  sarvam_decide: decide,
  sarvam_translate: translate,
  sarvam_tts: tts,
  sarvam_stt: stt,
  sarvam_dictate: dictate,
  sarvam_dictate_job: dictateJob,
  sarvam_document: documentTool,
  sarvam_dub: dub,
  sarvam_voice_clone: voiceClone,
  sarvam_agent: agent,
  sarvam_voice_agents: voiceAgents,
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== 'mcp_tool_call') return;
  const run = TOOLS[message.tool];
  if (!run) return;
  Promise.resolve()
    .then(() => run(message.args || {}))
    .then((result) => sendResponse(typeof result === 'string' ? result : JSON.stringify(result)),
      (error) => sendResponse({isError: true, content: [{type: 'text', text: String((error && error.message) || error)}]}));
  return true;
});
