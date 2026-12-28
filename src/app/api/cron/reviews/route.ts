import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { revalidatePublicSite } from "@/lib/revalidate";
import { syncParscodersReviews } from "@/lib/reviews/sync";

const digest = (s: string) => createHash("sha256").update(s).digest();

/**
 * Called by the server's crontab (see DEPLOY.md). Needs
 * `Authorization: Bearer $CRON_SECRET`; disabled while CRON_SECRET is unset.
 */
export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not set" }, { status: 503 });
  const given = req.headers.get("authorization") ?? "";
  if (!timingSafeEqual(digest(given), digest(`Bearer ${secret}`))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const status = await syncParscodersReviews();
  if (status.added) revalidatePublicSite();
  return NextResponse.json(status, { status: status.ok ? 200 : 502 });
}
