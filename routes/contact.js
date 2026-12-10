const express = require('express');
const router  = express.Router();

// Max lengths to guard against oversized payloads
const MAX_NAME    = 100;
const MAX_EMAIL   = 254;
const MAX_SUBJECT = 200;
const MAX_MESSAGE = 2000;
const EMAIL_RE    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the contact form payload.
 * Returns an array of error strings (empty = valid).
 */
function validateContact({ name, email, subject, message }) {
  const errors = [];

  if (!name || typeof name !== 'string' || !name.trim())
    errors.push('name is required.');
  else if (name.trim().length > MAX_NAME)
    errors.push(`name must be ${MAX_NAME} characters or fewer.`);

  if (!email || typeof email !== 'string' || !email.trim())
    errors.push('email is required.');
  else if (!EMAIL_RE.test(email.trim()))
    errors.push('email must be a valid email address.');
  else if (email.trim().length > MAX_EMAIL)
    errors.push(`email must be ${MAX_EMAIL} characters or fewer.`);

  if (!subject || typeof subject !== 'string' || !subject.trim())
    errors.push('subject is required.');
  else if (subject.trim().length > MAX_SUBJECT)
    errors.push(`subject must be ${MAX_SUBJECT} characters or fewer.`);

  if (!message || typeof message !== 'string' || !message.trim())
    errors.push('message is required.');
  else if (message.trim().length < 20)
    errors.push('message must be at least 20 characters.');
  else if (message.trim().length > MAX_MESSAGE)
    errors.push(`message must be ${MAX_MESSAGE} characters or fewer.`);

  return errors;
}

/**
 * POST /api/contact
 *
 * Accepts a contact form submission, validates it, and stores it in memory
 * for this session (no database or email service is connected by default).
 *
 * To wire up real email delivery, integrate a service such as Nodemailer +
 * Gmail / SendGrid / Resend and set the required credentials in .env.
 * Until then, the response clearly states the message was ACCEPTED but NOT
 * delivered — no false confirmation is sent.
 */
router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  // ── Validation ──────────────────────────────────────────────────────────
  const errors = validateContact({ name, email, subject, message });
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }

  // ── Sanitised payload ───────────────────────────────────────────────────
  const submission = {
    id:        Date.now(),
    name:      name.trim(),
    email:     email.trim().toLowerCase(),
    subject:   subject.trim(),
    message:   message.trim(),
    receivedAt: new Date().toISOString(),
  };

  // ── Log to console (replace with DB write or email send here) ───────────
  console.log('[CONTACT SUBMISSION]', JSON.stringify(submission, null, 2));

  // ── Honest response ─────────────────────────────────────────────────────
  res.status(200).json({
    success:   true,
    delivered: false,
    message:
      'Your message has been received by the server. ' +
      'Email delivery is not configured — no email has been sent yet. ' +
      'To enable delivery, integrate an email service (Nodemailer, SendGrid, Resend) ' +
      'and set the required credentials in the .env file.',
    submissionId: submission.id,
  });
});

module.exports = router;
