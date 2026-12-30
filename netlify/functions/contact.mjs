import { createHash } from 'node:crypto';

// Operations enquiries share the main inbox until Liam confirms a dedicated recipient.
const recipients = { 'contact-main': 'info@nccg.ca', 'contact-operations': 'info@nccg.ca', 'contact-liam': 'liam@nccg.ca', 'contact-workbooks': 'info@nccg.ca' };
const subjects = { 'contact-main': 'NCCG — New website enquiry', 'contact-operations': 'NCCG Operations — New website enquiry', 'contact-liam': 'NCCG — New enquiry for Liam', 'contact-workbooks': 'NCCG — Workbook enquiry' };
const pages = { 'contact-main': 'https://nccg.ca/people/', 'contact-operations': 'https://nccg.ca/operations/', 'contact-liam': 'https://nccg.ca/liam/', 'contact-workbooks': 'https://nccg.ca/workbooks/' };
const topics = { consultation: 'Request a consultation', proposal: 'Request a proposal', question: 'Ask a question' };
const services = { 'project-management': 'Project Management Support', estimating: 'Estimating Support', operations: 'Operations Support' };
const allowedOrigins = new Set(['https://nccg.ca', 'https://www.nccg.ca']);
const reply = (status, error) => Response.json(error ? { error } : { ok: true }, {
  status, headers: { 'Cache-Control': 'no-store' },
});

export function createContactHandler({ env = process.env, verify = fetch, send = fetch } = {}) {
  return async request => {
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    // Preview sites set CONTACT_DRY_RUN=true: same-origin requests are validated but never emailed.
    const dryRun = env.CONTACT_DRY_RUN === 'true';
    const origin = request.headers.get('origin');
    const sameOrigin = Boolean(origin) && origin === new URL(request.url).origin;
    if (!(dryRun ? sameOrigin : allowedOrigins.has(origin))) return reply(403, 'Please send your message from nccg.ca.');
    if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return reply(415, 'Unsupported form format.');
    if (Number(request.headers.get('content-length')) > 24000) return reply(413, 'Your message is too long.');
    let body;
    try { body = await request.text(); } catch { return reply(400, 'Unable to read your message.'); }
    if (Buffer.byteLength(body) > 24000) return reply(413, 'Your message is too long.');
    const data = new URLSearchParams(body);
    if (!dryRun && data.has('preview-only')) return reply(403, 'Preview forms cannot send email.');
    if (data.get('bot-field')) return reply(200);
    const form = data.get('form-name');
    if (!Object.hasOwn(recipients, form)) return reply(400, 'Unknown contact form.');
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const phone = (data.get('phone') || '').trim();
    const message = (data.get('message') || '').trim();
    const company = (data.get('company') || '').trim();
    const topic = topics[data.get('topic')] || '';
    const service = data.get('topic') === 'proposal' ? services[data.get('service')] || '' : '';
    if (!name || name.length > 120 || /[\r\n]/.test(name) || !email || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || !message || message.length > 5000 || phone.length > 40 || (phone && !/^[+\d\s().-]{7,40}$/.test(phone)) || company.length > 160 || /[\r\n]/.test(company)) {
      return reply(400, 'Please check your name, email, phone and message (up to 5,000 characters).');
    }
    const secret = env.TURNSTILE_SECRET_KEY;
    const unavailable = () => reply(503, 'Security check unavailable. Please retry or email us directly.');
    if (!secret || (!dryRun && /^[123]x0{10}/.test(secret))) return unavailable();
    const tokens = data.getAll('cf-turnstile-response');
    const denied = () => reply(403, 'Security check failed. Please try again or email us directly.');
    if (tokens.length !== 1 || !tokens[0].trim() || tokens[0].length > 2048) return denied();
    try {
      const response = await verify('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', signal: AbortSignal.timeout(5000),
        body: new URLSearchParams({ secret, response: tokens[0] }),
      });
      if (!response.ok) return unavailable();
      const check = await response.json();
      const dummy = dryRun && secret === '1x0000000000000000000000000000000AA';
      if (check.success !== true || (!dummy && (check.hostname !== new URL(origin).hostname || check.action !== form))) return denied();
    } catch { return unavailable(); }
    if (dryRun) return reply(200);
    if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) return reply(503, 'Email is temporarily unavailable. Please email us directly.');
    const payload = {
      from: env.CONTACT_FROM_EMAIL,
      to: [recipients[form]],
      reply_to: email,
      subject: subjects[form],
      text: `Name: ${name}\n${company ? `Company: ${company}\n` : ''}Email: ${email}\nPhone: ${phone || 'Not provided'}\n${topic ? `Request: ${topic}${service ? ` (${service})` : ''}\n` : ''}Page: ${pages[form]}\n\n${message}`,
    };
    // Identical retries within ten minutes share a provider idempotency key.
    const key = createHash('sha256').update(JSON.stringify(payload) + Math.floor(Date.now() / 600000)).digest('hex');
    try {
      const result = await send('https://api.resend.com/emails', {
        method: 'POST', signal: AbortSignal.timeout(10000),
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `contact-${key}` },
        body: JSON.stringify(payload),
      });
      if (!result.ok) return reply(502, 'Your message could not be sent. Please try again or email us directly.');
      const receipt = await result.json();
      if (!receipt.id) return reply(502, 'Email delivery was not accepted. Please try again.');
      return reply(200);
    } catch {
      return reply(502, 'Email is temporarily unavailable. Please try again or email us directly.');
    }
  };
}

export default createContactHandler();
export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 5 },
};
