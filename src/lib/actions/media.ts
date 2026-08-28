"use server";

import { unlink } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

export async function updateMediaAlt(id: string, formData: FormData) {
  await ensureAuth();
  const alt = String(formData.get("alt") || "").trim() || null;
  await prisma.media.update({ where: { id }, data: { alt } });
  revalidatePath("/admin/media");
}

export async function deleteMedia(id: string) {
  const s = await ensureAuth();
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return;

  // Remove the file from disk if it lives in /public/uploads.
  if (media.url.startsWith("/uploads/")) {
    try {
      await unlink(path.join(process.cwd(), "public", media.url));
    } catch {
      // file may already be gone — ignore
    }
  }

  await prisma.media.delete({ where: { id } });
  await logActivity(s.sub, "delete", "media", id);
  revalidatePath("/admin/media");
}
