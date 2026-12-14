import type { APIRoute } from 'astro';
import { siteConfig } from '../../config.js';
import { defaultLang, isLang, languages, useTranslations, type Lang } from '../../i18n/index';

// Runs on demand on the Worker; every other route is prerendered at build time.
export const prerender = false;

/**
 * Cloudflare Email Service send binding (`send_email` in wrangler.jsonc, named EMAIL).
 * Typed here because the generated worker types only describe the older raw-MIME API.
 * https://developers.cloudflare.com/email-service/api/send-emails/workers-api/
 */
type EmailAddress = string | { email: string; name?: string };
interface EmailBinding {
  send(message: {
    from: EmailAddress;
    to: EmailAddress | EmailAddress[];
    subject: string;
    html?: string;
    text?: string;
    replyTo?: EmailAddress;
  }): Promise<{ messageId: string }>;
}

// Limits keep a single submission from carrying a huge payload into an email.
const MAX_LENGTH = { name: 100, email: 254, phone: 30, message: 5000 } as const;

// Subject values the form may post; labels live in contact.subjects.* in the locale files.
const subjects = ['quote', 'consultation', 'renovation', 'construction', 'other'] as const;
type Subject = (typeof subjects)[number];
const isSubject = (value: string): value is Subject => (subjects as readonly string[]).includes(value);

/** Escape text before it goes into email HTML, so visitors cannot inject markup or links. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Strip CR/LF so a value can never add lines to an email header (subject, reply-to). */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ');
}

function json(body: { success: boolean; message: string }, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/** The form posts its page language; fall back to the Referer path, then the default language. */
function detectLang(formValue: string | undefined, request: Request): Lang {
  if (isLang(formValue)) return formValue;
  const referer = request.headers.get('referer');
  if (referer) {
    try {
      const [, prefix] = new URL(referer).pathname.split('/');
      if (isLang(prefix)) return prefix;
    } catch {
      // ignore a malformed Referer
    }
  }
  return defaultLang;
}

/** Read a secret from the Cloudflare runtime first, then from .env (astro dev / node). */
function getSecret(locals: App.Locals, key: string): string | undefined {
  const runtimeEnv = (locals as { runtime?: { env?: Record<string, unknown> } }).runtime?.env;
  const fromRuntime = runtimeEnv?.[key];
  if (typeof fromRuntime === 'string' && fromRuntime) return fromRuntime;
  const fromBuild = (import.meta.env as Record<string, string | undefined>)[key];
  return fromBuild || undefined;
}

async function verifyTurnstile(secret: string, token: string, ip: string | null): Promise<boolean> {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error('Turnstile verification failed:', error);
    return false;
  }
}

export const POST: APIRoute = async ({ request, locals }) => {
  let t = useTranslations(defaultLang);
  try {
    const formData = await request.formData();
    const field = (key: string) => formData.get(key)?.toString().trim() ?? '';

    const lang = detectLang(field('lang'), request);
    t = useTranslations(lang);

    // Honeypot: real visitors never see or fill the "website" field. Pretend success for bots.
    if (field('website')) {
      return json({ success: true, message: t('contact.api.success') }, 200);
    }

    const name = field('name');
    const email = field('email');
    const phone = field('phone');
    const subject = field('subject');
    const message = field('message');
    const privacy = formData.get('privacy');

    if (!name || !email || !subject || !message || !privacy || !isSubject(subject)) {
      return json({ success: false, message: t('contact.api.required') }, 400);
    }

    if (
      name.length > MAX_LENGTH.name ||
      email.length > MAX_LENGTH.email ||
      phone.length > MAX_LENGTH.phone ||
      message.length > MAX_LENGTH.message
    ) {
      return json({ success: false, message: t('contact.api.tooLong') }, 400);
    }

    const emailRegex = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;
    if (!emailRegex.test(email)) {
      return json({ success: false, message: t('contact.api.invalidEmail') }, 400);
    }

    // Cloudflare Turnstile: enforced whenever TURNSTILE_SECRET_KEY is set.
    const turnstileSecret = getSecret(locals, 'TURNSTILE_SECRET_KEY');
    if (turnstileSecret) {
      const token = field('cf-turnstile-response');
      const ip = request.headers.get('CF-Connecting-IP');
      if (!token || !(await verifyTurnstile(turnstileSecret, token, ip))) {
        return json({ success: false, message: t('contact.api.captcha') }, 400);
      }
    }

    const runtimeEnv = (locals as { runtime?: { env?: { EMAIL?: EmailBinding } } }).runtime?.env;
    const mailer = runtimeEnv?.EMAIL;
    if (!mailer) {
      console.error('The EMAIL send_email binding is not configured (see wrangler.jsonc).');
      return json({ success: false, message: t('contact.api.sendFailed') }, 500);
    }

    // The business notification is written in the site's default language, and notes which
    // language the visitor wrote in so the reply can match it.
    const businessLang = defaultLang;
    const tb = useTranslations(businessLang);
    const subjectLabel = tb(`contact.subjects.${subject}`);
    const visitorLangLabel = languages[lang];
    const receivedOn = new Date().toLocaleDateString(`${businessLang}-CA`, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Toronto',
    });

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      phoneHref: escapeHtml(phone.replace(/[^\d+]/g, '')),
      message: escapeHtml(message),
      subject: escapeHtml(subjectLabel),
    };

    const row = (label: string, value: string) => `
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; font-weight: 600; color: #374151; width: 120px;">${label}</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb; color: #1f2937;">${value}</td>
            </tr>`;

    const businessEmailTemplate = `
    <!DOCTYPE html>
    <html lang="${businessLang}">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${tb('email.title')}</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #374151; background-color: #f9fafb;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #1f2937; padding: 30px 20px; text-align: center; border-radius: 12px 12px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">📬 ${tb('email.title')}</h1>
        </div>
        <div style="background: white; padding: 40px 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="border-left: 4px solid #e39344; padding-left: 20px; margin-bottom: 30px;">
            <h2 style="color: #1f2937; margin: 0 0 10px; font-size: 20px;">${tb('email.contactDetails')}</h2>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            ${row(tb('email.name'), safe.name)}
            ${row(tb('email.email'), `<a href="mailto:${safe.email}" style="color: #2563eb; text-decoration: none;">${safe.email}</a>`)}
            ${phone ? row(tb('email.phone'), `<a href="tel:${safe.phoneHref}" style="color: #2563eb; text-decoration: none;">${safe.phone}</a>`) : ''}
            ${row(tb('email.subject'), safe.subject)}
            ${row(tb('email.language'), visitorLangLabel)}
          </table>
          <div style="margin-top: 30px;">
            <h3 style="color: #1f2937; margin: 0 0 15px; font-size: 18px; border-left: 4px solid #e39344; padding-left: 15px;">${tb('email.message')}</h3>
            <div style="background: #f9fafb; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb;">
              <p style="margin: 0; white-space: pre-wrap; color: #374151;">${safe.message}</p>
            </div>
          </div>
          <div style="margin-top: 30px; text-align: center; padding: 20px; background: #fef3cd; border-radius: 8px; border: 1px solid #fbbf24;">
            <p style="margin: 0; color: #92400e; font-weight: 600;">⚡ ${tb('email.actionRequired', { language: visitorLangLabel })}</p>
          </div>
        </div>
        <div style="text-align: center; padding: 20px 0; color: #6b7280; font-size: 12px;">
          <p style="margin: 0;">
            ${tb('email.receivedOn', { date: receivedOn })}
          </p>
        </div>
      </div>
    </body>
    </html>
    `;

    // Only the business is emailed. The old confirmation email went to whatever address the
    // visitor typed, which let anyone use the form to send mail to strangers. The visitor's
    // address is used only as Reply-To, so the business can answer from its own mail client.
    const recipients = [siteConfig.email.to.business, siteConfig.email.to.owner].filter(Boolean);
    try {
      await mailer.send({
        from: { email: siteConfig.email.from.email, name: siteConfig.email.from.name[businessLang] },
        to: recipients,
        subject: singleLine(
          `${siteConfig.email.templates.businessNotification.subject[businessLang]} - ${subjectLabel}`,
        ),
        html: businessEmailTemplate,
        replyTo: singleLine(email),
      });
    } catch (error) {
      const code = (error as { code?: string }).code;
      console.error('Email sending failed:', code ?? '', error);
      const status = code === 'E_RATE_LIMIT_EXCEEDED' || code === 'E_DAILY_LIMIT_EXCEEDED' ? 429 : 502;
      return json({ success: false, message: t('contact.api.sendFailed') }, status);
    }

    return json({ success: true, message: t('contact.api.success') }, 200);
  } catch (error) {
    console.error('Contact form error:', error);
    return json({ success: false, message: t('contact.api.unexpected') }, 500);
  }
};
