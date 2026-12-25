// Unit tests for the Sarvam Tools worker. fetch is stubbed: these check the requests we build and how errors are
// handled, not the live Sarvam API.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../../../../extensions/sarvam-tools/worker.js', import.meta.url), 'utf8');

function load(responses) {
  const calls = [];
  let listener;
  const context = {
    FormData, Blob, AbortSignal, atob, crypto,
    setTimeout: (fn) => setTimeout(fn, 0),
    fetch: async (url, init) => {
      calls.push({url, init});
      const next = responses.length > 1 ? responses.shift() : responses[0];
      if (next instanceof Error) throw next;
      return new Response(JSON.stringify(next.body ?? {}), {status: next.status ?? 200});
    },
    chrome: {
      storage: {local: {get: async () => ({sarvam_api_key: 'test-key'}), set: async () => {}}},
      antigem: {readFile: async () => '', writeFile: async () => {}},
      runtime: {onMessage: {addListener: (fn) => { listener = fn; }}},
    },
  };
  vm.runInNewContext(source, context);
  const call = (tool, args) => new Promise((resolve) => listener({type: 'mcp_tool_call', tool, args}, {}, resolve));
  return {call, calls};
}

const body = (call) => JSON.parse(call.init.body);
const LANGUAGES = [['Hindi', 'hi-IN'], ['Bengali', 'bn-IN'], ['Tamil', 'ta-IN'], ['Telugu', 'te-IN'], ['Gujarati', 'gu-IN'],
  ['Kannada', 'kn-IN'], ['Malayalam', 'ml-IN'], ['Marathi', 'mr-IN'], ['Punjabi', 'pa-IN'], ['Odia', 'od-IN']];

for (const [name, code] of LANGUAGES) {
  test(`${name}: translate and speech requests use ${code}`, async () => {
    const {call, calls} = load([{body: {translated_text: 'ok', audios: ['AA==']}}]);
    await call('sarvam_translate', {input: 'Hello', target_language_code: name});
    await call('sarvam_tts', {text: 'Hello', language_code: code.slice(0, 2)});
    assert.equal(body(calls[0]).target_language_code, code);
    assert.equal(body(calls[0]).model, 'mayura:v1');
    assert.equal(body(calls[1]).language_code, code);
  });
}

test('languages outside the core set use Sarvam Translate', async () => {
  const {call, calls} = load([{body: {translated_text: 'ok'}}]);
  await call('sarvam_translate', {input: 'Hello', source_language_code: 'en-IN', target_language_code: 'ur-IN'});
  assert.equal(body(calls[0]).model, 'sarvam-translate:v1');
});

test('429 is retried, then succeeds', async () => {
  const {call, calls} = load([{status: 429}, {body: {translated_text: 'नमस्ते'}}]);
  assert.equal(await call('sarvam_translate', {input: 'Hello', target_language_code: 'hi-IN'}), 'नमस्ते');
  assert.equal(calls.length, 2);
});

test('a network error on a POST is reported and not repeated', async () => {
  const {call, calls} = load([new TypeError('fetch failed')]);
  const out = await call('sarvam_chat', {prompt: 'Hi'});
  assert.match(out.content[0].text, /internet connection/);
  assert.equal(calls.length, 1);
});

test('an auth error explains what to do', async () => {
  const {call} = load([{status: 403}]);
  const out = await call('sarvam_chat', {prompt: 'Hi'});
  assert.match(out.content[0].text, /Check the API key/);
});

test('decision models are refused by sarvam_chat', async () => {
  const {call, calls} = load([{}]);
  assert.equal((await call('sarvam_chat', {prompt: 'Hi', model: 'clef'})).isError, true);
  assert.equal(calls.length, 0);
});

test('an unfinished Document AI job returns its job id instead of fetching results', async () => {
  const {call, calls} = load([{body: {status: 'processing'}}]);
  const out = await call('sarvam_document', {job_id: 'j1', max_wait_s: 0.001});
  assert.match(out, /j1 is still processing/);
  assert.ok(calls.every((c) => !c.url.endsWith('/results')));
});
