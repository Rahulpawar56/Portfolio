// HTML for the two contact-form emails. Every visitor-supplied value is escaped.

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const FONT = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "'Courier New',Consolas,monospace";

const shell = (preheader, title, bar, body, footer) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="dark" /><meta name="supported-color-schemes" content="dark" />
<title>${esc(title)}</title>
<style>
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(45,212,191,.55)}70%{box-shadow:0 0 0 10px rgba(45,212,191,0)}100%{box-shadow:0 0 0 0 rgba(45,212,191,0)}}
.fade-1{animation:fadeUp .7s ease both}.fade-2{animation:fadeUp .7s .2s ease both}.fade-3{animation:fadeUp .7s .4s ease both}
.cursor{animation:blink 1s steps(1) infinite}.dot{animation:pulse 2s infinite}
@media only screen and (max-width:620px){.container{width:100%!important}.pad{padding-left:24px!important;padding-right:24px!important}h1{font-size:24px!important}}
</style></head>
<body style="margin:0;padding:0;background-color:#0b0f14;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#0b0f14;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0b0f14" style="background-color:#0b0f14;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" class="container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background-color:#111820;border:1px solid #1f2a36;border-radius:14px;overflow:hidden;font-family:${FONT};">
<tr><td height="4" style="height:4px;line-height:4px;font-size:0;background:${bar[0]};background-image:linear-gradient(90deg,${bar[0]},${bar[1]});">&nbsp;</td></tr>
${body}
<tr><td align="center" style="padding:18px 40px;background-color:#0b0f14;border-top:1px solid #1f2a36;font-size:12px;line-height:1.6;color:#6b7c8f;">${footer}</td></tr>
</table></td></tr></table></body></html>`;

/** Thank-you email to the visitor. */
export function thankYouEmail({ name, ownerName, ownerTitle, githubUrl, linkedinUrl }) {
  const n = esc(name);
  const links = [
    githubUrl && `<a href="${esc(githubUrl)}" target="_blank" style="color:#2dd4bf;text-decoration:none;font-weight:600;">GitHub</a>`,
    linkedinUrl && `<a href="${esc(linkedinUrl)}" target="_blank" style="color:#2dd4bf;text-decoration:none;font-weight:600;">LinkedIn</a>`,
  ].filter(Boolean);
  const connect = links.length
    ? `<tr><td class="pad" style="padding:20px 40px 4px 40px;font-size:14px;color:#6b7c8f;">Meanwhile, find me on ${links.join(' &nbsp;&middot;&nbsp; ')}</td></tr>`
    : '';

  const body = `
<tr><td class="pad fade-1" style="padding:28px 40px 0 40px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0b0f14;border:1px solid #1f2a36;border-radius:10px;">
<tr><td style="padding:12px 16px;border-bottom:1px solid #1f2a36;">
<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff5f57;"></span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#febc2e;margin-left:6px;"></span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#28c840;margin-left:6px;"></span>
<span style="font-family:${MONO};font-size:12px;color:#6b7c8f;margin-left:14px;">message.status</span></td></tr>
<tr><td style="padding:16px;font-family:${MONO};font-size:14px;line-height:1.8;color:#9fb0c3;">
<span style="color:#2dd4bf;">$</span> receive --message<br /><span style="color:#28c840;">&#10003;</span> status: <span style="color:#f5b942;">"received"</span><br /><span style="color:#2dd4bf;">$</span> <span class="cursor" style="color:#2dd4bf;">&#9608;</span></td></tr></table></td></tr>
<tr><td class="pad fade-2" style="padding:32px 40px 8px 40px;">
<p style="margin:0 0 8px 0;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#2dd4bf;font-weight:600;"><span class="dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#2dd4bf;margin-right:8px;"></span>Message received</p>
<h1 style="margin:0 0 16px 0;font-size:30px;line-height:1.25;color:#ffffff;font-weight:700;">Hi ${n}, thanks for reaching out.</h1>
<p style="margin:0 0 16px 0;font-size:16px;line-height:1.7;color:#b8c4d2;">I've received your message and genuinely appreciate your interest in my profile and in working together.</p>
<p style="margin:0 0 8px 0;font-size:16px;line-height:1.7;color:#b8c4d2;">I'll review the details and reply to you personally.</p></td></tr>
<tr><td class="pad fade-3" style="padding:20px 40px 8px 40px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0b0f14;border:1px solid #1f2a36;border-radius:10px;"><tr>
<td width="50%" style="padding:16px 20px;border-right:1px solid #1f2a36;"><p style="margin:0 0 4px 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6b7c8f;">Status</p><p style="margin:0;font-size:15px;font-weight:700;color:#2dd4bf;">&#10003; Received</p></td>
<td width="50%" style="padding:16px 20px;"><p style="margin:0 0 4px 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6b7c8f;">Expected reply</p><p style="margin:0;font-size:15px;font-weight:700;color:#f5b942;">Within 24&ndash;48 hours</p></td>
</tr></table></td></tr>
${connect}
<tr><td class="pad" style="padding:28px 40px 32px 40px;">
<p style="margin:0 0 4px 0;font-size:15px;color:#b8c4d2;">Best regards,</p>
<p style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">${esc(ownerName)}</p>
<p style="margin:2px 0 0 0;font-family:${MONO};font-size:13px;color:#2dd4bf;">&lt;${esc(ownerTitle)} /&gt;</p></td></tr>`;

  return shell(
    'Your message has been received. I’ll get back to you soon.',
    'Thanks for reaching out',
    ['#2dd4bf', '#f5b942'],
    body,
    `You're receiving this because you contacted me through my portfolio website.<br />&copy; ${new Date().getFullYear()} ${esc(ownerName)}`,
  );
}

/** Notification email to the site owner. */
export function adminEmail({ name, email, subject, message, time }) {
  const n = esc(name);
  const e = esc(email);
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const body = `
<tr><td class="pad fade-1" style="padding:30px 40px 8px 40px;">
<p style="margin:0 0 8px 0;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#f5b942;font-weight:600;">New message</p>
<h1 style="margin:0 0 10px 0;font-size:26px;line-height:1.3;color:#ffffff;font-weight:700;">You have a new message from ${n}</h1>
<p style="margin:0;font-size:15px;line-height:1.6;color:#9fb0c3;">Someone just contacted you through your portfolio. Subject: <strong style="color:#e3eaf2;">${esc(subject)}</strong></p></td></tr>
<tr><td class="pad fade-2" style="padding:20px 40px 8px 40px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0b0f14;border:1px solid #1f2a36;border-radius:10px;">
<tr><td style="padding:18px 20px;border-bottom:1px solid #1f2a36;"><div style="font-size:17px;font-weight:700;color:#ffffff;">${n}</div><div style="font-size:13px;color:#2dd4bf;">${e}</div></td></tr>
<tr><td style="padding:12px 20px;border-bottom:1px solid #1f2a36;font-size:12px;color:#6b7c8f;"><span style="letter-spacing:1.5px;text-transform:uppercase;">Received</span> &nbsp;&middot;&nbsp; <span style="color:#b8c4d2;">${esc(time)}</span></td></tr>
<tr><td style="padding:20px;border-left:3px solid #f5b942;"><p style="margin:0 0 8px 0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6b7c8f;">Message</p>
<p style="margin:0;font-size:16px;line-height:1.7;color:#e3eaf2;">${esc(message).replace(/\r?\n/g, '<br />')}</p></td></tr></table></td></tr>
<tr><td class="pad" align="left" style="padding:24px 40px 32px 40px;"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
<td bgcolor="#f5b942" style="border-radius:8px;background-color:#f5b942;"><a href="${reply}" target="_blank" style="display:inline-block;padding:13px 26px;font-size:15px;font-weight:700;color:#0b0f14;text-decoration:none;border-radius:8px;">Reply to ${n} &rarr;</a></td></tr></table></td></tr>`;

  return shell(
    `New message from ${name} via your portfolio.`,
    'New portfolio message',
    ['#f5b942', '#2dd4bf'],
    body,
    'Sent automatically from your portfolio contact form.',
  );
}
