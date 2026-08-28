import Link from "next/link";
import {
  FileText,
  Briefcase,
  Star,
  Inbox,
  Mail,
  Wrench,
  ArrowLeft,
  Eye,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa, toFaDigits, truncate } from "@/lib/utils";
import { AdminHeader, StatCard, AdminCard } from "@/components/admin/ui";
import { MiniBarChart } from "@/components/admin/mini-chart";
import { Avatar } from "@/components/ui/avatar";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [
    posts,
    projects,
    testimonials,
    services,
    unreadMessages,
    subscribers,
    recentMessages,
    topPosts,
    activity,
  ] = await Promise.all([
    prisma.post.count(),
    prisma.project.count(),
    prisma.testimonial.count(),
    prisma.service.count(),
    prisma.contactMessage.count({ where: { read: false, archived: false } }),
    prisma.newsletterSubscriber.count(),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.post.findMany({
      orderBy: { views: "desc" },
      take: 6,
      select: { title: true, views: true },
    }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { user: { select: { name: true } } },
    }),
  ]);

  const stats = [
    { label: "مقالات", value: toFaDigits(posts), icon: <FileText className="h-5 w-5" />, href: "/admin/posts" },
    { label: "پیام‌های خوانده‌نشده", value: toFaDigits(unreadMessages), icon: <Inbox className="h-5 w-5" />, href: "/admin/messages" },
    { label: "نظرات مشتریان", value: toFaDigits(testimonials), icon: <Star className="h-5 w-5" />, href: "/admin/testimonials" },
    { label: "نمونه‌کارها", value: toFaDigits(projects), icon: <Briefcase className="h-5 w-5" />, href: "/admin/projects" },
    { label: "خدمات", value: toFaDigits(services), icon: <Wrench className="h-5 w-5" />, href: "/admin/services" },
    { label: "مشترکان خبرنامه", value: toFaDigits(subscribers), icon: <Mail className="h-5 w-5" />, href: "/admin/newsletter" },
  ];

  const actionLabel: Record<string, string> = {
    login: "ورود به سیستم",
    create: "ایجاد",
    update: "ویرایش",
    delete: "حذف",
  };

  return (
    <>
      <AdminHeader
        title="داشبورد"
        description="نمای کلی از وضعیت محتوا و فعالیت‌های سایت."
      />

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="transition-transform hover:-translate-y-0.5">
            <StatCard label={s.label} value={s.value} icon={s.icon} />
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Chart */}
        <AdminCard className="p-6 lg:col-span-2">
          <div className="mb-6 flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <h2 className="font-bold">پربازدیدترین مقالات</h2>
          </div>
          <MiniBarChart
            data={topPosts.map((p) => ({
              label: truncate(p.title, 14),
              value: p.views,
            }))}
          />
        </AdminCard>

        {/* Activity */}
        <AdminCard className="p-6">
          <h2 className="mb-4 font-bold">فعالیت‌های اخیر</h2>
          <ul className="space-y-4">
            {activity.length === 0 && (
              <li className="text-sm text-muted-foreground">فعالیتی ثبت نشده.</li>
            )}
            {activity.map((a) => (
              <li key={a.id} className="flex items-start gap-3 text-sm">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <div>
                  <span className="font-medium">
                    {actionLabel[a.action] || a.action}
                  </span>{" "}
                  <span className="text-muted-foreground">— {a.entity}</span>
                  <div className="text-xs text-muted-foreground">
                    {a.user?.name || "سیستم"} · {formatDateFa(a.createdAt)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </AdminCard>
      </div>

      {/* Recent messages */}
      <AdminCard className="mt-6 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold">آخرین پیام‌ها</h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            همه پیام‌ها
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
        {recentMessages.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            هنوز پیامی دریافت نشده است.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {recentMessages.map((m) => (
              <li key={m.id}>
                <Link
                  href={`/admin/messages/${m.id}`}
                  className="flex items-center gap-3 py-3 transition-colors hover:bg-muted/50"
                >
                  <Avatar name={m.name} size={40} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{m.name}</span>
                      {!m.read && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                          جدید
                        </span>
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {truncate(m.message, 60)}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDateFa(m.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </>
  );
}
