import "server-only";

/**
 * Zero-dependency transactional email via the Resend HTTP API (uses `fetch`).
 *
 * Configure with env vars:
 *   RESEND_API_KEY   – your Resend API key (get one free at resend.com)
 *   MAIL_FROM        – verified sender, e.g. "Your Name <hello@example.com>"
 *   MAIL_TO          – where contact notifications are delivered (owner inbox)
 *
 * If RESEND_API_KEY is missing, email is skipped gracefully (logged in dev) so
 * the app keeps working without any mail provider configured.
 */

export interface SendEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; skipped: true }
  | { ok: false; error: string };

export async function sendEmail(
  input: SendEmailInput
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || "onboarding@resend.dev";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[email] skipped (RESEND_API_KEY not set) → to=${input.to} subject="${input.subject}"`
      );
    }
    return { ok: false, skipped: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: Array.isArray(input.to) ? input.to : [input.to],
        subject: input.subject,
        html: input.html,
        ...(input.text ? { text: input.text } : {}),
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return { ok: false, error: `Resend ${res.status}: ${detail.slice(0, 200)}` };
    }

    const data = (await res.json()) as { id?: string };
    return { ok: true, id: data.id ?? "" };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "unknown email error",
    };
  }
}

/** Escape user-provided text for safe inclusion in HTML email bodies. */
function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Branded HTML for the owner notification when a contact form is submitted. */
export function contactNotificationHtml(data: {
  name: string;
  email: string;
  phone?: string | null;
  service?: string | null;
  budget?: string | null;
  message: string;
}): string {
  const row = (label: string, value?: string | null) =>
    value
      ? `<tr><td style="padding:8px 12px;color:#64748b;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:8px 12px;color:#0f172a">${esc(value)}</td></tr>`
      : "";

  return `<!doctype html><html dir="rtl" lang="fa"><body style="margin:0;background:#f1f5f9;font-family:Tahoma,Arial,sans-serif">
  <div style="max-width:560px;margin:24px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0">
    <div style="background:linear-gradient(135deg,#0b1220,#16243d);padding:24px 28px;color:#f1f4f9;border-bottom:3px solid #e8a33d">
      <div style="font-size:18px;font-weight:800">درخواست پروژه‌ی جدید 🎉</div>
      <div style="opacity:.85;font-size:13px;margin-top:4px">یک پیام جدید از فرم تماس سایت</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${row("نام", data.name)}
      ${row("ایمیل", data.email)}
      ${row("تلفن", data.phone)}
      ${row("خدمت", data.service)}
      ${row("بودجه", data.budget)}
    </table>
    <div style="padding:16px 12px;border-top:1px solid #e2e8f0">
      <div style="color:#64748b;font-size:13px;margin:0 12px 8px">پیام:</div>
      <div style="color:#0f172a;line-height:1.9;white-space:pre-wrap;margin:0 12px">${esc(data.message)}</div>
    </div>
  </div>
  </body></html>`;
}

/** Auto-reply sent to the person who submitted the form. */
export function contactAutoReplyHtml(name: string, brand: string): string {
  return `<!doctype html><html dir="rtl" lang="fa"><body style="margin:0;background:#f1f5f9;font-family:Tahoma,Arial,sans-serif">
  <div style="max-width:560px;margin:24px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0">
    <div style="background:linear-gradient(135deg,#0b1220,#16243d);padding:24px 28px;color:#f1f4f9;border-bottom:3px solid #e8a33d;font-size:18px;font-weight:800">${esc(brand)}</div>
    <div style="padding:24px 28px;color:#0f172a;line-height:2;font-size:14px">
      <p>سلام ${esc(name)} عزیز،</p>
      <p>پیام شما با موفقیت دریافت شد. ممنون که تماس گرفتید 🙏</p>
      <p>در کوتاه‌ترین زمان ممکن (معمولاً کمتر از ۲۴ ساعت کاری) پاسخ شما را می‌دهم و درباره‌ی پروژه صحبت می‌کنیم.</p>
      <p style="color:#64748b;font-size:13px;margin-top:24px">با احترام،<br/>${esc(brand)}</p>
    </div>
  </div>
  </body></html>`;
}
