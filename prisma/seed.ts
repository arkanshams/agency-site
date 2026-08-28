import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { services } from "./data/services";
import { projects } from "./data/projects";
import { testimonials } from "./data/testimonials";
import { faqs } from "./data/faqs";
import { categories, tags, posts } from "./data/posts";

const prisma = new PrismaClient();

function readingTime(text: string): number {
  return Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
}

async function main() {
  console.log("🌱 Seeding database...");

  // --- Admin user ---
  const passwordHash = await bcrypt.hash("admin1234", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@ariandev.ir" },
    update: {},
    create: {
      email: "admin@ariandev.ir",
      name: "آرین رضایی",
      role: "ADMIN",
      passwordHash,
      bio: "مهندس نرم‌افزار و توسعه‌دهنده‌ی راهکارهای کسب‌وکار با بیش از ۸ سال تجربه.",
    },
  });
  console.log(`👤 Admin: ${admin.email} (password: admin1234)`);

  // --- Services ---
  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {
        title: s.title,
        shortDesc: s.shortDesc,
        icon: s.icon,
        accent: s.accent,
        heroTitle: s.heroTitle,
        heroSubtitle: s.heroSubtitle,
        overview: s.overview,
        benefits: JSON.stringify(s.benefits),
        features: JSON.stringify(s.features),
        process: JSON.stringify(s.process),
        faqs: JSON.stringify(s.faqs),
        metaTitle: s.metaTitle,
        metaDesc: s.metaDesc,
        order: s.order,
        featured: s.featured,
      },
      create: {
        slug: s.slug,
        title: s.title,
        shortDesc: s.shortDesc,
        icon: s.icon,
        accent: s.accent,
        heroTitle: s.heroTitle,
        heroSubtitle: s.heroSubtitle,
        overview: s.overview,
        benefits: JSON.stringify(s.benefits),
        features: JSON.stringify(s.features),
        process: JSON.stringify(s.process),
        faqs: JSON.stringify(s.faqs),
        metaTitle: s.metaTitle,
        metaDesc: s.metaDesc,
        order: s.order,
        featured: s.featured,
      },
    });
  }
  console.log(`🛠️  Services: ${services.length}`);

  // --- Projects ---
  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        category: p.category,
        summary: p.summary,
        problem: p.problem,
        solution: p.solution,
        features: JSON.stringify(p.features),
        results: JSON.stringify(p.results),
        gallery: JSON.stringify(p.gallery),
        clientName: p.clientName,
        clientCompany: p.clientCompany,
        clientQuote: p.clientQuote,
        order: p.order,
        featured: p.featured,
      },
      create: {
        slug: p.slug,
        title: p.title,
        category: p.category,
        summary: p.summary,
        problem: p.problem,
        solution: p.solution,
        features: JSON.stringify(p.features),
        results: JSON.stringify(p.results),
        gallery: JSON.stringify(p.gallery),
        clientName: p.clientName,
        clientCompany: p.clientCompany,
        clientQuote: p.clientQuote,
        order: p.order,
        featured: p.featured,
      },
    });
  }
  console.log(`💼 Projects: ${projects.length}`);

  // --- Testimonials ---
  for (const t of testimonials) {
    // Testimonials have no natural unique key; avoid duplicates by clientName+order.
    const existing = await prisma.testimonial.findFirst({
      where: { clientName: t.clientName, order: t.order },
    });
    if (existing) {
      await prisma.testimonial.update({ where: { id: existing.id }, data: t });
    } else {
      await prisma.testimonial.create({ data: t });
    }
  }
  console.log(`⭐ Testimonials: ${testimonials.length}`);

  // --- FAQs ---
  for (const f of faqs) {
    const existing = await prisma.faq.findFirst({
      where: { question: f.question },
    });
    if (existing) {
      await prisma.faq.update({ where: { id: existing.id }, data: f });
    } else {
      await prisma.faq.create({ data: f });
    }
  }
  console.log(`❓ FAQs: ${faqs.length}`);

  // --- Categories ---
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, description: c.description },
      create: c,
    });
  }
  console.log(`🗂️  Categories: ${categories.length}`);

  // --- Tags ---
  for (const t of tags) {
    await prisma.tag.upsert({
      where: { slug: t.slug },
      update: { name: t.name },
      create: t,
    });
  }
  console.log(`🏷️  Tags: ${tags.length}`);

  // --- Posts ---
  for (const post of posts) {
    const category = await prisma.category.findUnique({
      where: { slug: post.categorySlug },
    });
    const tagConnect = post.tagSlugs.map((slug) => ({ slug }));

    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        cover: post.cover,
        readingTime: readingTime(post.content),
        featured: post.featured,
        published: true,
        publishedAt: new Date(post.publishedAt),
        metaTitle: post.metaTitle,
        metaDesc: post.metaDesc,
        categoryId: category?.id,
        tags: { set: [], connect: tagConnect },
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        cover: post.cover,
        readingTime: readingTime(post.content),
        views: Math.floor(Math.random() * 800) + 120,
        featured: post.featured,
        published: true,
        publishedAt: new Date(post.publishedAt),
        metaTitle: post.metaTitle,
        metaDesc: post.metaDesc,
        authorId: admin.id,
        categoryId: category?.id,
        tags: { connect: tagConnect },
      },
    });
  }
  console.log(`📝 Posts: ${posts.length}`);

  // --- Site settings (JSON values) ---
  const settings: Record<string, unknown> = {
    hero: {
      badge: "پذیرش پروژه‌ی جدید",
      title: "نرم‌افزاری که کسب‌وکار شما را جلو می‌برد",
      highlight: "کسب‌وکار شما را جلو می‌برد",
      subtitle:
        "طراحی وب‌سایت، فروشگاه اینترنتی، اپلیکیشن وب، ربات تلگرام و اتوماسیون — با تمرکز بر حل مسئله‌ی واقعی و رشد فروش شما.",
      primaryCta: { label: "درخواست پروژه", href: "/contact" },
      secondaryCta: { label: "مشاهده نمونه‌کارها", href: "/portfolio" },
    },
    stats: {
      projects: 120,
      clients: 80,
      experienceYears: 8,
      satisfaction: 98,
    },
    contact: {
      email: "hello@ariandev.ir",
      phone: "+989120000000",
      phoneDisplay: "۰۹۱۲ ۰۰۰ ۰۰۰۰",
      telegram: "https://t.me/ariandev",
      whatsapp: "https://wa.me/989120000000",
      location: "تهران، ایران — همکاری دورکاری با سراسر جهان",
      hours: "شنبه تا چهارشنبه، ۹ تا ۱۸",
    },
    seo: {
      defaultTitle:
        "آرین رضایی | طراحی وب‌سایت، نرم‌افزار سفارشی و اتوماسیون کسب‌وکار",
      defaultDescription:
        "طراحی و ساخت وب‌سایت، فروشگاه، اپلیکیشن وب، ربات تلگرام و اتوماسیون کسب‌وکار با تمرکز بر رشد فروش شما.",
    },
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: JSON.stringify(value) },
      create: { key, value: JSON.stringify(value) },
    });
  }
  console.log(`⚙️  Settings: ${Object.keys(settings).length}`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
