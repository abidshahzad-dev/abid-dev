import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { POST } from '../src/app/api/chat/route';

// A stand-in for Cloudflare, so no key is needed and nothing is sent out.
const realFetch = globalThis.fetch;
let replies: string[] = [];
let sent: { url: string; authorization: string | null; messages: { role: string; content: string }[] }[] = [];

beforeEach(() => {
  process.env.CLOUDFLARE_ACCOUNT_ID = 'account';
  process.env.CLOUDFLARE_API_TOKEN = 'test-token';
  replies = [];
  sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), authorization: new Headers(init?.headers).get('authorization'), ...JSON.parse(String(init?.body)) });
    return Response.json({ result: { response: replies.shift() ?? 'Stores start at $2,000.' }, success: true });
  };
});
after(() => {
  globalThis.fetch = realFetch;
});

const question = { messages: [{ role: 'user', content: 'Can you build a shop?' }] };
const ask = (ip: string, body: unknown = question, origin = 'https://site.test') =>
  POST(new Request('https://site.test/api/chat', { method: 'POST', headers: { host: 'site.test', origin, 'x-forwarded-for': ip }, body: JSON.stringify(body) }));

test('the small model gets the conversation with matching site content, and its answer is passed on', async () => {
  const response = await ask('1.1.1.1', { messages: [{ role: 'user', content: 'Hi' }, { role: 'assistant', content: 'Hello' }, ...question.messages] });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'Stores start at $2,000.');
  assert.match(sent[0].url, /accounts\/account\/ai\/run\/@cf\/ibm-granite\/granite-4\.0-h-micro$/);
  assert.equal(sent[0].authorization, 'Bearer test-token');
  assert.deepEqual(sent[0].messages.map((message) => message.role), ['system', 'user', 'assistant', 'user']);
  assert.match(sent[0].messages[0].content, /CandySpoon/);
});

test('an invented price is written again, and never shown', async () => {
  replies = ['It costs $450.', 'Stores start at $2,000.'];
  assert.equal(await (await ask('2.2.2.2')).text(), 'Stores start at $2,000.');
  replies = ['It costs $450.', 'It costs $451.'];
  assert.equal((await ask('2.2.2.2')).status, 502);
});

test('a used-up daily limit is an error, so the chat can fall back', async () => {
  globalThis.fetch = async () => Response.json({ success: false, errors: [{ message: 'daily limit' }] }, { status: 429 });
  assert.equal((await ask('3.3.3.3')).status, 502);
});

test('other websites, bad input and too many questions are turned away', async () => {
  assert.equal((await ask('4.4.4.4', undefined, 'https://evil.test')).status, 403);
  assert.equal((await ask('4.4.4.4', { messages: 'x' })).status, 400);
  assert.equal(sent.length, 0);
  const statuses = [];
  for (let index = 0; index < 9; index++) statuses.push((await ask('5.5.5.5')).status);
  assert.deepEqual(statuses, [...Array(8).fill(200), 429]);
});

test('without the Cloudflare settings the route says it is not set up', async () => {
  delete process.env.CLOUDFLARE_API_TOKEN;
  assert.equal((await ask('6.6.6.6')).status, 503);
});
