// Contact-form delivery: POSTs to our own serverless function (api/contact.js),
// which sends the owner notification and the visitor thank-you through Gmail SMTP.

export const COOLDOWN_MS = 30_000;
const COOLDOWN_KEY = 'contact:lastSent';
const ENDPOINT = '/api/contact';

export class ContactError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code; // 'not-configured' | 'failed'
  }
}

export function isCoolingDown(now = Date.now()) {
  try {
    return now - (Number(localStorage.getItem(COOLDOWN_KEY)) || 0) < COOLDOWN_MS;
  } catch {
    return false;
  }
}

function markSent(now) {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(now));
  } catch {
    // Storage unavailable: the cooldown simply doesn't persist.
  }
}

export function buildPayload({ name, email, subject = '', message, company = '' }) {
  return {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    company, // honeypot, must stay empty
  };
}

/**
 * Resolves with { thankYouSent } once the owner notification is delivered.
 * Rejects with ContactError otherwise.
 */
export async function sendContactMessage(values, { fetchImpl = fetch, now = Date.now() } = {}) {
  let response;
  try {
    response = await fetchImpl(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildPayload(values)),
    });
  } catch {
    throw new ContactError('failed', 'Network error');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ContactError(data?.error === 'not-configured' ? 'not-configured' : 'failed', data?.error || 'Send failed');
  }

  markSent(now);
  return { thankYouSent: Boolean(data.thankYouSent) };
}
