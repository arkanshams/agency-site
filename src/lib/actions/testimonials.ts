"use server";

import { revalidatePath } from "next/cache";
import { revalidatePublicSite } from "@/lib/revalidate";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { isImportedReview } from "@/lib/reviews/source";
import { ignoreImportedReview, syncParscodersReviews } from "@/lib/reviews/sync";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

function parseForm(formData: FormData) {
  return {
    clientName: String(formData.get("clientName") || "").trim(),
    company: String(formData.get("company") || "").trim() || null,
    rating: Math.min(5, Math.max(1, Number(formData.get("rating")) || 5)),
    review: String(formData.get("review") || "").trim(),
    projectName: String(formData.get("projectName") || "").trim() || null,
    website: String(formData.get("website") || "").trim() || null,
    order: Number(formData.get("order")) || 0,
    featured: formData.get("featured") === "on",
    approved: formData.get("approved") === "on",
  };
}

export async function createTestimonial(formData: FormData) {
  const s = await ensureAuth();
  const data = parseForm(formData);
  if (!data.clientName || !data.review) return;
  const created = await prisma.testimonial.create({ data });
  await logActivity(s.sub, "create", "testimonial", created.id);
  revalidatePath("/admin/testimonials");
  revalidatePublicSite();
  redirect("/admin/testimonials");
}

export async function updateTestimonial(id: string, formData: FormData) {
  const s = await ensureAuth();
  const data = parseForm(formData);
  await prisma.testimonial.update({ where: { id }, data });
  await logActivity(s.sub, "update", "testimonial", id);
  revalidatePath("/admin/testimonials");
  revalidatePublicSite();
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  const s = await ensureAuth();
  if (isImportedReview({ id })) await ignoreImportedReview(id);
  await prisma.testimonial.delete({ where: { id } });
  await logActivity(s.sub, "delete", "testimonial", id);
  revalidatePath("/admin/testimonials");
  revalidatePublicSite();
}

/** "Import now" button; the result is shown from the stored sync status. */
export async function syncTestimonials() {
  const s = await ensureAuth();
  const status = await syncParscodersReviews(s.sub);
  revalidatePath("/admin/testimonials");
  if (status.added) revalidatePublicSite();
}

export async function toggleTestimonialFeatured(id: string) {
  await ensureAuth();
  const t = await prisma.testimonial.findUnique({ where: { id } });
  if (!t) return;
  await prisma.testimonial.update({
    where: { id },
    data: { featured: !t.featured },
  });
  revalidatePath("/admin/testimonials");
  revalidatePublicSite();
}

export async function toggleTestimonialHidden(id: string) {
  await ensureAuth();
  const t = await prisma.testimonial.findUnique({ where: { id } });
  if (!t) return;
  await prisma.testimonial.update({
    where: { id },
    data: { hidden: !t.hidden },
  });
  revalidatePath("/admin/testimonials");
  revalidatePublicSite();
}
