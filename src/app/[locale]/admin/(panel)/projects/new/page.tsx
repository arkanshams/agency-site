import { AdminHeader } from "@/components/admin/ui";
import { ProjectForm } from "@/components/admin/project-form";
import { saveProject } from "@/lib/actions/projects";
import { projectCategories } from "../../../../../../../prisma/data/projects";

export default function NewProjectPage() {
  return (
    <>
      <AdminHeader title="افزودن نمونه‌کار" description="یک مطالعه‌ی موردی جدید بسازید." />
      <ProjectForm
        action={saveProject.bind(null, null)}
        categories={projectCategories.filter((c) => c.key !== "all")}
      />
    </>
  );
}
