/**
 * PLACEHOLDER testimonials.
 *
 * These are clearly-labelled samples so the layout can be reviewed before real
 * client feedback exists. They name no real person or company and make no
 * measurable claims. Replace them from Admin → Testimonials (or here, then
 * re-seed) with genuine, client-approved reviews.
 */
export interface TestimonialSeed {
  clientName: string;
  company?: string;
  rating: number;
  review: string;
  projectName?: string;
  website?: string;
  order: number;
  featured: boolean;
}

const SAMPLE_NAME = "مشتری نمونه";

export const testimonials: TestimonialSeed[] = [
  {
    clientName: SAMPLE_NAME,
    company: "فروشگاه اینترنتی",
    rating: 5,
    review:
      "متن نمونه: نظر مشتری درباره‌ی روند همکاری، کیفیت تحویل و پشتیبانی پس از راه‌اندازی فروشگاه اینترنتی در این قسمت قرار می‌گیرد.",
    projectName: "فروشگاه اینترنتی",
    order: 1,
    featured: true,
  },
  {
    clientName: SAMPLE_NAME,
    company: "کلینیک / مرکز درمانی",
    rating: 5,
    review:
      "متن نمونه: تجربه‌ی مشتری از سامانه‌ی نوبت‌دهی آنلاین و تأثیر آن بر کار روزمره‌ی تیم پذیرش در این قسمت نوشته می‌شود.",
    projectName: "سامانه‌ی نوبت‌دهی",
    order: 2,
    featured: true,
  },
  {
    clientName: SAMPLE_NAME,
    company: "شرکت بازرگانی",
    rating: 5,
    review:
      "متن نمونه: بازخورد تیم فروش درباره‌ی CRM اختصاصی و نحوه‌ی پیگیری سرنخ‌ها پس از راه‌اندازی سیستم در این قسمت قرار می‌گیرد.",
    projectName: "CRM اختصاصی",
    order: 3,
    featured: true,
  },
  {
    clientName: SAMPLE_NAME,
    company: "فروشگاه تلگرامی",
    rating: 5,
    review:
      "متن نمونه: نظر مشتری درباره‌ی ربات فروش تلگرام و خودکارشدن ثبت سفارش‌ها در این قسمت نوشته می‌شود.",
    projectName: "ربات فروش تلگرام",
    order: 4,
    featured: true,
  },
  {
    clientName: SAMPLE_NAME,
    company: "آژانس املاک",
    rating: 5,
    review:
      "متن نمونه: تجربه‌ی همکاری در طراحی و ساخت پلتفرم آگهی املاک در این قسمت قرار می‌گیرد.",
    projectName: "پلتفرم املاک",
    order: 5,
    featured: false,
  },
  {
    clientName: SAMPLE_NAME,
    company: "شرکت توزیع کالا",
    rating: 5,
    review:
      "متن نمونه: بازخورد مشتری درباره‌ی داشبورد پایش قیمت و گزارش‌های خودکار در این قسمت نوشته می‌شود.",
    projectName: "داشبورد پایش قیمت",
    order: 6,
    featured: false,
  },
];
