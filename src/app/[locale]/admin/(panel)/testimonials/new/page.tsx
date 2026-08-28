import { AdminHeader } from "@/components/admin/ui";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { createTestimonial } from "@/lib/actions/testimonials";

export default function NewTestimonialPage() {
  return (
    <>
      <AdminHeader title="افزودن نظر جدید" description="نظر یک مشتری را ثبت کنید." />
      <TestimonialForm action={createTestimonial} />
    </>
  );
}
