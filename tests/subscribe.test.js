// Tests for lib/subscribe.js (newsletter signup → Brevo double opt-in),
// through the Cloudflare and Vercel wrappers.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/subscribe.js';
import { POST } from '../api/subscribe.js';

const env = { BREVO_API_KEY: 'test-key', BREVO_LIST_ID: '3', BREVO_DOI_TEMPLATE_ID: '7' };
let calls;

const post = (fields, headers = {}, e = env) => {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) body.set(k, v);
  return onRequestPost({ request: new Request('https://coach.gr/api/subscribe', { method: 'POST', body, headers }), env: e });
};

const mockFetch = (status) => {
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(status === 201 ? null : 'err', { status });
  };
};

beforeEach(() => { calls = []; mockFetch(201); });

test('valid signup calls Brevo double opt-in and redirects to check-email page', async () => {
  const res = await post({ name: 'Ελένη', email: ' Eleni@Example.gr ', consent: 'yes' });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), 'https://coach.gr/elegxe-email');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation');
  assert.equal(calls[0].init.headers['api-key'], 'test-key');
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    email: 'eleni@example.gr',
    attributes: { FIRSTNAME: 'Ελένη' },
    includeListIds: [3],
    templateId: 7,
    redirectionUrl: 'https://coach.gr/efxaristo',
  });
});

test('missing consent is rejected without calling Brevo', async () => {
  const res = await post({ email: 'a@b.gr' });
  assert.equal(res.status, 400);
  assert.equal(calls.length, 0);
});

test('invalid email is rejected without calling Brevo', async () => {
  const res = await post({ email: 'not-an-email', consent: 'yes' });
  assert.equal(res.status, 400);
  assert.equal(calls.length, 0);
});

test('honeypot submissions get a fake success and never reach Brevo', async () => {
  const res = await post({ email: 'bot@spam.com', consent: 'yes', website: 'http://spam' });
  assert.equal(res.status, 303);
  assert.equal(calls.length, 0);
});

test('Vercel handler reads Brevo settings from process.env', async () => {
  Object.assign(process.env, env);
  const body = new FormData();
  body.set('email', 'a@b.gr');
  body.set('consent', 'yes');
  const res = await POST(new Request('https://coach.gr/api/subscribe', { method: 'POST', body }));
  assert.equal(res.status, 303);
  assert.equal(calls[0].init.headers['api-key'], 'test-key');
  assert.equal(JSON.parse(calls[0].init.body).templateId, 7);
});

test('Brevo failure returns 502 instead of a fake success', async () => {
  mockFetch(400);
  const res = await post({ email: 'a@b.gr', consent: 'yes' });
  assert.equal(res.status, 502);
});

test('posts from another site are refused without calling Brevo', async () => {
  const res = await post({ email: 'a@b.gr', consent: 'yes' }, { origin: 'https://evil.example' });
  assert.equal(res.status, 403);
  assert.equal(calls.length, 0);
});

test('same-origin posts are accepted', async () => {
  const res = await post({ email: 'a@b.gr', consent: 'yes' }, { origin: 'https://coach.gr', 'sec-fetch-site': 'same-origin' });
  assert.equal(res.status, 303);
});

test('markup and control characters are stripped from the name', async () => {
  await post({ name: '<b>Ελένη</b>\n', email: 'a@b.gr', consent: 'yes' });
  assert.equal(JSON.parse(calls[0].init.body).attributes.FIRSTNAME, 'bΕλένη/b');
});

test('missing Brevo settings return 503 without calling Brevo', async () => {
  const res = await post({ email: 'a@b.gr', consent: 'yes' }, {}, {});
  assert.equal(res.status, 503);
  assert.equal(calls.length, 0);
});
