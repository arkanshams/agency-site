"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

/* Newsletter */
export async function deleteSubscriber(id: string) {
  await ensureAuth();
  await prisma.newsletterSubscriber.delete({ where: { id } });
  revalidatePath("/admin/newsletter");
}
