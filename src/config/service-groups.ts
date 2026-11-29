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
    description: "حضور آنلاین حرفه‌ای که مشتری جذب می‌کند و می‌فروشد.",
    slugs: ["website-design", "online-store", "corporate-website", "landing-page", "marketplace"],
  },
  {
    id: "systems",
    title: "نرم‌افزار و سیستم‌های مدیریت",
    description: "ابزارهای اختصاصی برای مدیریت فروش، مشتری، مالی و عملیات.",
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
    description: "کارهای تکراری را به سیستم بسپارید و زمان تیم را آزاد کنید.",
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
    title: "داده و اتصال سیستم‌ها",
    description: "جمع‌آوری خودکار داده و اتصال نرم‌افزارهای مختلف به هم.",
    slugs: ["web-scraping", "crawler-development", "api-integration", "news-aggregation"],
  },
  {
    id: "industry",
    title: "پلتفرم‌های تخصصی صنایع",
    description: "راهکارهای آماده‌ی توسعه برای حوزه‌های مشخص.",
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
  description: "خدمات دیگری که برای کسب‌وکارها ارائه می‌کنم.",
};
