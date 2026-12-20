import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:4173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
allowedOrigins.push(`http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`);

app.use(
  '/api',
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '64kb' }));

// Simple in-memory rate limit & duplicate-submission cache
const ipHits = new Map();
const recentFingerprints = new Map();

function sanitizeText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entries = (ipHits.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (entries.length >= 10) {
    ipHits.set(ip, entries);
    return true;
  }
  entries.push(now);
  ipHits.set(ip, entries);
  return false;
}

async function appendEnquiry(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let list = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) list = parsed;
  } catch {
    list = [];
  }
  list.push(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

async function sendNotificationEmail(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  const CONTACT_RECEIVER_EMAIL =
    process.env.CONTACT_RECEIVER_EMAIL || 'skdigitaltechnologies@gmail.com';
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Website Enquiry" <${SMTP_USER}>`,
    to: CONTACT_RECEIVER_EMAIL,
    replyTo: enquiry.email,
    subject: `New Enquiry: ${enquiry.service} — ${enquiry.fullName}`,
    text: [
      `Name: ${enquiry.fullName}`,
      `Business: ${enquiry.businessName || 'Not provided'}`,
      `Phone: ${enquiry.phone}`,
      `Email: ${enquiry.email}`,
      `Service: ${enquiry.service}`,
      `Budget: ${enquiry.budget || 'Not specified'}`,
      `Submitted At: ${enquiry.createdAt}`,
      '',
      'Project Description:',
      enquiry.description,
    ].join('\n'),
  });

  return { sent: true };
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    let subscribers = [];
    try {
      const raw = await fs.readFile(SUBSCRIBERS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) subscribers = parsed;
    } catch {
      subscribers = [];
    }

    if (subscribers.some((s) => s.email === email)) {
      return res.status(200).json({ message: 'You are already subscribed to SK Digital updates.' });
    }

    subscribers.push({
      id: crypto.randomUUID(),
      email,
      subscribedAt: new Date().toISOString(),
    });
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), 'utf8');

    return res.status(201).json({ message: 'Subscribed! Thank you for staying connected.' });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return res.status(500).json({ message: 'Unable to subscribe right now. Please try again.' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    if (isRateLimited(ip)) {
      return res.status(429).json({
        message: 'Too many enquiries sent recently. Please try again later or message us on WhatsApp.',
      });
    }

    const body = req.body || {};

    // Honeypot & bot timing check
    if (body.website_url_honeypot) {
      return res.status(400).json({ message: 'Invalid submission.' });
    }
    if (typeof body.submittedAfterMs === 'number' && body.submittedAfterMs < 1000) {
      return res.status(400).json({ message: 'Submission rejected by spam protection.' });
    }

    const fullName = sanitizeText(body.fullName, 120);
    const businessName = sanitizeText(body.businessName, 150);
    const phone = sanitizeText(body.phone, 30);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const service = sanitizeText(body.service, 120);
    const budget = sanitizeText(body.budget, 80);
    const description = sanitizeText(body.description, 2000);

    if (fullName.length < 2) {
      return res.status(400).json({ message: 'Please provide a valid full name.' });
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      return res.status(400).json({ message: 'Please provide a valid 10 to 15 digit phone number.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    if (!service) {
      return res.status(400).json({ message: 'Please select a required service.' });
    }
    if (description.length < 15) {
      return res.status(400).json({ message: 'Please share at least 15 characters about your project.' });
    }

    // Duplicate guard (10 min window)
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${email}|${phoneDigits}|${service}|${description}`)
      .digest('hex');

    const prevTs = recentFingerprints.get(fingerprint);
    if (prevTs && Date.now() - prevTs < 10 * 60 * 1000) {
      return res.status(409).json({
        message: 'A duplicate enquiry was already received recently.',
      });
    }
    recentFingerprints.set(fingerprint, Date.now());

    const enquiry = {
      id: crypto.randomUUID(),
      fullName,
      businessName,
      phone,
      email,
      service,
      budget,
      description,
      createdAt: new Date().toISOString(),
    };

    await appendEnquiry(enquiry);
    const emailResult = await sendNotificationEmail(enquiry).catch((err) => ({
      sent: false,
      reason: err.message,
    }));

    return res.status(201).json({
      message:
        'Thank you! Your enquiry has been received. Shubham will review your requirements and contact you shortly.',
      enquiryId: enquiry.id,
      emailDispatched: emailResult.sent,
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    return res.status(500).json({
      message: 'Unable to process your enquiry right now. Please reach out via WhatsApp.',
    });
  }
});

// Serve built frontend in production if dist/ exists
app.use(express.static(DIST_DIR));
app.get('*', async (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  try {
    await fs.access(path.join(DIST_DIR, 'index.html'));
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  } catch {
    return res.status(404).json({ message: 'Frontend build not found. Run npm run build first.' });
  }
});

export function startServer(port = PORT) {
  return app.listen(port, () => {
    console.log(`SK Digital API server listening on http://localhost:${port}`);
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  startServer();
}
