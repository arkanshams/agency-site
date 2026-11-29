"use server";

import { revalidatePath } from "next/cache";
import { revalidatePublicSite } from "@/lib/revalidate";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

export async function createFaq(formData: FormData) {
  const s = await ensureAuth();
  const question = String(formData.get("question") || "").trim();
  const answer = String(formData.get("answer") || "").trim();
  if (!question || !answer) return;
  await prisma.faq.create({
    data: {
      question,
      answer,
      category: String(formData.get("category") || "general"),
      order: Number(formData.get("order")) || 0,
    },
  });
  await logActivity(s.sub, "create", "faq");
  revalidatePath("/admin/faqs");
  revalidatePublicSite();
}

export async function updateFaq(id: string, formData: FormData) {
  const s = await ensureAuth();
  await prisma.faq.update({
    where: { id },
    data: {
      question: String(formData.get("question") || "").trim(),
      answer: String(formData.get("answer") || "").trim(),
      category: String(formData.get("category") || "general"),
      order: Number(formData.get("order")) || 0,
      published: formData.get("published") === "on",
    },
  });
  await logActivity(s.sub, "update", "faq", id);
  revalidatePath("/admin/faqs");
  revalidatePublicSite();
  redirect("/admin/faqs");
}

export async function deleteFaq(id: string) {
  const s = await ensureAuth();
  await prisma.faq.delete({ where: { id } });
  await logActivity(s.sub, "delete", "faq", id);
  revalidatePath("/admin/faqs");
  revalidatePublicSite();
}
