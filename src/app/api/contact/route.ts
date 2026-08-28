import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";
import { siteConfig } from "@/config/site";
import {
  sendEmail,
  contactNotificationHtml,
  contactAutoReplyHtml,
} from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "داده‌های ارسالی معتبر نیست", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      null;

    // 1) Persist the message (source of truth — always saved).
    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        service: data.service || null,
        budget: data.budget || null,
        message: data.message,
        ip,
      },
    });

    // 2) Fire notification + auto-reply emails (best-effort, never blocks success).
    const owner = process.env.MAIL_TO || siteConfig.contact.email;
    await Promise.allSettled([
      sendEmail({
        to: owner,
        replyTo: data.email,
        subject: `درخواست پروژه‌ی جدید از ${data.name}`,
        html: contactNotificationHtml(data),
      }),
      sendEmail({
        to: data.email,
        subject: `پیام شما دریافت شد — ${siteConfig.brand}`,
        html: contactAutoReplyHtml(data.name, siteConfig.brand),
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "خطای سرور" }, { status: 500 });
  }
}
