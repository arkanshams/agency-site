import Link from "next/link";
import { Archive, Mail, MailOpen, ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa, truncate, cn } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState } from "@/components/admin/ui";
import { Avatar } from "@/components/ui/avatar";
import { toggleMessageRead, toggleMessageArchive } from "@/lib/actions/messages";

export const dynamic = "force-dynamic";

const filters = [
  { key: "all", label: "همه" },
  { key: "unread", label: "خوانده‌نشده" },
  { key: "archived", label: "بایگانی" },
];

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter = "all" } = await searchParams;

  const where =
    filter === "unread"
      ? { read: false, archived: false }
      : filter === "archived"
        ? { archived: true }
        : { archived: false };

  const messages = await prisma.contactMessage.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <AdminHeader
        title="پیام‌ها"
        description="درخواست‌ها و پیام‌های دریافتی از فرم تماس."
      />

      <div className="mb-6 flex gap-2">
        {filters.map((f) => (
          <Link
            key={f.key}
            href={`/admin/messages?filter=${f.key}`}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
              filter === f.key
                ? "gradient-brand border-transparent text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {messages.length === 0 ? (
        <EmptyState title="پیامی یافت نشد" description="در این بخش هنوز پیامی وجود ندارد." />
      ) : (
        <AdminCard>
          <ul className="divide-y divide-border">
            {messages.map((m) => (
              <li
                key={m.id}
                className={cn(
                  "flex items-center gap-4 p-4",
                  !m.read && "bg-primary/[0.03]"
                )}
              >
                <Avatar name={m.name} size={44} />
                <Link href={`/admin/messages/${m.id}`} className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{m.name}</span>
                    {!m.read && (
                      <span className="h-2 w-2 rounded-full bg-primary" />
                    )}
                    {m.service && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                        {m.service}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-sm text-muted-foreground">
                    {truncate(m.message, 80)}
                  </p>
                </Link>
                <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
                  {formatDateFa(m.createdAt)}
                </span>
                <div className="flex shrink-0 items-center gap-1">
                  <form action={toggleMessageRead.bind(null, m.id)}>
                    <button
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                      title={m.read ? "علامت‌گذاری نخوانده" : "علامت‌گذاری خوانده"}
                    >
                      {m.read ? (
                        <Mail className="h-4 w-4" />
                      ) : (
                        <MailOpen className="h-4 w-4" />
                      )}
                    </button>
                  </form>
                  <form action={toggleMessageArchive.bind(null, m.id)}>
                    <button
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                      title="بایگانی"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                  </form>
                  <Link
                    href={`/admin/messages/${m.id}`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-primary transition-colors hover:bg-muted"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </AdminCard>
      )}
    </>
  );
}
