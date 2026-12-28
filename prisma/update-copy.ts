/**
 * Brings the texts stored in an existing database up to date with the ones in
 * prisma/data, without touching anything written in the admin panel.
 *
 * shipped-copy.json holds a fingerprint of every text earlier releases seeded.
 * A field is replaced only while it still matches its fingerprint; edited or
 * deleted content is left alone, nothing is created, and running it again
 * changes nothing. (`db:seed` is not a substitute: it overwrites edits and
 * brings deleted samples back.)
 *
 *   npm run db:update-copy            apply
 *   npm run db:update-copy -- --dry   only show what would change
 *
 * Pages are generated at build time, so run it before `npm run build`.
 */
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { siteConfig } from "../src/config/site";
import { readingTime } from "../src/lib/utils";
import { faqs } from "./data/faqs";
import { posts } from "./data/posts";
import { services } from "./data/services";
import { heroSubtitle } from "./data/hero";
import shipped from "./data/shipped-copy.json";

const prisma = new PrismaClient();
const dry = process.argv.includes("--dry");

type Fields = Record<string, string>;

/** Same fingerprint for text that only differs in line endings or JSON layout. */
function fingerprint(value: string): string {
  let text = value.replace(/\r\n/g, "\n").trim();
  if (/^[[{]/.test(text)) {
    try {
      text = JSON.stringify(JSON.parse(text));
    } catch {
      // Not JSON after all; compare it as plain text.
    }
  }
  return createHash("sha256").update(text).digest("hex").slice(0, 16);
}

let updated = 0;
const kept: string[] = [];

/** The subset of `next` that may be written over `current`. */
function changes(name: string, current: object, next: Fields, old: Fields): Fields {
  const out: Fields = {};
  for (const [field, value] of Object.entries(next)) {
    const now = (current as Record<string, unknown>)[field];
    if (typeof now !== "string" || fingerprint(now) === fingerprint(value)) continue;
    if (fingerprint(now) === old[field]) out[field] = value;
    else kept.push(`${name}.${field}`);
  }
  updated += Object.keys(out).length;
  return out;
}

async function main() {
  for (const s of services) {
    const old = (shipped.services as Record<string, Fields>)[s.slug];
    const row = old && (await prisma.service.findUnique({ where: { slug: s.slug } }));
    if (!row) continue;
    const data = changes(`service/${s.slug}`, row, {
      title: s.title,
      shortDesc: s.shortDesc,
      heroTitle: s.heroTitle,
      heroSubtitle: s.heroSubtitle,
      overview: s.overview,
      benefits: JSON.stringify(s.benefits),
      features: JSON.stringify(s.features),
      process: JSON.stringify(s.process),
      faqs: JSON.stringify(s.faqs),
      metaTitle: s.metaTitle,
      metaDesc: s.metaDesc,
    }, old);
    if (!dry && Object.keys(data).length) {
      await prisma.service.update({ where: { id: row.id }, data });
    }
  }

  for (const f of faqs) {
    const answer = (shipped.faqs as Fields)[f.question];
    const row = answer && (await prisma.faq.findFirst({ where: { question: f.question } }));
    if (!row) continue;
    const data = changes(`faq/${f.question}`, row, { answer: f.answer }, { answer });
    if (!dry && data.answer) await prisma.faq.update({ where: { id: row.id }, data });
  }

  for (const p of posts) {
    const old = (shipped.posts as Record<string, Fields>)[p.slug];
    const row = old && (await prisma.post.findUnique({ where: { slug: p.slug } }));
    if (!row) continue;
    const data = changes(`post/${p.slug}`, row, {
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      metaTitle: p.metaTitle,
      metaDesc: p.metaDesc,
    }, old);
    if (!dry && Object.keys(data).length) {
      await prisma.post.update({
        where: { id: row.id },
        data: data.content ? { ...data, readingTime: readingTime(data.content) } : data,
      });
    }
  }

  const heroRow = await prisma.siteSetting.findUnique({ where: { key: "hero" } });
  if (heroRow) {
    const hero = JSON.parse(heroRow.value);
    const data = changes("settings/hero", hero, { subtitle: heroSubtitle }, {
      subtitle: shipped.heroSubtitle,
    });
    if (!dry && data.subtitle) {
      await prisma.siteSetting.update({
        where: { key: "hero" },
        data: { value: JSON.stringify({ ...hero, ...data }) },
      });
    }
  }

  // Author bio under blog posts.
  for (const user of await prisma.user.findMany()) {
    const data = changes(`user/${user.name}`, user, { bio: siteConfig.role }, {
      bio: shipped.authorBio,
    });
    if (!dry && data.bio) await prisma.user.update({ where: { id: user.id }, data });
  }

  console.log(`${dry ? "Would update" : "Updated"} ${updated} texts.`);
  if (kept.length) {
    console.log(`Left ${kept.length} as they are (edited in the admin panel):`);
    for (const k of kept) console.log(`  ${k}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
