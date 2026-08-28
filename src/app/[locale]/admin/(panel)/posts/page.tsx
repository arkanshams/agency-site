import Link from "next/link";
import { Pencil, Trash2, Eye, EyeOff, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDateFa, toFaDigits, cn } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState, StatusBadge } from "@/components/admin/ui";
import { deletePost, togglePostPublish } from "@/lib/actions/posts";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <>
      <AdminHeader
        title="مقالات"
        description="مدیریت مقالات وبلاگ."
        action={{ label: "نوشتن مقاله", href: "/admin/posts/new" }}
      />

      {posts.length === 0 ? (
        <EmptyState
          title="هنوز مقاله‌ای نوشته نشده"
          description="اولین مقاله‌ی وبلاگ را بنویسید."
          action={{ label: "نوشتن مقاله", href: "/admin/posts/new" }}
        />
      ) : (
        <AdminCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted/40 text-start text-xs text-muted-foreground">
                <tr>
                  <th className="p-4 text-start font-medium">عنوان</th>
                  <th className="p-4 text-start font-medium">دسته</th>
                  <th className="p-4 text-start font-medium">وضعیت</th>
                  <th className="p-4 text-start font-medium">بازدید</th>
                  <th className="p-4 text-start font-medium">تاریخ</th>
                  <th className="p-4 text-start font-medium">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/30">
                    <td className="max-w-xs p-4">
                      <span className="line-clamp-1 font-medium">{p.title}</span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {p.category?.name ?? "—"}
                    </td>
                    <td className="p-4">
                      <StatusBadge active={p.published} />
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {toFaDigits(p.views)}
                    </td>
                    <td className="whitespace-nowrap p-4 text-muted-foreground">
                      {formatDateFa(p.createdAt)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <form action={togglePostPublish.bind(null, p.id)}>
                          <button
                            title={p.published ? "پیش‌نویس کردن" : "انتشار"}
                            className={cn(
                              "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                              p.published ? "text-success" : "text-muted-foreground"
                            )}
                          >
                            {p.published ? (
                              <Eye className="h-4 w-4" />
                            ) : (
                              <EyeOff className="h-4 w-4" />
                            )}
                          </button>
                        </form>
                        <Link
                          href={`/blog/${p.slug}`}
                          target="_blank"
                          className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                          title="مشاهده"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/posts/${p.id}/edit`}
                          className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                          title="ویرایش"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <form action={deletePost.bind(null, p.id)}>
                          <button
                            title="حذف"
                            className="grid h-9 w-9 place-items-center rounded-lg text-danger transition-colors hover:bg-danger/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>
      )}
    </>
  );
}
