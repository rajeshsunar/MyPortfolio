// Run with: npm test. Groq is replaced by a fake, so nothing leaves the computer and no key is needed.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.GROQ_API_KEY = 'test-key';
const { POST } = await import('../api/chat.js');

let calls, next, logs, visitor = 0;
const says = v => () => Response.json({ choices: [{ message: { content: typeof v === 'string' ? v : JSON.stringify(v) } }] });
globalThis.fetch = async (url, o) => { calls.push({ url, body: JSON.parse(o.body) }); return next(); };
console.error = (...a) => logs.push(a.join(' '));
beforeEach(() => { calls = []; logs = []; visitor++; next = says({ on_topic: true, answer: 'Fine.' }); });

const send = (body, { ip = `10.0.0.${visitor}`, origin = 'https://site.test' } = {}) => POST(new Request('https://site.test/api/chat', {
  method: 'POST', headers: { host: 'site.test', ...(origin && { origin }), 'x-forwarded-for': ip }, body: typeof body === 'string' ? body : JSON.stringify(body) }));
const match = o => ({ is_job: true, summary: 'Fits.', requirements: [], matches: [], experience: [], ...o });
const JOB = { job: 'We need a data analyst who knows Python, SQL and Docker.' };

test('a normal question is answered', async () => {
  const r = await send({ question: 'What has Rajesh done with Python?' });
  assert.equal(r.status, 200); assert.deepEqual(await r.json(), { answer: 'Fine.' });
});
test('empty requests get 400 and never reach Groq', async () => {
  for (const b of [{}, { question: '' }, { question: '   ' }, { job: ' ' }, { question: 7 }, { question: ['a'] }]) assert.equal((await send(b)).status, 400);
  assert.equal(calls.length, 0);
});
test('malformed requests get 400', async () => {
  for (const b of ['', 'not json', '{"question":', 'null']) assert.equal((await send(b)).status, 400);
  assert.equal(calls.length, 0);
});
test('too long requests get 413, the longest allowed ones pass', async () => {
  assert.equal((await send({ question: 'a'.repeat(301) })).status, 413);
  assert.equal((await send({ job: 'a'.repeat(4001) })).status, 413);
  assert.equal((await send({ question: 'a', more: 'a'.repeat(16000) })).status, 413);
  assert.equal(calls.length, 0);
  assert.equal((await send({ question: 'a'.repeat(300) })).status, 200);
  next = says(match()); assert.equal((await send({ job: 'a'.repeat(4000) })).status, 200);
});
test('another website, or none, gets 403', async () => {
  for (const origin of ['https://evil.test', null, 'null']) assert.equal((await send({ question: 'Hi' }, { origin })).status, 403);
  assert.equal(calls.length, 0);
});
test('only the current question reaches Groq, even if before is sent', async () => {
  await send({ question: 'Current question', before: [{ me: true, text: 'OLD-SECRET' }, { text: 'OLD-ANSWER' }] });
  const { messages } = calls[0].body;
  assert.deepEqual(messages.filter(m => m.role !== 'system'), [{ role: 'user', content: 'Current question' }]);
  assert.doesNotMatch(JSON.stringify(calls), /OLD-/);
});
test('a Groq failure tries the second model, then gives 502, and logs no text', async () => {
  next = () => new Response('{"error":"LEAK my question"}', { status: 500 });
  const r = await send({ question: 'my question' });
  assert.equal(r.status, 502); assert.deepEqual(await r.json(), { error: 'busy' });
  assert.deepEqual(logs, ['Groq openai/gpt-oss-120b 500', 'Groq openai/gpt-oss-20b 500']);
  logs = []; next = () => { throw new Error('LEAK my question'); };
  assert.equal((await send({ question: 'my question' })).status, 502);
  assert.doesNotMatch(logs.join(), /LEAK|question/);
});
test('invalid AI output gives 502, not a crash', async () => {
  for (const v of ['LEAK not json', 'null', '{}', { on_topic: 'yes', answer: 'x' }, { on_topic: true, answer: ' ' }, { on_topic: true }]) { next = says(v); assert.equal((await send({ question: 'Hi' })).status, 502); }
  visitor += 50;
  for (const v of ['{}', match({ requirements: null }), match({ requirements: [{ name: 'SQL', has: 'maybe' }] }), match({ matches: [null] })]) { next = says(v); assert.equal((await send(JOB)).status, 502); }
  assert.doesNotMatch(logs.join(), /LEAK/);
});
test('the second model takes over when the first fails', async () => {
  next = () => calls.length === 1 ? new Response('', { status: 429 }) : says({ on_topic: true, answer: 'Second.' })();
  assert.deepEqual(await (await send({ question: 'Hi' })).json(), { answer: 'Second.' });
});
test('the 11th request of one visitor gets 429, another visitor is not affected', async () => {
  for (let i = 0; i < 10; i++) assert.equal((await send({ question: 'Hi' }, { ip: '10.9.9.9' })).status, 200);
  const r = await send({ question: 'Hi' }, { ip: '10.9.9.9' });
  assert.equal(r.status, 429); assert.deepEqual(await r.json(), { error: 'limit' }); assert.equal(calls.length, 10);
  assert.equal((await send({ question: 'Hi' }, { ip: '10.9.9.8' })).status, 200);
});
test('unknown project ids and job titles are dropped', async () => {
  next = says(match({ matches: [{ id: 'made-up', why: 'x' }, { id: 'npl-predictor', why: 'Python' }], experience: [{ title: 'CEO of Google', why: 'x' }] }));
  const v = await (await send(JOB)).json();
  assert.deepEqual(v.matches, [{ id: 'npl-predictor', why: 'Python' }]); assert.deepEqual(v.experience, []);
});
test('duplicate requirements are merged before the score, the stricter one counts', async () => {
  next = says(match({ requirements: [{ name: 'Python', has: 'yes' }, { name: ' python ', has: 'yes' }, { name: 'PYTHON', has: 'partly' }, { name: 'Docker', has: 'partly' }, { name: 'CI/CD', has: 'yes' }, { name: 'CI-CD', has: 'yes' }, { name: 'C', has: 'partly' }, { name: 'C++', has: 'partly' }] }));
  const v = await (await send(JOB)).json();
  assert.deepEqual(v.met, ['CI/CD']); assert.deepEqual(v.partly, ['Python', 'Docker', 'C', 'C++']); assert.equal(v.score, 60); // (1 + 4 × 0.5) / 5
});
test('long AI texts are cut', async () => {
  next = says({ on_topic: true, answer: 'word '.repeat(900) });
  assert.ok((await (await send({ question: 'Hi' })).json()).answer.length <= 700);
  next = says(match({ summary: 'word '.repeat(900), matches: [{ id: 'npl-predictor', why: 'x'.repeat(900) }] }));
  const v = await (await send(JOB)).json(); assert.ok(v.summary.length <= 400 && v.matches[0].why.length <= 200);
});
test('an off-topic question gets the fixed reply', async () => {
  next = says({ on_topic: false, answer: 'The capital is Paris.' });
  assert.doesNotMatch((await (await send({ question: 'Capital of France?' })).json()).answer, /Paris/);
});
