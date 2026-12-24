import nodemailer from 'nodemailer';

const MAX_BODY_BYTES = 16 * 1024;
const DEFAULT_RECIPIENT = 'mtfnifra@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeader(text) {
  return String(text).replace(/[\r\n]+/g, ' ').trim();
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });

    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

function validateContactPayload(body) {
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return { isSpam: true };
  }

  if (!firstName || firstName.length > 80) {
    return { error: 'Please enter a valid first name (up to 80 characters).' };
  }
  if (!lastName || lastName.length > 80) {
    return { error: 'Please enter a valid last name (up to 80 characters).' };
  }
  if (!email || email.length > 160 || !EMAIL_PATTERN.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (message.length < 10 || message.length > 5000) {
    return { error: 'Message must be between 10 and 5000 characters.' };
  }

  return {
    data: {
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email,
      message,
    },
  };
}

function createTransporter() {
  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;
  const gmailUser = (process.env.GMAIL_USER || DEFAULT_RECIPIENT).trim();
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  const isLocalSmtp = smtpHost === '127.0.0.1' || smtpHost === 'localhost';
  if (!gmailAppPassword && !isLocalSmtp) {
    return null;
  }

  const transportConfig = {
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
  };

  if (gmailUser && gmailAppPassword) {
    transportConfig.auth = {
      user: gmailUser,
      pass: gmailAppPassword,
    };
  } else if (isLocalSmtp) {
    transportConfig.tls = { rejectUnauthorized: false };
  }

  return {
    transporter: nodemailer.createTransport(transportConfig),
    senderEmail: gmailUser,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const status = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    return sendJson(res, status, { ok: false, error: 'Invalid request payload.' });
  }

  const validation = validateContactPayload(body || {});
  if (validation.isSpam) {
    return sendJson(res, 200, { ok: true, message: 'Message received.' });
  }
  if (validation.error) {
    return sendJson(res, 400, { ok: false, error: validation.error });
  }

  const transportSetup = createTransporter();
  if (!transportSetup) {
    return sendJson(res, 503, {
      ok: false,
      error:
        'Email delivery is not configured yet. Please set GMAIL_USER and GMAIL_APP_PASSWORD in your environment variables, or use the Email Directly button.',
    });
  }

  const { fullName, email, message } = validation.data;
  const recipientEmail = (process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT).trim();
  const safeName = sanitizeHeader(fullName);
  const safeEmail = sanitizeHeader(email);
  const subject = `New Portfolio Contact Message from ${safeName}`;
  const timestamp = new Date().toISOString();

  const textBody = [
    'New Portfolio Contact Message',
    '=============================',
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Sent: ${timestamp}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #151214; color: #ffffff; border: 1px solid #5b2333; border-radius: 12px; overflow: hidden;">
      <div style="background: #5b2333; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">New Portfolio Contact Message</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #f3dbe2;">Submitted via your Developer Portfolio website</p>
      </div>
      <div style="padding: 24px;">
        <p style="margin: 0 0 10px; color: #e8b4c0;"><strong>Visitor Name:</strong> <span style="color: #ffffff;">${escapeHtml(fullName)}</span></p>
        <p style="margin: 0 0 18px; color: #e8b4c0;"><strong>Visitor Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #f3dbe2;">${escapeHtml(email)}</a></p>
        <div style="background: #1c171a; border-left: 3px solid #c08091; padding: 16px; border-radius: 6px; white-space: pre-wrap; color: #f3dbe2; line-height: 1.6;">${escapeHtml(message)}</div>
        <p style="margin: 18px 0 0; font-size: 12px; color: #9e7d88;">Received at ${escapeHtml(timestamp)} · Reply directly to respond to ${escapeHtml(fullName)}.</p>
      </div>
    </div>
  `;

  try {
    const info = await transportSetup.transporter.sendMail({
      from: `"${safeName} (Portfolio)" <${transportSetup.senderEmail}>`,
      to: recipientEmail,
      replyTo: `"${safeName}" <${safeEmail}>`,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return sendJson(res, 200, {
      ok: true,
      messageId: info.messageId,
      message: 'Your message has been sent successfully!',
    });
  } catch (error) {
    console.error('Contact email send error:', error);
    return sendJson(res, 502, {
      ok: false,
      error: 'Unable to send your message right now. Please try again or email directly.',
    });
  }
}
