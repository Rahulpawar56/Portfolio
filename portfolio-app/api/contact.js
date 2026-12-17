/* global process */
// Vercel serverless function: POST /api/contact
// Sends (1) a notification to the site owner, then (2) a thank-you to the visitor,
// through the owner's own Gmail account. Credentials live in environment variables only.

import nodemailer from 'nodemailer';
import { validateContact } from '../src/utils/validateContact.js';
import { adminEmail, thankYouEmail } from './_lib/templates.js';

const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, MAIL_TO, OWNER_NAME, OWNER_TITLE, GITHUB_URL, LINKEDIN_URL } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: 'not-configured' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body ?? {};

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (body.company) return res.status(200).json({ ok: true, thankYouSent: false });

  const values = {
    name: clean(body.name, 80),
    email: clean(body.email, 120),
    subject: clean(body.subject, 120),
    message: String(body.message ?? '').trim().slice(0, 2000),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length) return res.status(400).json({ error: 'invalid', errors });

  const subject = values.subject || 'Portfolio enquiry';
  const ownerName = OWNER_NAME || 'Rahul Pawar';
  const time = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"${ownerName} Portfolio" <${GMAIL_USER}>`,
      to: MAIL_TO || GMAIL_USER,
      replyTo: `"${values.name.replace(/"/g, '')}" <${values.email}>`,
      subject: `New message: ${subject}`,
      html: adminEmail({ ...values, subject, time }),
      text: `From: ${values.name} <${values.email}>\nTime: ${time}\nSubject: ${subject}\n\n${values.message}`,
    });
  } catch (error) {
    console.error('Admin notification failed:', error?.message);
    return res.status(502).json({ error: 'failed' });
  }

  let thankYouSent = true;
  try {
    await transporter.sendMail({
      from: `"${ownerName}" <${GMAIL_USER}>`,
      to: values.email,
      replyTo: MAIL_TO || GMAIL_USER,
      subject: 'Thanks for reaching out',
      html: thankYouEmail({
        name: values.name,
        ownerName,
        ownerTitle: OWNER_TITLE || 'Software Developer',
        githubUrl: GITHUB_URL,
        linkedinUrl: LINKEDIN_URL,
      }),
      text: `Hi ${values.name},\n\nThank you for reaching out. I've received your message and will get back to you soon.\n\nBest regards,\n${ownerName}`,
    });
  } catch (error) {
    console.error('Thank-you email failed:', error?.message);
    thankYouSent = false; // the owner already has the message
  }

  return res.status(200).json({ ok: true, thankYouSent });
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}
