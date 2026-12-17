import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPayload, sendContactMessage } from './sendContactMessage.js';

const values = { name: ' Asha Rao ', email: ' asha@example.com ', subject: '', message: ' Hello! ' };

function fakeFetch(status, json) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    return { ok: status >= 200 && status < 300, status, json: async () => json };
  };
  impl.calls = calls;
  return impl;
}

test('payload is trimmed and carries an empty honeypot', () => {
  assert.deepEqual(buildPayload(values), {
    name: 'Asha Rao',
    email: 'asha@example.com',
    subject: '',
    message: 'Hello!',
    company: '',
  });
});

test('POSTs JSON to /api/contact and reports thankYouSent', async () => {
  const fetchImpl = fakeFetch(200, { ok: true, thankYouSent: true });
  const result = await sendContactMessage(values, { fetchImpl });
  assert.deepEqual(result, { thankYouSent: true });
  assert.equal(fetchImpl.calls[0].url, '/api/contact');
  assert.equal(fetchImpl.calls[0].init.method, 'POST');
  assert.equal(JSON.parse(fetchImpl.calls[0].init.body).email, 'asha@example.com');
});

test('a failed thank-you does not fail the form', async () => {
  const fetchImpl = fakeFetch(200, { ok: true, thankYouSent: false });
  assert.deepEqual(await sendContactMessage(values, { fetchImpl }), { thankYouSent: false });
});

test('server not configured maps to not-configured', async () => {
  await assert.rejects(sendContactMessage(values, { fetchImpl: fakeFetch(500, { error: 'not-configured' }) }), {
    code: 'not-configured',
  });
});

test('other server errors map to failed', async () => {
  await assert.rejects(sendContactMessage(values, { fetchImpl: fakeFetch(502, { error: 'failed' }) }), { code: 'failed' });
});

test('network errors map to failed', async () => {
  const fetchImpl = async () => {
    throw new TypeError('offline');
  };
  await assert.rejects(sendContactMessage(values, { fetchImpl }), { code: 'failed' });
});
