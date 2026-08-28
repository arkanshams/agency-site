"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { slugify, readingTime } from "@/lib/utils";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const root = slugify(base) || "post";
  let slug = root;
  let n = 2;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.post.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${root}-${n++}`;
  }
}

function readForm(formData: FormData) {
  return {
    title: String(formData.get("title") || "").trim(),
    slugInput: String(formData.get("slug") || "").trim(),
    excerpt: String(formData.get("excerpt") || "").trim(),
    content: String(formData.get("content") || "").trim(),
    cover: String(formData.get("cover") || "").trim() || null,
    categoryId: String(formData.get("categoryId") || "").trim() || null,
    tagIds: formData.getAll("tags").map(String),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    metaTitle: String(formData.get("metaTitle") || "").trim() || null,
    metaDesc: String(formData.get("metaDesc") || "").trim() || null,
  };
}

export async function createPost(formData: FormData) {
  const s = await ensureAuth();
  const d = readForm(formData);
  if (!d.title || !d.excerpt || !d.content) return;
  const slug = await uniqueSlug(d.slugInput || d.title);

  const created = await prisma.post.create({
    data: {
      slug,
      title: d.title,
      excerpt: d.excerpt,
      content: d.content,
      cover: d.cover || slug,
      readingTime: readingTime(d.content),
      featured: d.featured,
      published: d.published,
      publishedAt: d.published ? new Date() : null,
      metaTitle: d.metaTitle,
      metaDesc: d.metaDesc,
      authorId: s.sub,
      categoryId: d.categoryId,
      tags: { connect: d.tagIds.map((id) => ({ id })) },
    },
  });
  await logActivity(s.sub, "create", "post", created.id);
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
  const s = await ensureAuth();
  const d = readForm(formData);
  const slug = await uniqueSlug(d.slugInput || d.title, id);
  const current = await prisma.post.findUnique({ where: { id } });

  await prisma.post.update({
    where: { id },
    data: {
      slug,
      title: d.title,
      excerpt: d.excerpt,
      content: d.content,
      cover: d.cover || slug,
      readingTime: readingTime(d.content),
      featured: d.featured,
      published: d.published,
      publishedAt:
        d.published && !current?.publishedAt ? new Date() : current?.publishedAt,
      metaTitle: d.metaTitle,
      metaDesc: d.metaDesc,
      categoryId: d.categoryId,
      tags: { set: d.tagIds.map((tid) => ({ id: tid })) },
    },
  });
  await logActivity(s.sub, "update", "post", id);
  revalidatePath("/admin/posts");
  revalidatePath(`/blog/${slug}`);
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  const s = await ensureAuth();
  await prisma.post.delete({ where: { id } });
  await logActivity(s.sub, "delete", "post", id);
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
}

export async function togglePostPublish(id: string) {
  await ensureAuth();
  const p = await prisma.post.findUnique({ where: { id } });
  if (!p) return;
  await prisma.post.update({
    where: { id },
    data: {
      published: !p.published,
      publishedAt: !p.published && !p.publishedAt ? new Date() : p.publishedAt,
    },
  });
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
}
