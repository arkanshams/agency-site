import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminHeader } from "@/components/admin/ui";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { updateTestimonial } from "@/lib/actions/testimonials";

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const testimonial = await prisma.testimonial.findUnique({ where: { id } });
  if (!testimonial) notFound();

  return (
    <>
      <AdminHeader
        title="ویرایش نظر"
        description={`ویرایش نظر ${testimonial.clientName}`}
      />
      <TestimonialForm
        action={updateTestimonial.bind(null, id)}
        testimonial={testimonial}
      />
    </>
  );
}
