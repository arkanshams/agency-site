import { AdminHeader } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import { createProject } from "@/lib/actions/projects";

export default function NewProjectPage() {
  return (
    <>
      <AdminHeader title="افزودن نمونه‌کار" description="یک مطالعه‌ی موردی جدید بسازید." />
      <ProjectForm action={createProject} />
    </>
  );
}
