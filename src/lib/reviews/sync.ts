import "server-only";
import { Prisma } from "@prisma/client";
import { siteConfig } from "@/config/site";
import { logActivity } from "@/lib/actions/log";
import { prisma } from "@/lib/prisma";
import { parseJSON } from "@/lib/utils";
import { parseParscodersPage } from "./parscoders-parser";
import { importedReviewId } from "./source";

const STATUS_KEY = "parscodersSync";
const IGNORED_KEY = "parscodersIgnored";

export interface SyncStatus {
  ok: boolean;
  /** ISO date of the last attempt. */
  at: string;
  /** Reviews added by that attempt. */
  added: number;
  error?: string;
}

async function readSetting<T>(key: string, fallback: T): Promise<T> {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  return parseJSON<T>(row?.value, fallback);
}

async function writeSetting(key: string, data: unknown) {
  const value = JSON.stringify(data);
  await prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
}

export function getSyncStatus() {
  return readSetting<SyncStatus | null>(STATUS_KEY, null);
}

/** Remember a review deleted in the admin so the next run doesn't bring it back. */
export async function ignoreImportedReview(id: string) {
  const ignored = await readSetting<string[]>(IGNORED_KEY, []);
  if (!ignored.includes(id)) await writeSetting(IGNORED_KEY, [...ignored, id]);
}

async function fetchPage(): Promise<string> {
  const res = await fetch(siteConfig.parscodersUrl, {
    headers: { "User-Agent": "review-sync/1.0", Accept: "text/html" },
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`پارس‌کدرز با کد ${res.status} پاسخ داد.`);
  return res.text();
}

async function run(): Promise<number> {
  const { cards, reviews } = parseParscodersPage(await fetchPage());
  if (cards === 0) {
    throw new Error("هیچ پروژه‌ای در صفحه پیدا نشد؛ احتمالاً ساختار صفحه‌ی پارس‌کدرز عوض شده است.");
  }

  // Existing reviews are left alone, so edits and "hide" in the admin stick.
  const ids = reviews.map((r) => importedReviewId(r.id));
  const existing = await prisma.testimonial.findMany({
    where: { id: { in: ids } },
    select: { id: true },
  });
  const skip = new Set([...existing.map((t) => t.id), ...(await readSetting<string[]>(IGNORED_KEY, []))]);

  let added = 0;
  for (const r of reviews) {
    const id = importedReviewId(r.id);
    if (skip.has(id)) continue;
    try {
      await prisma.testimonial.create({
        data: {
          id,
          clientName: r.clientName,
          projectName: r.projectName || null,
          review: r.review,
          rating: r.rating,
          createdAt: r.reviewedAt,
        },
      });
      added++;
    } catch (e) {
      // Another run stored it in the meantime.
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e;
    }
  }
  return added;
}

/**
 * Import new reviews from the public Parscoders page. Never throws: the outcome
 * is stored and shown in Admin → Testimonials. The caller refreshes the site.
 */
export async function syncParscodersReviews(userId: string | null = null): Promise<SyncStatus> {
  const at = new Date().toISOString();
  let status: SyncStatus;
  try {
    const added = await run();
    status = { ok: true, at, added };
    if (added) await logActivity(userId, "import", "testimonial", undefined, { added });
  } catch (e) {
    console.error("[reviews] sync failed", e);
    const known = e instanceof Error && /[\u0600-\u06ff]/.test(e.message);
    status = {
      ok: false,
      at,
      added: 0,
      error: known ? (e as Error).message : "ارتباط با پارس‌کدرز یا ذخیره‌ی نظرها ناموفق بود.",
    };
  }
  await writeSetting(STATUS_KEY, status).catch((e) => console.error("[reviews] status not saved", e));
  return status;
}
