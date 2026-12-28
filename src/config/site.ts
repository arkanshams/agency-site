/**
 * Site-wide configuration and sensible defaults.
 *
 * ⚠️ Placeholder identity — change the brand, person, and contact details here
 * (or later from the admin “Settings” panel, which overrides these defaults).
 */

export const siteConfig = {
  // --- Identity ---
  name: "ارکان شمس",
  latinName: "Arkan Shams",
  brand: "ارکان شمس",
  role: "برنامه‌نویس سایت، ربات تلگرام و نرم‌افزار سفارشی",
  tagline: "نرم‌افزاری که کسب‌وکار شما را جلو می‌برد",
  description:
    "طراحی وب‌سایت، فروشگاه اینترنتی، ربات تلگرام، نرم‌افزار سفارشی و اتوماسیون. از مشاوره‌ی رایگان تا راه‌اندازی و پشتیبانی، مستقیم با ارکان شمس کار می‌کنید.",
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

  // Public freelancer profile that employer reviews are imported from.
  parscodersUrl: "https://parscoders.com/resume/112628/arkan-shams",

  // --- Track record (also editable via admin settings) ---
  // Read from the Parscoders profile above on 2026-12-28 and shown on the site
  // as such: 75 finished projects, 9.97/10 from 75 employer votes, 97.4%
  // success rate, member for seven years. A value of 0 hides that row.
  stats: {
    projects: 75,
    clients: 0,
    experienceYears: 7,
    satisfaction: 97,
    rating: 9.97,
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
    title: "آشنایی با من",
    links: [
      { title: "درباره من", href: "/about" },
      { title: "نمونه‌کارها", href: "/portfolio" },
      { title: "نظرات مشتریان", href: "/testimonials" },
      { title: "وبلاگ", href: "/blog" },
    ],
  },
  {
    title: "شروع همکاری",
    links: [
      { title: "درخواست پروژه", href: "/contact" },
      { title: "همه‌ی خدمات", href: "/services" },
      { title: "سؤالات متداول", href: "/#faq" },
    ],
  },
] as const;
