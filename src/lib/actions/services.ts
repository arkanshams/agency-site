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

/** Validate that a string is parseable JSON; fall back to the previous value. */
function safeJson(value: string, fallback: string): string {
  try {
    JSON.parse(value);
    return value;
  } catch {
    return fallback;
  }
}

export async function updateService(id: string, formData: FormData) {
  const s = await ensureAuth();
  const current = await prisma.service.findUnique({ where: { id } });
  if (!current) return;

  await prisma.service.update({
    where: { id },
    data: {
      title: String(formData.get("title") || current.title).trim(),
      shortDesc: String(formData.get("shortDesc") || current.shortDesc).trim(),
      icon: String(formData.get("icon") || current.icon).trim(),
      accent: String(formData.get("accent") || current.accent).trim(),
      heroTitle: String(formData.get("heroTitle") || current.heroTitle).trim(),
      heroSubtitle: String(
        formData.get("heroSubtitle") || current.heroSubtitle
      ).trim(),
      overview: String(formData.get("overview") || current.overview),
      benefits: safeJson(String(formData.get("benefits") || ""), current.benefits),
      features: safeJson(String(formData.get("features") || ""), current.features),
      process: safeJson(String(formData.get("process") || ""), current.process),
      faqs: safeJson(String(formData.get("faqs") || ""), current.faqs),
      metaTitle: String(formData.get("metaTitle") || "").trim() || null,
      metaDesc: String(formData.get("metaDesc") || "").trim() || null,
      order: Number(formData.get("order")) || current.order,
      featured: formData.get("featured") === "on",
      published: formData.get("published") === "on",
    },
  });
  await logActivity(s.sub, "update", "service", id);
  revalidatePath("/admin/services");
  revalidatePublicSite();
  redirect("/admin/services");
}

export async function toggleServiceFeatured(id: string) {
  await ensureAuth();
  const svc = await prisma.service.findUnique({ where: { id } });
  if (!svc) return;
  await prisma.service.update({
    where: { id },
    data: { featured: !svc.featured },
  });
  revalidatePath("/admin/services");
  revalidatePublicSite();
}

export async function toggleServicePublished(id: string) {
  await ensureAuth();
  const svc = await prisma.service.findUnique({ where: { id } });
  if (!svc) return;
  await prisma.service.update({
    where: { id },
    data: { published: !svc.published },
  });
  revalidatePath("/admin/services");
  revalidatePublicSite();
}
