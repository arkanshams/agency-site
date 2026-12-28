import type { Metadata } from "next";
import { Mail, Phone, Send, MessageCircle, MapPin, Clock } from "lucide-react";
import { getContact } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { ContactForm } from "@/components/site/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "تماس — درخواست پروژه و مشاوره‌ی رایگان",
  description:
    "برای سفارش سایت، ربات یا نرم‌افزار پیام بدهید: فرم تماس، ایمیل، تلفن، تلگرام و واتساپ. مشاوره‌ی اولیه رایگان است و معمولاً تا ۲۴ ساعت جواب می‌دهم.",
  path: "/contact",
});

export default async function ContactPage() {
  const contact = await getContact();

  const channels = [
    {
      icon: Mail,
      label: "ایمیل",
      value: contact.email,
      href: `mailto:${contact.email}`,
      ltr: true,
    },
    {
      icon: Phone,
      label: "تلفن",
      value: contact.phoneDisplay,
      href: `tel:${contact.phone}`,
      ltr: true,
    },
    {
      icon: Send,
      label: "تلگرام",
      value: "پیام در تلگرام",
      href: contact.telegram,
      external: true,
    },
    {
      icon: MessageCircle,
      label: "واتساپ",
      value: "پیام در واتساپ",
      href: contact.whatsapp,
      external: true,
    },
  ];

  return (
    <>
      <JsonLd
        data={[organizationSchema(), breadcrumbSchema([{ name: "تماس", url: "/contact" }])]}
      />
      <PageHeader
        eyebrow="تماس"
        title="درباره‌ی پروژه‌تان بنویسید"
        description="چند خط کافی است. فرم را پر کنید یا در تلگرام و واتساپ پیام بدهید؛ معمولاً تا ۲۴ ساعت جواب می‌دهم و مشاوره‌ی اولیه رایگان است."
        breadcrumbs={[{ name: "تماس", href: "/contact" }]}
      />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {channels.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="group flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/30"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:gradient-brand group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs text-muted-foreground">{c.label}</span>
                    <span className="text-sm font-semibold">
                      {c.ltr ? <bdi dir="ltr">{c.value}</bdi> : c.value}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Hours + location */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-start gap-3 border-b border-border pb-4">
                <Clock className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">ساعات پاسخ‌گویی</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {contact.hours}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-4">
                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-bold">موقعیت</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {contact.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
