import { Mail, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa, toFaDigits } from "@/lib/utils";
import { AdminHeader, AdminCard, StatCard, EmptyState } from "@/components/admin/ui";
import { deleteSubscriber } from "@/lib/actions/misc";

export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <AdminHeader title="خبرنامه" description="مدیریت مشترکان خبرنامه." />

      <div className="mb-6 max-w-xs">
        <StatCard
          label="کل مشترکان"
          value={toFaDigits(subscribers.length)}
          icon={<Mail className="h-5 w-5" />}
        />
      </div>

      {subscribers.length === 0 ? (
        <EmptyState title="هنوز مشترکی وجود ندارد" />
      ) : (
        <AdminCard>
          <ul className="divide-y divide-border">
            {subscribers.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-muted text-primary">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium" dir="ltr">
                      {s.email}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDateFa(s.createdAt)}
                    </div>
                  </div>
                </div>
                <form action={deleteSubscriber.bind(null, s.id)}>
                  <button
                    title="حذف"
                    className="grid h-9 w-9 place-items-center rounded-lg text-danger transition-colors hover:bg-danger/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </AdminCard>
      )}
    </>
  );
}
