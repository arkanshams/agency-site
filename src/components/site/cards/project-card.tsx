import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { ProjectCover } from "@/components/ui/project-cover";
import { getContentMode } from "@/lib/settings";
import { parseJSON } from "@/lib/utils";
import { projectCategories, type ProjectResult } from "../../../../prisma/data/projects";
import type { Project } from "@prisma/client";

export async function ProjectCard({ project }: { project: Project }) {
  const content = await getContentMode();
  // Sample case studies carry illustrative figures; never put them on cards
  // where they would read as real results.
  const results = content.placeholder ? [] : parseJSON<ProjectResult[]>(project.results, []);
  const catLabel =
    projectCategories.find((c) => c.key === project.category)?.label ?? "پروژه";

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <ProjectCover
          seed={project.slug}
          category={project.category}
          cover={project.cover}
          alt={project.title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        >
          <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {catLabel}
          </span>
        </ProjectCover>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-7 text-muted-foreground line-clamp-2">
          {project.summary}
        </p>

        {results.length > 0 && (
          <div className="mb-5 grid grid-cols-3 gap-3 border-t border-border pt-4">
            {results.slice(0, 3).map((r, i) => (
              <div key={i}>
                <div className="ledger-figure text-base font-bold text-primary">{r.value}</div>
                <div className="mt-0.5 text-[11px] leading-5 text-muted-foreground">{r.label}</div>
              </div>
            ))}
          </div>
        )}

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          مشاهده‌ی جزئیات پروژه
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
