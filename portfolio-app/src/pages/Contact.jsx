import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Github, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { CONTACT_LIMITS as LIMITS, validateContact } from '../utils/validateContact';
import {
  buildHiddenFields,
  FORM_ACTION,
  isCoolingDown,
  markSent,
  returnUrlFor,
  SENT_PARAM,
} from '../utils/formSubmit';
import './Contact.css';

const MIN_FILL_TIME_MS = 3000; // Bots typically submit instantly.
const EMPTY_FORM = { name: '', email: '', subject: '', message: '', company: '' };

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className="icon-btn contact-copy"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      title={copied ? 'Copied' : 'Copy email address'}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}

const Contact = () => {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  // FormSubmit redirects back here with ?sent=1 after delivering the message.
  const [status, setStatus] = useState(() =>
    searchParams.get(SENT_PARAM) === '1'
      ? { state: 'success', message: 'Message sent.' }
      : { state: 'idle', message: '' },
  );
  const [mountedAt] = useState(() => Date.now()); // for the minimum fill-time check
  const formRef = useRef(null);

  // Drop ?sent=1 from the address so a refresh doesn't repeat the confirmation.
  useEffect(() => {
    if (searchParams.has(SENT_PARAM)) setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateContact(next));
    if (status.state === 'error') setStatus({ state: 'idle', message: '' });
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
    setErrors(validateContact(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = Object.keys(nextErrors)[0];
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    // Spam checks: hidden honeypot filled, or submitted faster than a person could type.
    if (values.company || Date.now() - mountedAt < MIN_FILL_TIME_MS) {
      setStatus({
        state: 'error',
        message: 'That was quicker than expected. Wait a moment, then send again.',
      });
      return;
    }

    if (isCoolingDown()) {
      setStatus({
        state: 'error',
        message: 'You just sent a message. Wait 30 seconds before sending another.',
      });
      return;
    }

    // Native POST (not fetch): FormSubmit only sends the visitor's thank-you email
    // for regular form submissions with its captcha step left on.
    markSent();
    setStatus({ state: 'sending', message: '' });
    formRef.current.submit();
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    maxLength: LIMITS[name],
    'aria-invalid': touched[name] && errors[name] ? 'true' : undefined,
    'aria-describedby': touched[name] && errors[name] ? `contact-${name}-error` : undefined,
  });

  const fieldError = (name) =>
    touched[name] && errors[name] ? (
      <p id={`contact-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  const isSending = status.state === 'sending';

  return (
    <div className="page-enter">
      <title>{`Contact · ${profile.shortName}`}</title>
      <header className="page-head">
        <h1 className="page-title" id="contact-title">
          Get in touch
        </h1>
        <p className="page-lead">
          Open to software engineering roles and conversations about backend, payments or platform
          work. Email is the fastest way to reach me.
        </p>
      </header>

      <div className="contact">
        <div className="contact-intro">
          <h2 className="contact-intro-title">Let’s work together</h2>
          <p className="contact-intro-text">
            I’m always interested in new opportunities and challenging engineering problems. Send a
            message and I’ll get back to you soon.
          </p>

          <ul className="contact-cards">
            <li className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <Mail size={20} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-label">Email</span>
                {/* <wbr> lets a narrow card break after "@" rather than mid-domain. */}
                <a href={`mailto:${profile.email}`} className="contact-email">
                  {profile.email.split('@')[0]}@<wbr />
                  {profile.email.split('@')[1]}
                </a>
              </span>
              <CopyEmailButton />
            </li>
            <li className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <Phone size={20} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-label">Phone</span>
                <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
              </span>
            </li>
            <li className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <MapPin size={20} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-label">Location</span>
                <span>{profile.location}</span>
              </span>
            </li>
            <li className="contact-card">
              <span className="contact-card-icon" aria-hidden="true">
                <Github size={20} />
              </span>
              <span className="contact-card-body">
                <span className="contact-card-label">GitHub</span>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  github.com/{profile.githubHandle}
                </a>
              </span>
            </li>
          </ul>
        </div>

        <form
          ref={formRef}
          className="card contact-form"
          action={FORM_ACTION}
          method="POST"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="contact-title"
        >
          <div className="form-group">
            <label htmlFor="contact-name" className="visually-hidden">
              Your name
            </label>
            <input
              type="text"
              autoComplete="name"
              placeholder="Your name"
              {...fieldProps('name')}
            />
            {fieldError('name')}
          </div>
          <div className="form-group">
            <label htmlFor="contact-email" className="visually-hidden">
              Your email
            </label>
            <input
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="Your email"
              {...fieldProps('email')}
            />
            {fieldError('email')}
          </div>
          <div className="form-group">
            <label htmlFor="contact-subject" className="visually-hidden">
              Subject (optional)
            </label>
            <input type="text" placeholder="Subject (optional)" {...fieldProps('subject')} />
            {fieldError('subject')}
          </div>
          <div className="form-group">
            <label htmlFor="contact-message" className="visually-hidden">
              Your message
            </label>
            <textarea rows="5" placeholder="Your message" {...fieldProps('message')} />
            <div className="field-meta">
              {fieldError('message')}
              <span className="char-count" aria-hidden="true">
                {values.message.length}/{LIMITS.message}
              </span>
            </div>
          </div>

          {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="_honey"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
            />
          </div>

          {/* FormSubmit control fields: subject line, reply-to, layout, auto-reply, return URL. */}
          {Object.entries(buildHiddenFields(values, returnUrlFor(window.location))).map(
            ([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ),
          )}

          <div className="form-footer">
            <button type="submit" className="btn btn-primary" disabled={isSending}>
              <Send size={16} aria-hidden="true" />
              {isSending ? 'Sending…' : 'Send message'}
            </button>
            <p
              className={`form-status form-status--${status.state}`}
              role={status.state === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {status.message}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
