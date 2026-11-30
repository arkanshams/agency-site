import Link from "next/link";
import { Star, Eye, EyeOff, ExternalLink, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { AdminHeader, AdminCard, StatusBadge, EmptyState } from "@/components/admin/ui";
import { ProjectCover, isImageSrc } from "@/components/ui/project-cover";
import {
  toggleProjectFeatured,
  toggleProjectPublished,
  deleteProject,
} from "@/lib/actions/projects";
import { Pencil } from "lucide-react";
import { projectCategories } from "../../../../../../prisma/data/projects";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <AdminHeader
        title="نمونه‌کارها"
        description="مدیریت پروژه‌های نمونه‌کار."
        action={{ label: "افزودن نمونه‌کار", href: "/admin/projects/new" }}
      />

      {projects.length === 0 ? (
        <EmptyState title="نمونه‌کاری ثبت نشده" />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const cat =
              projectCategories.find((c) => c.key === p.category)?.label ?? p.category;
            return (
              <AdminCard key={p.id} className="overflow-hidden">
                {/* Same cover the public site shows: the uploaded image, or the
                    category mockup when none is set (flagged so it's easy to spot). */}
                <ProjectCover
                  seed={p.slug}
                  category={p.category}
                  cover={p.cover}
                  alt={p.title}
                  className="aspect-[16/10] w-full"
                >
                  <span className="absolute start-3 top-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                    {cat}
                  </span>
                  {!isImageSrc(p.cover) && (
                    <span className="absolute end-3 top-3 rounded-full bg-warning/90 px-2.5 py-1 text-xs font-medium text-ink">
                      بدون کاور
                    </span>
                  )}
                </ProjectCover>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold line-clamp-1">{p.title}</h3>
                    <StatusBadge active={p.published} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {p.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-1 border-t border-border pt-4">
                    <form action={toggleProjectFeatured.bind(null, p.id)}>
                      <button
                        title="ویژه"
                        className={cn(
                          "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                          p.featured ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        <Star className={cn("h-4 w-4", p.featured && "fill-primary")} />
                      </button>
                    </form>
                    <form action={toggleProjectPublished.bind(null, p.id)}>
                      <button
                        title={p.published ? "پنهان" : "انتشار"}
                        className={cn(
                          "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                          p.published ? "text-success" : "text-muted-foreground"
                        )}
                      >
                        {p.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </button>
                    </form>
                    <Link
                      href={`/portfolio/${p.slug}`}
                      target="_blank"
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                      title="مشاهده"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/admin/projects/${p.id}/edit`}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                      title="ویرایش"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <form action={deleteProject.bind(null, p.id)} className="ms-auto">
                      <button
                        title="حذف"
                        className="grid h-9 w-9 place-items-center rounded-lg text-danger transition-colors hover:bg-danger/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                </div>
              </AdminCard>
            );
          })}
        </div>
      )}
    </>
  );
}
