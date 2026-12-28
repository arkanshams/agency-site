/**
 * Site-wide configuration and sensible defaults.
 *
 * ⚠️ Placeholder identity — change the brand, person, and contact details here
 * (or later from the admin “Settings” panel, which overrides these defaults).
 */

export const siteConfig = {
  // --- Identity ---
  name: "Arkans Shams | ارکان شمس",
  brand: "ارکان شمس",
  role: "مهندس نرم‌افزار و توسعه‌دهنده‌ی راهکارهای کسب‌وکار",
  tagline: "نرم‌افزاری که کسب‌وکار شما را جلو می‌برد",
  description:
    "طراحی و ساخت وب‌سایت، فروشگاه اینترنتی، اپلیکیشن وب، ربات تلگرام، سیستم‌های مدیریت سفارشی و اتوماسیون کسب‌وکار — با تمرکز بر حل مسئله‌ی واقعی و رشد فروش شما.",
  locale: "fa_IR",
  dir: "rtl" as const,
  lang: "fa" as const,

  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",

  // --- Contact ---
  contact: {
    email: "arkanShams497@gmail.com",
    phone: "+989374542631",
    phoneDisplay: "0937 454 2631",
    telegram: "https://t.me/Arkan_Shams",
    telegramHandle: "@Arkan_Shams",
    whatsapp: "https://wa.me/989374542631",
    location: "تهران، ایران — همکاری دورکاری با سراسر جهان",
    hours: "شنبه تا چهارشنبه، ۹ تا ۱۸",
  },

  // --- Social ---
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    twitter: "https://twitter.com/",
    instagram: "https://instagram.com/",
    telegram: "https://t.me/Arkan_Shams",
  },

  // Public freelancer profile that employer reviews are imported from.
  parscodersUrl: "https://parscoders.com/resume/112628/arkan-shams",

  // --- Trust stats (also editable via admin settings) ---
  stats: {
    projects: 120,
    clients: 80,
    experienceYears: 8,
    satisfaction: 98,
  },

  // --- SEO defaults ---
  seo: {
    titleTemplate: "%s | ارکان شمس",
    defaultTitle:
      "ارکان شمس | طراحی وب‌سایت، نرم‌افزار سفارشی و اتوماسیون کسب‌وکار",
    keywords: [
      "طراحی سایت",
      "طراحی وب‌سایت حرفه‌ای",
      "ساخت فروشگاه اینترنتی",
      "نرم‌افزار سفارشی",
      "طراحی اپلیکیشن وب",
      "ربات تلگرام",
      "اتوماسیون کسب‌وکار",
      "طراحی CRM",
      "وب اسکرپینگ",
      "هوش مصنوعی",
      "برنامه‌نویس فریلنسر",
    ],
    twitterHandle: "@arkan_shams",
  },

  ogImage: "/og/default.png",
} as const;

export type SiteConfig = typeof siteConfig;

// --- Primary navigation ---
export const mainNav = [
  { title: "خانه", href: "/" },
  { title: "خدمات", href: "/services" },
  { title: "نمونه‌کارها", href: "/portfolio" },
  { title: "وبلاگ", href: "/blog" },
  { title: "درباره من", href: "/about" },
  { title: "نظرات مشتریان", href: "/testimonials" },
  { title: "تماس", href: "/contact" },
] as const;

// --- Footer link columns ---
export const footerNav = [
  {
    title: "خدمات",
    links: [
      { title: "طراحی وب‌سایت", href: "/services/website-design" },
      { title: "فروشگاه اینترنتی", href: "/services/online-store" },
      { title: "اپلیکیشن وب", href: "/services/web-application" },
      { title: "ربات تلگرام", href: "/services/telegram-bot" },
      { title: "اتوماسیون کسب‌وکار", href: "/services/business-automation" },
      { title: "طراحی CRM", href: "/services/crm-development" },
    ],
  },
  {
    title: "شرکت",
    links: [
      { title: "درباره من", href: "/about" },
      { title: "نمونه‌کارها", href: "/portfolio" },
      { title: "وبلاگ", href: "/blog" },
      { title: "نظرات مشتریان", href: "/testimonials" },
      { title: "تماس", href: "/contact" },
    ],
  },
  {
    title: "منابع",
    links: [
      { title: "درخواست پروژه", href: "/contact" },
      { title: "سؤالات متداول", href: "/#faq" },
      { title: "نقشه سایت", href: "/sitemap.xml" },
      { title: "خبرخوان RSS", href: "/rss.xml" },
    ],
  },
] as const;
