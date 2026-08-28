import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { GradientCover } from "@/components/ui/gradient-cover";
import { parseJSON } from "@/lib/utils";
import { projectCategories, type ProjectResult } from "../../../../prisma/data/projects";
import type { Project } from "@prisma/client";

export function ProjectCard({ project }: { project: Project }) {
  const results = parseJSON<ProjectResult[]>(project.results, []);
  const catLabel =
    projectCategories.find((c) => c.key === project.category)?.label ?? "پروژه";

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <GradientCover
          seed={project.slug}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        >
          <span className="absolute end-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {catLabel}
          </span>
        </GradientCover>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-7 text-muted-foreground line-clamp-2">
          {project.summary}
        </p>

        {results.length > 0 && (
          <div className="mb-5 flex gap-4 border-t border-border pt-4">
            {results.slice(0, 3).map((r, i) => (
              <div key={i}>
                <div className="text-base font-extrabold text-primary">
                  {r.value}
                </div>
                <div className="text-[11px] text-muted-foreground">{r.label}</div>
              </div>
            ))}
          </div>
        )}

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          مطالعه‌ی مورد
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
