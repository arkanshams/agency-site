"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { logActivity } from "@/lib/actions/log";

export interface LoginState {
  error?: string;
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const fromRaw = String(formData.get("from") || "/admin");
  const from = fromRaw.startsWith("/admin") ? fromRaw : "/admin";

  if (!email || !password) {
    return { error: "ایمیل و رمز عبور را وارد کنید." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "ایمیل یا رمز عبور اشتباه است." };
  }

  await createSession(user);
  await logActivity(user.id, "login", "auth");
  redirect(from);
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
