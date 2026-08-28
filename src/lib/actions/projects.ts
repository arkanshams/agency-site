"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { slugify } from "@/lib/utils";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const root = slugify(base) || "project";
  let slug = root;
  let n = 2;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.project.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${root}-${n++}`;
  }
}

function safeJson(value: string, fallback: string): string {
  try {
    JSON.parse(value);
    return value;
  } catch {
    return fallback;
  }
}

function readForm(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    slugInput: String(formData.get("slug") || "").trim(),
    category: String(formData.get("category") || "web").trim(),
    summary: String(formData.get("summary") || "").trim(),
    cover: String(formData.get("cover") || "").trim() || null,
    problem: String(formData.get("problem") || "").trim(),
    solution: String(formData.get("solution") || "").trim(),
    features: String(formData.get("features") || "[]"),
    results: String(formData.get("results") || "[]"),
    gallery: String(formData.get("gallery") || "[]"),
    clientName: String(formData.get("clientName") || "").trim() || null,
    clientCompany: String(formData.get("clientCompany") || "").trim() || null,
    clientQuote: String(formData.get("clientQuote") || "").trim() || null,
    order: Number(formData.get("order")) || 0,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

export async function createProject(formData: FormData) {
  const s = await ensureAuth();
  const d = readForm(formData);
  if (!d.title || !d.summary) return;
  const slug = await uniqueSlug(d.slugInput || d.title);

  const created = await prisma.project.create({
    data: {
      slug,
      title: d.title,
      category: d.category,
      summary: d.summary,
      cover: d.cover,
      problem: d.problem,
      solution: d.solution,
      features: safeJson(d.features, "[]"),
      results: safeJson(d.results, "[]"),
      gallery: safeJson(d.gallery, "[]"),
      clientName: d.clientName,
      clientCompany: d.clientCompany,
      clientQuote: d.clientQuote,
      order: d.order,
      featured: d.featured,
      published: d.published,
    },
  });
  await logActivity(s.sub, "create", "project", created.id);
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
  redirect("/admin/projects");
}

export async function updateProject(id: string, formData: FormData) {
  const s = await ensureAuth();
  const d = readForm(formData);
  const current = await prisma.project.findUnique({ where: { id } });
  if (!current) return;
  const slug = await uniqueSlug(d.slugInput || d.title, id);

  await prisma.project.update({
    where: { id },
    data: {
      slug,
      title: d.title,
      category: d.category,
      summary: d.summary,
      cover: d.cover,
      problem: d.problem,
      solution: d.solution,
      features: safeJson(d.features, current.features),
      results: safeJson(d.results, current.results),
      gallery: safeJson(d.gallery, current.gallery),
      clientName: d.clientName,
      clientCompany: d.clientCompany,
      clientQuote: d.clientQuote,
      order: d.order,
      featured: d.featured,
      published: d.published,
    },
  });
  await logActivity(s.sub, "update", "project", id);
  revalidatePath("/admin/projects");
  revalidatePath(`/portfolio/${slug}`);
  revalidatePath("/portfolio");
  redirect("/admin/projects");
}

export async function toggleProjectFeatured(id: string) {
  await ensureAuth();
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) return;
  await prisma.project.update({ where: { id }, data: { featured: !p.featured } });
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}

export async function toggleProjectPublished(id: string) {
  await ensureAuth();
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) return;
  await prisma.project.update({ where: { id }, data: { published: !p.published } });
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}

export async function deleteProject(id: string) {
  const s = await ensureAuth();
  await prisma.project.delete({ where: { id } });
  await logActivity(s.sub, "delete", "project", id);
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}
