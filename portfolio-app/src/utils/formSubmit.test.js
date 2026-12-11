import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildHiddenFields, FORM_ACTION, isCoolingDown, returnUrlFor } from './formSubmit.js';

const values = { name: '  Asha Rao ', email: ' asha@example.com ', subject: 'Backend role' };

test('posts to the regular FormSubmit endpoint, not the AJAX one', () => {
  assert.match(FORM_ACTION, /^https:\/\/formsubmit\.co\/[^/]+$/);
  assert.doesNotMatch(FORM_ACTION, /\/ajax\//);
});

test('hidden fields set subject, reply-to, layout and return URL', () => {
  const f = buildHiddenFields(values, 'https://example.com/contact?sent=1');
  assert.equal(f._subject, 'Portfolio: Backend role from Asha Rao');
  assert.equal(f._replyto, 'asha@example.com');
  assert.equal(f._template, 'table');
  assert.equal(f._next, 'https://example.com/contact?sent=1');
});

test('captcha is never disabled (the auto-reply needs it on)', () => {
  assert.equal('_captcha' in buildHiddenFields(values, 'x'), false);
});

test('auto-reply thanks the sender by name', () => {
  const reply = buildHiddenFields(values, 'x')._autoresponse;
  assert.match(reply, /^Hi Asha Rao,/);
  assert.match(reply, /connect with you soon/);
});

test('blank subject and name fall back to sensible text', () => {
  const f = buildHiddenFields({ name: '', email: '', subject: '' }, 'x');
  assert.equal(f._subject, 'Portfolio: New message from a visitor');
  assert.match(f._autoresponse, /^Hi there,/);
});

test('return URL points back to the same page with ?sent=1', () => {
  assert.equal(
    returnUrlFor({ origin: 'https://rahul.dev', pathname: '/contact' }),
    'https://rahul.dev/contact?sent=1',
  );
});

test('cooldown is off when storage is unavailable', () => {
  assert.equal(isCoolingDown(), false);
});
