// Client-side validation for the contact form. Returns a map of field -> message.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const CONTACT_LIMITS = { name: 80, email: 120, subject: 120, message: 2000 };

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Enter your name.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Name must be under ${CONTACT_LIMITS.name} characters.`;

  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.email)
    errors.email = 'Enter a valid email address, like name@example.com.';

  const subject = (values.subject ?? '').trim();
  if (subject.length > CONTACT_LIMITS.subject)
    errors.subject = `Subject must be under ${CONTACT_LIMITS.subject} characters.`;

  if (!message) errors.message = 'Enter a message.';
  else if (message.length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Message must be under ${CONTACT_LIMITS.message} characters.`;

  return errors;
}
