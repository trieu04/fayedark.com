/**
 * Cloudflare Pages Function: POST /api/contact
 * - Nhận form-data (không JS → redirect 303) hoặc fetch (Accept: application/json → JSON)
 * - Honeypot + Turnstile + rate limit (KV tuỳ chọn) + validate bằng zod
 * - Gửi email qua Resend; lưu D1 nếu có binding DB
 */
import { z } from 'zod';

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  TURNSTILE_SECRET_KEY: string;
  RATE_LIMIT?: KVNamespace;
  DB?: D1Database;
}

type Lang = 'vi' | 'en';

const MSG = {
  vi: {
    invalid: 'Dữ liệu không hợp lệ',
    name: 'Vui lòng nhập họ tên',
    email: 'Email không hợp lệ',
    message: 'Nội dung tối thiểu 10 ký tự',
    consent: 'Vui lòng đồng ý với Chính sách bảo mật',
    rateLimited: 'Bạn gửi quá nhiều, vui lòng thử lại sau ít phút.',
    captcha: 'Xác minh chống spam thất bại, vui lòng thử lại.',
    sendFailed: 'Không gửi được email, vui lòng thử lại hoặc email trực tiếp cho chúng tôi.',
    replySubject: 'Fayedark đã nhận được liên hệ của bạn',
    replyBody: (n: string) =>
      `Chào ${n},\n\nCảm ơn bạn đã liên hệ Fayedark. Chúng tôi sẽ phản hồi trong 1–2 ngày làm việc.\n\n— Đội ngũ Fayedark`,
    sentPath: '/contact?sent=1',
  },
  en: {
    invalid: 'Invalid data',
    name: 'Please enter your name',
    email: 'Invalid email address',
    message: 'Message must be at least 10 characters',
    consent: 'Please accept the Privacy Policy',
    rateLimited: 'Too many requests, please try again in a few minutes.',
    captcha: 'Spam check failed, please try again.',
    sendFailed: 'Could not send your message, please try again or email us directly.',
    replySubject: 'Fayedark has received your message',
    replyBody: (n: string) =>
      `Hi ${n},\n\nThanks for contacting Fayedark. We'll get back to you within 1–2 business days.\n\n— The Fayedark team`,
    sentPath: '/en/contact?sent=1',
  },
} satisfies Record<Lang, unknown>;

const makeSchema = (m: (typeof MSG)[Lang]) =>
  z.object({
    name: z.string().trim().min(1, m.name).max(100),
    email: z.string().trim().email(m.email).max(200),
    company: z.string().trim().max(150).optional().default(''),
    product: z.string().trim().regex(/^[a-z0-9-]*$/).max(60).optional().default(''),
    message: z.string().trim().min(10, m.message).max(5000),
    consent: z.literal('yes', { message: m.consent }),
  });

const RATE_LIMIT_MAX = 5; // số lần gửi
const RATE_LIMIT_WINDOW = 60 * 10; // giây

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  let lang: Lang = 'vi';
  const reply = (status: number, body: { ok: boolean; error?: string }) => {
    if (wantsJson) return Response.json(body, { status });
    if (body.ok) return Response.redirect(new URL(MSG[lang].sentPath, request.url).toString(), 303);
    return new Response(body.error ?? 'Error', { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  };

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, error: MSG[lang].invalid });
  }
  if (form.get('lang') === 'en') lang = 'en';
  const m = MSG[lang];

  // 1. Honeypot: bot điền vào → giả vờ thành công
  if (String(form.get('website') ?? '').length > 0) return reply(200, { ok: true });

  const ip = request.headers.get('cf-connecting-ip') ?? '0.0.0.0';

  // 2. Rate limit (nếu có KV)
  if (env.RATE_LIMIT) {
    const key = `contact:${ip}`;
    const count = Number((await env.RATE_LIMIT.get(key)) ?? 0);
    if (count >= RATE_LIMIT_MAX) return reply(429, { ok: false, error: m.rateLimited });
    await env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: RATE_LIMIT_WINDOW });
  }

  // 3. Turnstile
  const token = String(form.get('cf-turnstile-response') ?? '');
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
  });
  const verifyData = (await verify.json()) as { success: boolean };
  if (!verifyData.success) return reply(400, { ok: false, error: m.captcha });

  // 4. Validate
  const parsed = makeSchema(m).safeParse(Object.fromEntries(form));
  if (!parsed.success) return reply(422, { ok: false, error: parsed.error.issues[0]?.message ?? m.invalid });
  const data = parsed.data;

  // 5. Lưu D1 (tuỳ chọn)
  if (env.DB) {
    await env.DB.prepare(
      'INSERT INTO leads (name, email, company, product, message, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(data.name, data.email, data.company, data.product, data.message, ip, new Date().toISOString())
      .run();
  }

  // 6. Gửi email cho team
  const sent = await sendEmail(env, {
    to: env.CONTACT_TO,
    reply_to: data.email,
    subject: `[Liên hệ] ${data.name}${data.product ? ` · ${data.product}` : ''}`,
    text: [
      `Họ tên: ${data.name}`,
      `Email: ${data.email}`,
      `Công ty: ${data.company || '-'}`,
      `Sản phẩm: ${data.product || 'Chung'}`,
      `Ngôn ngữ: ${lang}`,
      '',
      data.message,
    ].join('\n'),
  });
  if (!sent) return reply(502, { ok: false, error: m.sendFailed });

  // 7. Auto-reply (không chặn nếu lỗi)
  await sendEmail(env, {
    to: data.email,
    subject: m.replySubject,
    text: m.replyBody(data.name),
  });

  return reply(200, { ok: true });
};

async function sendEmail(
  env: Env,
  msg: { to: string; subject: string; text: string; reply_to?: string },
): Promise<boolean> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.CONTACT_FROM, ...msg }),
  });
  return res.ok;
}
