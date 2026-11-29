"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { slugify } from "@/lib/utils";
import { logActivity } from "./log";

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("unauthorized");
  return s;
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  const root = slugify(base) || "project";
  let slug = root;
  let n = 2;
  while (true) {
    const existing = await prisma.project.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) return slug;
    slug = `${root}-${n++}`;
  }
}

export type ProjectFormState = { error?: string };

/** Parse a JSON string array, or fall back to one item per non-empty line. */
function parseLines(raw: string): string[] {
  const text = raw.trim();
  if (!text) return [];
  if (text.startsWith("[")) {
    try {
      const v = JSON.parse(text);
      if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
    } catch {
      /* not JSON — treat as lines */
    }
  }
  return text.split(/\r?\n/).map((l) => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);
}

/**
 * Results: one per line as "value | label" (e.g. "۲x | افزایش فروش").
 * A legacy JSON array of {value,label} is still accepted.
 */
function parseResults(raw: string): { items: { value: string; label: string }[]; bad: string[] } {
  const text = raw.trim();
  if (!text) return { items: [], bad: [] };
  if (text.startsWith("[")) {
    try {
      const v = JSON.parse(text);
      if (Array.isArray(v)) {
        return {
          items: v
            .map((r) => ({ value: String(r?.value ?? "").trim(), label: String(r?.label ?? "").trim() }))
            .filter((r) => r.value && r.label),
          bad: [],
        };
      }
    } catch {
      /* fall through to lines */
    }
  }
  const items: { value: string; label: string }[] = [];
  const bad: string[] = [];
  for (const line of text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    const [value, ...rest] = line.split("|");
    const label = rest.join("|").trim();
    if (value.trim() && label) items.push({ value: value.trim(), label });
    else bad.push(line);
  }
  return { items, bad };
}

function parseGallery(raw: string): string[] {
  try {
    const v = JSON.parse(raw || "[]");
    return Array.isArray(v) ? v.map(String).filter(Boolean) : [];
  } catch {
    return [];
  }
}

/**
 * Create (id = null) or update a project. Bound per page and used with
 * useActionState, so validation problems come back as a visible message
 * instead of the form silently doing nothing.
 */
export async function saveProject(
  id: string | null,
  _prev: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const s = await getSession();
  if (!s) return { error: "نشست شما منقضی شده است. دوباره وارد شوید." };

  const str = (k: string) => String(formData.get(k) || "").trim();
  const title = str("title");
  const summary = str("summary");
  if (!title) return { error: "عنوان پروژه را وارد کنید." };
  if (!summary) return { error: "خلاصه‌ی پروژه را وارد کنید." };

  const results = parseResults(String(formData.get("results") || ""));
  if (results.bad.length) {
    return {
      error: `این سطر(ها) در «نتایج» قالب درستی ندارند: «${results.bad[0]}». هر سطر باید به شکل «مقدار | توضیح» باشد.`,
    };
  }

  const current = id ? await prisma.project.findUnique({ where: { id } }) : null;
  if (id && !current) return { error: "این پروژه پیدا نشد؛ ممکن است حذف شده باشد." };

  const slug = await uniqueSlug(str("slug") || title, id ?? undefined);
  const data = {
    slug,
    title,
    category: str("category") || "web",
    summary,
    cover: str("cover") || null,
    problem: str("problem"),
    solution: str("solution"),
    features: JSON.stringify(parseLines(String(formData.get("features") || ""))),
    results: JSON.stringify(results.items),
    gallery: JSON.stringify(parseGallery(String(formData.get("gallery") || "[]"))),
    clientName: str("clientName") || null,
    clientCompany: str("clientCompany") || null,
    clientQuote: str("clientQuote") || null,
    order: Number(formData.get("order")) || 0,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  try {
    if (id) {
      await prisma.project.update({ where: { id }, data });
      await logActivity(s.sub, "update", "project", id);
    } else {
      const created = await prisma.project.create({ data });
      await logActivity(s.sub, "create", "project", created.id);
    }
  } catch (e) {
    console.error("saveProject failed", e);
    return { error: "ذخیره‌ی پروژه با خطا مواجه شد. دوباره تلاش کنید." };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
  revalidatePath(`/portfolio/${slug}`);
  if (current && current.slug !== slug) revalidatePath(`/portfolio/${current.slug}`);
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function toggleProjectFeatured(id: string) {
  await ensureAuth();
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) return;
  await prisma.project.update({ where: { id }, data: { featured: !p.featured } });
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}

export async function toggleProjectPublished(id: string) {
  await ensureAuth();
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) return;
  await prisma.project.update({ where: { id }, data: { published: !p.published } });
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}

export async function deleteProject(id: string) {
  const s = await ensureAuth();
  await prisma.project.delete({ where: { id } });
  await logActivity(s.sub, "delete", "project", id);
  revalidatePath("/admin/projects");
  revalidatePath("/portfolio");
}
