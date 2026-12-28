import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { parseJSON } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export interface HeroSettings {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}
/** Track record shown on the home and about pages. A value of 0 hides it. */
export interface StatsSettings {
  projects: number;
  clients: number;
  experienceYears: number;
  /** Successful projects, in percent. */
  satisfaction: number;
  /** Average employer rating out of 10. */
  rating: number;
}

/**
 * The first releases seeded these invented figures as a placeholder. They must
 * never be shown as a real track record, so a row that still holds them is
 * treated as "not set" and the real figures in siteConfig are used instead.
 */
function isSampleStats(s: Partial<StatsSettings>): boolean {
  return (
    s.projects === 120 && s.clients === 80 && s.experienceYears === 8 && s.satisfaction === 98
  );
}
/**
 * Content mode. While `placeholder` is true the public site labels sample
 * statistics, testimonials and case-study results as samples, so nothing
 * invented is presented as real. Turn it off in Admin → Settings once real
 * content has been entered.
 */
export interface ContentSettings {
  placeholder: boolean;
}
export interface ContactSettings {
  email: string;
  phone: string;
  phoneDisplay: string;
  telegram: string;
  whatsapp: string;
  location: string;
  hours: string;
}

/** Read all settings once per request and expose typed getters with fallbacks. */
const getAllSettings = cache(async (): Promise<Record<string, unknown>> => {
  try {
    const rows = await prisma.siteSetting.findMany();
    const map: Record<string, unknown> = {};
    for (const row of rows) map[row.key] = parseJSON(row.value, null);
    return map;
  } catch {
    return {};
  }
});

export async function getHero(): Promise<HeroSettings> {
  const all = await getAllSettings();
  return (all.hero as HeroSettings) ?? {
    badge: "پذیرش پروژه‌ی جدید",
    title: siteConfig.tagline,
    highlight: "",
    subtitle: siteConfig.description,
    primaryCta: { label: "درخواست پروژه", href: "/contact" },
    secondaryCta: { label: "مشاهده نمونه‌کارها", href: "/portfolio" },
  };
}

export async function getStats(): Promise<StatsSettings> {
  const all = await getAllSettings();
  const stats = all.stats as Partial<StatsSettings> | null | undefined;
  if (!stats || isSampleStats(stats)) return siteConfig.stats;
  return { projects: 0, clients: 0, experienceYears: 0, satisfaction: 0, rating: 0, ...stats };
}

export async function getContact(): Promise<ContactSettings> {
  const all = await getAllSettings();
  return (all.contact as ContactSettings) ?? {
    email: siteConfig.contact.email,
    phone: siteConfig.contact.phone,
    phoneDisplay: siteConfig.contact.phoneDisplay,
    telegram: siteConfig.contact.telegram,
    whatsapp: siteConfig.contact.whatsapp,
    location: siteConfig.contact.location,
    hours: siteConfig.contact.hours,
  };
}

export async function getContentMode(): Promise<ContentSettings> {
  const all = await getAllSettings();
  const c = all.content as Partial<ContentSettings> | null | undefined;
  // Default to placeholder mode until an admin explicitly turns it off.
  return { placeholder: c?.placeholder ?? true };
}
