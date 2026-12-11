import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_LIMITS, validateContact } from './validateContact.js';

const valid = { name: 'Asha Rao', email: 'asha@example.com', message: 'Hello, I would like to talk.' };

test('accepts a complete, valid message', () => {
  assert.deepEqual(validateContact(valid), {});
});

test('requires every field', () => {
  const errors = validateContact({ name: '', email: '', message: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name']);
});

test('treats whitespace-only input as empty', () => {
  const errors = validateContact({ name: '   ', email: ' ', message: '\n\t' });
  assert.equal(errors.name, 'Enter your name.');
  assert.equal(errors.email, 'Enter your email address.');
  assert.equal(errors.message, 'Enter a message.');
});

test('rejects malformed email addresses', () => {
  for (const email of ['asha', 'asha@', 'asha@example', 'as ha@example.com', '@example.com']) {
    assert.ok(validateContact({ ...valid, email }).email, `expected "${email}" to be rejected`);
  }
});

test('enforces minimum and maximum lengths', () => {
  assert.ok(validateContact({ ...valid, name: 'A' }).name);
  assert.ok(validateContact({ ...valid, message: 'Too short' }).message);
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(CONTACT_LIMITS.message + 1) }).message);
  assert.ok(validateContact({ ...valid, name: 'x'.repeat(CONTACT_LIMITS.name + 1) }).name);
});
