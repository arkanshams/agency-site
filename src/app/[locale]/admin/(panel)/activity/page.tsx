import { Activity } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

const actionLabels: Record<string, string> = {
  login: "ورود به سیستم",
  create: "ایجاد",
  update: "ویرایش",
  delete: "حذف",
  import: "دریافت از پارس‌کدرز",
};
const entityLabels: Record<string, string> = {
  auth: "احراز هویت",
  post: "مقاله",
  service: "خدمت",
  project: "نمونه‌کار",
  testimonial: "نظر",
  faq: "سؤال متداول",
  settings: "تنظیمات",
  message: "پیام",
};

export default async function ActivityPage() {
  const logs = await prisma.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: { select: { name: true } } },
  });

  return (
    <>
      <AdminHeader title="گزارش فعالیت" description="تاریخچه‌ی عملیات انجام‌شده در پنل." />

      {logs.length === 0 ? (
        <EmptyState title="فعالیتی ثبت نشده است" />
      ) : (
        <AdminCard>
          <ul className="divide-y divide-border">
            {logs.map((log) => (
              <li key={log.id} className="flex items-center gap-4 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-muted text-primary">
                  <Activity className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <span className="text-sm font-medium">
                    {actionLabels[log.action] || log.action}
                  </span>{" "}
                  <span className="text-sm text-muted-foreground">
                    — {entityLabels[log.entity] || log.entity}
                  </span>
                </div>
                <div className="text-start text-xs text-muted-foreground">
                  <div>{log.user?.name || "سیستم"}</div>
                  <div>{formatDateFa(log.createdAt)}</div>
                </div>
              </li>
            ))}
          </ul>
        </AdminCard>
      )}
    </>
  );
}
