import { NextResponse } from "next/server";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { logActivity } from "@/lib/actions/log";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

function safeName(name: string): string {
  const ext = path.extname(name).toLowerCase().slice(0, 8);
  const base = path
    .basename(name, path.extname(name))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "file";
  return `${Date.now()}-${base}${ext || ".bin"}`;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "فایلی ارسال نشد" }, { status: 400 });
    }
    if (!ALLOWED.includes(file.type)) {
      return NextResponse.json({ error: "فرمت فایل مجاز نیست" }, { status: 415 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "حجم فایل نباید بیشتر از ۵ مگابایت باشد" },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = safeName(file.name);
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), buffer);

    // Best-effort image dimensions via sharp (already a dependency).
    let width: number | null = null;
    let height: number | null = null;
    if (file.type !== "image/svg+xml") {
      try {
        const sharp = (await import("sharp")).default;
        const meta = await sharp(buffer).metadata();
        width = meta.width ?? null;
        height = meta.height ?? null;
      } catch {
        // dimensions optional
      }
    }

    const media = await prisma.media.create({
      data: {
        url: `/uploads/${filename}`,
        alt: form.get("alt")?.toString() || null,
        mime: file.type,
        size: file.size,
        width,
        height,
      },
    });
    await logActivity(session.sub, "create", "media", media.id);

    return NextResponse.json({ ok: true, media });
  } catch {
    return NextResponse.json({ error: "خطا در آپلود فایل" }, { status: 500 });
  }
}
