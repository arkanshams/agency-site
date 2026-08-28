"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

export async function toggleMessageRead(id: string) {
  await ensureAuth();
  const m = await prisma.contactMessage.findUnique({ where: { id } });
  if (!m) return;
  await prisma.contactMessage.update({
    where: { id },
    data: { read: !m.read },
  });
  revalidatePath("/admin/messages");
}

export async function toggleMessageArchive(id: string) {
  await ensureAuth();
  const m = await prisma.contactMessage.findUnique({ where: { id } });
  if (!m) return;
  await prisma.contactMessage.update({
    where: { id },
    data: { archived: !m.archived },
  });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  const s = await ensureAuth();
  await prisma.contactMessage.delete({ where: { id } });
  await logActivity(s.sub, "delete", "message", id);
  revalidatePath("/admin/messages");
  redirect("/admin/messages");
}
