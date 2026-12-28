"use server";

import { revalidatePublicSite } from "@/lib/revalidate";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

async function setSetting(key: string, value: unknown) {
  const json = JSON.stringify(value);
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value: json },
    create: { key, value: json },
  });
}

export async function updateSettings(formData: FormData) {
  const s = await ensureAuth();
  const str = (k: string) => String(formData.get(k) || "").trim();
  const num = (k: string) => Number(formData.get(k)) || 0;

  await setSetting("hero", {
    badge: str("hero_badge"),
    title: str("hero_title"),
    highlight: str("hero_highlight"),
    subtitle: str("hero_subtitle"),
    primaryCta: { label: str("hero_primary_label"), href: str("hero_primary_href") },
    secondaryCta: {
      label: str("hero_secondary_label"),
      href: str("hero_secondary_href"),
    },
  });

  await setSetting("stats", {
    projects: num("stats_projects"),
    clients: num("stats_clients"),
    experienceYears: num("stats_experience"),
    satisfaction: num("stats_satisfaction"),
    rating: num("stats_rating"),
  });

  await setSetting("contact", {
    email: str("contact_email"),
    phone: str("contact_phone"),
    phoneDisplay: str("contact_phoneDisplay"),
    telegram: str("contact_telegram"),
    whatsapp: str("contact_whatsapp"),
    location: str("contact_location"),
    hours: str("contact_hours"),
  });

  await setSetting("content", {
    placeholder: formData.get("content_placeholder") === "on",
  });

  await logActivity(s.sub, "update", "settings");
  revalidatePublicSite();
}
