/**
 * Groups the service catalog by the kind of problem a client has, so the
 * services page reads as a few clear choices instead of one long grid.
 * Services not listed here (e.g. created later in the admin panel) appear
 * under the final "other" group automatically.
 */
export interface ServiceGroup {
  id: string;
  title: string;
  description: string;
  slugs: string[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "web",
    title: "وب‌سایت و فروشگاه اینترنتی",
    description: "برای معرفی کار، فروش و گرفتن سفارش در اینترنت.",
    slugs: ["website-design", "online-store", "corporate-website", "landing-page", "marketplace"],
  },
  {
    id: "systems",
    title: "نرم‌افزار و سیستم‌های مدیریت",
    description: "برای مدیریت فروش، مشتری، مالی و کارهای داخلی.",
    slugs: [
      "web-application",
      "custom-management-system",
      "crm-development",
      "business-dashboard",
      "financial-systems",
      "custom-software",
    ],
  },
  {
    id: "automation",
    title: "ربات، اتوماسیون و هوش مصنوعی",
    description: "برای وقتی که کارهای تکراری وقت زیادی می‌گیرد.",
    slugs: [
      "telegram-bot",
      "telegram-mini-app",
      "business-automation",
      "automation-software",
      "ai-integration",
    ],
  },
  {
    id: "data",
    title: "جمع‌آوری داده و اتصال نرم‌افزارها",
    description: "برای گرفتن خودکار اطلاعات از سایت‌ها و وصل‌کردن برنامه‌ها به هم.",
    slugs: ["web-scraping", "crawler-development", "api-integration", "news-aggregation"],
  },
  {
    id: "industry",
    title: "نرم‌افزار مخصوص صنف شما",
    description: "برای کلینیک، آموزشگاه، املاک، دفتر وکالت، اقامتگاه و کارهای نوبتی.",
    slugs: [
      "booking-system",
      "reservation-system",
      "education-platform",
      "real-estate-platform",
      "healthcare-system",
      "legal-system",
    ],
  },
];

export const otherServicesGroup = {
  id: "other",
  title: "سایر خدمات",
  description: "خدمات دیگری که ارائه می‌کنم.",
};
