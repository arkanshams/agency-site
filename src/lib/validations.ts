import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "نام را کامل وارد کنید").max(80),
  email: z.string().email("ایمیل معتبر وارد کنید"),
  phone: z
    .string()
    .max(20)
    .optional()
    .or(z.literal("")),
  service: z.string().max(80).optional().or(z.literal("")),
  budget: z.string().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .min(10, "کمی بیشتر توضیح دهید (دست‌کم ۱۰ حرف)")
    .max(3000, "پیام خیلی طولانی است؛ کمی کوتاه‌ترش کنید"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
});
