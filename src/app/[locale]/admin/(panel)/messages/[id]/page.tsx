import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Mail,
  Phone,
  Trash2,
  Archive,
  Wallet,
  Wrench,
  Send,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa } from "@/lib/utils";
import { AdminCard } from "@/components/admin/ui";
import { Avatar } from "@/components/ui/avatar";
import { deleteMessage, toggleMessageArchive } from "@/lib/actions/messages";

export const dynamic = "force-dynamic";

export default async function MessageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();

  // Mark as read when opened.
  if (!message.read) {
    await prisma.contactMessage.update({ where: { id }, data: { read: true } });
  }

  const meta = [
    { icon: Mail, label: "ایمیل", value: message.email, ltr: true, href: `mailto:${message.email}` },
    message.phone && { icon: Phone, label: "تلفن", value: message.phone, ltr: true, href: `tel:${message.phone}` },
    message.service && { icon: Wrench, label: "خدمت", value: message.service },
    message.budget && { icon: Wallet, label: "بودجه", value: message.budget },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; ltr?: boolean; href?: string }[];

  return (
    <>
      <div className="mb-6">
        <Link
          href="/admin/messages"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به پیام‌ها
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <AdminCard className="p-6 lg:col-span-2">
          <div className="flex items-center gap-4 border-b border-border pb-5">
            <Avatar name={message.name} size={52} />
            <div>
              <h1 className="text-xl font-bold">{message.name}</h1>
              <p className="text-sm text-muted-foreground">
                {formatDateFa(message.createdAt)}
              </p>
            </div>
          </div>

          <div className="prose-content mt-6 max-w-none whitespace-pre-wrap leading-8">
            {message.message}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
            <a
              href={`mailto:${message.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl gradient-brand px-5 text-sm font-semibold text-primary-foreground"
            >
              <Send className="h-4 w-4" />
              پاسخ با ایمیل
            </a>
            <form action={toggleMessageArchive.bind(null, message.id)}>
              <button className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted">
                <Archive className="h-4 w-4" />
                {message.archived ? "خروج از بایگانی" : "بایگانی"}
              </button>
            </form>
            <form action={deleteMessage.bind(null, message.id)}>
              <button className="inline-flex h-11 items-center gap-2 rounded-xl border border-danger/30 bg-card px-5 text-sm font-medium text-danger transition-colors hover:bg-danger/10">
                <Trash2 className="h-4 w-4" />
                حذف
              </button>
            </form>
          </div>
        </AdminCard>

        <AdminCard className="h-fit p-6">
          <h2 className="mb-4 font-bold">اطلاعات تماس</h2>
          <ul className="space-y-4">
            {meta.map((m, i) => {
              const Icon = m.icon;
              const content = (
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-muted text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-xs text-muted-foreground">{m.label}</div>
                    <div className="text-sm font-medium" dir={m.ltr ? "ltr" : undefined}>
                      {m.value}
                    </div>
                  </div>
                </div>
              );
              return (
                <li key={i}>
                  {m.href ? (
                    <a href={m.href} className="transition-colors hover:text-primary">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        </AdminCard>
      </div>
    </>
  );
}
