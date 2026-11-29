import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminHeader } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import { saveProject } from "@/lib/actions/projects";
import { projectCategories } from "../../../../../../../../prisma/data/projects";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();

  return (
    <>
      <AdminHeader title="ویرایش نمونه‌کار" description={project.title} />
      <ProjectForm
        action={saveProject.bind(null, id)}
        project={project}
        categories={projectCategories.filter((c) => c.key !== "all")}
      />
    </>
  );
}
