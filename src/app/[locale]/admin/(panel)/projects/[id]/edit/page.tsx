import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminHeader } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import { updateProject } from "@/lib/actions/projects";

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
      <ProjectForm action={updateProject.bind(null, id)} project={project} />
    </>
  );
}
