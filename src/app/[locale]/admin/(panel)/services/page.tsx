import Link from "next/link";
import { Pencil, Star, Eye, EyeOff, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { toFaDigits, cn } from "@/lib/utils";
import { AdminHeader, AdminCard, StatusBadge } from "@/components/admin/ui";
import { Icon } from "@/components/ui/icon";
import {
  toggleServiceFeatured,
  toggleServicePublished,
} from "@/lib/actions/services";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <AdminHeader title="خدمات" description="مدیریت صفحات خدمات." />

      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
              <tr>
                <th className="p-4 text-start font-medium">خدمت</th>
                <th className="p-4 text-start font-medium">ترتیب</th>
                <th className="p-4 text-start font-medium">وضعیت</th>
                <th className="p-4 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-muted/30">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">
                        <Icon name={s.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-medium">{s.title}</div>
                        <div className="text-xs text-muted-foreground" dir="ltr">
                          /{s.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{toFaDigits(s.order)}</td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1.5">
                      <StatusBadge active={s.published} />
                      {s.featured && (
                        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                          <Star className="h-3 w-3 fill-primary" /> ویژه
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <form action={toggleServiceFeatured.bind(null, s.id)}>
                        <button
                          title="نمایش ویژه"
                          className={cn(
                            "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                            s.featured ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          <Star className={cn("h-4 w-4", s.featured && "fill-primary")} />
                        </button>
                      </form>
                      <form action={toggleServicePublished.bind(null, s.id)}>
                        <button
                          title={s.published ? "پنهان" : "انتشار"}
                          className={cn(
                            "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                            s.published ? "text-success" : "text-muted-foreground"
                          )}
                        >
                          {s.published ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </button>
                      </form>
                      <Link
                        href={`/services/${s.slug}`}
                        target="_blank"
                        className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                        title="مشاهده"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/admin/services/${s.id}/edit`}
                        className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                        title="ویرایش"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </>
  );
}
