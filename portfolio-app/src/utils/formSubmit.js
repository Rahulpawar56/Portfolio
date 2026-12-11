// Contact-form delivery through FormSubmit (https://formsubmit.co): no account or keys.
//
// The form is submitted as a normal HTML POST (not fetch/AJAX) with FormSubmit's
// reCAPTCHA left on: FormSubmit only sends the visitor's auto-reply under those
// conditions. After the captcha, FormSubmit redirects back to `_next`.
//
// Optional: after activation FormSubmit emails a random alias; set it as
// VITE_FORMSUBMIT_ID in .env.local to keep the address out of the form action.

import { profile } from '../data/profile.js';

const target = import.meta.env?.VITE_FORMSUBMIT_ID || profile.email;
export const FORM_ACTION = `https://formsubmit.co/${encodeURIComponent(target)}`;

export const SENT_PARAM = 'sent';
export const COOLDOWN_MS = 30_000;
const COOLDOWN_KEY = 'contact:lastSent';

export function buildAutoReply(name) {
  return [
    `Hi ${name},`,
    '',
    'Thank you for reaching out through my portfolio. I’ve received your message and will connect with you soon.',
    '',
    'Best regards,',
    profile.name,
    `${profile.title} | ${profile.phoneDisplay}`,
    profile.email,
  ].join('\n');
}

/**
 * Hidden FormSubmit control fields for the current form values.
 * `returnUrl` is where FormSubmit sends the visitor after submitting.
 */
export function buildHiddenFields({ name, email, subject = '' }, returnUrl) {
  const cleanName = name.trim();
  const topic = subject.trim();
  return {
    _subject: `Portfolio: ${topic || 'New message'} from ${cleanName || 'a visitor'}`,
    _replyto: email.trim(),
    _template: 'table',
    _autoresponse: buildAutoReply(cleanName || 'there'),
    _next: returnUrl,
  };
}

export function returnUrlFor(location) {
  return `${location.origin}${location.pathname}?${SENT_PARAM}=1`;
}

export function isCoolingDown(now = Date.now()) {
  try {
    return now - (Number(localStorage.getItem(COOLDOWN_KEY)) || 0) < COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function markSent(now = Date.now()) {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(now));
  } catch {
    // Storage unavailable: the cooldown simply doesn't persist.
  }
}
