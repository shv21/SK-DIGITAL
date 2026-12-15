import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENQUIRIES_FILE = path.join(__dirname, 'data', 'enquiries.json');
const SUBSCRIBERS_FILE = path.join(__dirname, 'data', 'subscribers.json');

async function runTests() {
  const server = startServer(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, 'ok');

    // 2. Reject invalid payload
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: 'A', email: 'bad', phone: '123' }),
    });
    assert.equal(badRes.status, 400);

    // 3. Reject honeypot spam
    const spamRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Test User',
        phone: '9876543210',
        email: 'test@example.com',
        service: 'Website Development',
        description: 'Need a business website with WhatsApp integration.',
        website_url_honeypot: 'http://spam.example.com',
      }),
    });
    assert.equal(spamRes.status, 400);

    // 4. Accept valid enquiry
    const uniqueSuffix = Date.now();
    const validPayload = {
      fullName: 'Rohan Verma',
      businessName: 'Verma Traders',
      phone: '+91 9876543210',
      email: `rohan.${uniqueSuffix}@example.com`,
      service: 'Website Development',
      budget: '₹15,000 – ₹35,000',
      description: 'Looking for a responsive company website with WhatsApp enquiry flow.',
      submittedAfterMs: 4500,
    };

    const okRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validPayload),
    });
    assert.equal(okRes.status, 201);
    const okJson = await okRes.json();
    assert.ok(okJson.enquiryId);

    // 5. Reject duplicate submission
    const dupRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validPayload),
    });
    assert.equal(dupRes.status, 409);

    // Clean up test record from enquiries.json
    const saved = JSON.parse(await fs.readFile(ENQUIRIES_FILE, 'utf8'));
    const filtered = saved.filter((item) => item.id !== okJson.enquiryId);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(filtered, null, 2), 'utf8');

    // 6. Newsletter subscription validation & success
    const badNewsRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email' }),
    });
    assert.equal(badNewsRes.status, 400);

    const testSubEmail = `sub.${uniqueSuffix}@example.com`;
    const okNewsRes = await fetch(`${baseUrl}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testSubEmail }),
    });
    assert.equal(okNewsRes.status, 201);

    const subs = JSON.parse(await fs.readFile(SUBSCRIBERS_FILE, 'utf8'));
    const filteredSubs = subs.filter((item) => item.email !== testSubEmail);
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(filteredSubs, null, 2), 'utf8');

    console.log('All contact & newsletter API tests passed.');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
