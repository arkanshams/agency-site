"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { cn } from "@/lib/utils";

const services = [
  "طراحی وب‌سایت",
  "فروشگاه اینترنتی",
  "اپلیکیشن وب",
  "ربات تلگرام",
  "اتوماسیون کسب‌وکار",
  "طراحی CRM",
  "هوش مصنوعی",
  "سایر",
];

const budgets = [
  "کمتر از ۱۰ میلیون تومان",
  "۱۰ تا ۳۰ میلیون تومان",
  "۳۰ تا ۸۰ میلیون تومان",
  "بیش از ۸۰ میلیون تومان",
  "هنوز مشخص نیست",
];

export function ContactForm() {
  const [state, setState] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(data: ContactInput) {
    setState("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setState("success");
        reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-success/30 bg-success/5 p-10 text-center">
        <CheckCircle2 className="mb-4 h-14 w-14 text-success" />
        <h3 className="text-xl font-bold">پیامتان رسید</h3>
        <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">
          ممنون که نوشتید. معمولاً تا ۲۴ ساعت جواب می‌دهم.
        </p>
        <button
          onClick={() => setState("idle")}
          className="mt-6 rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
        >
          ارسال پیام دیگر
        </button>
      </div>
    );
  }

  const inputBase =
    "h-12 w-full rounded-xl border bg-card px-4 text-sm outline-none transition-colors focus:border-primary";
  const labelBase = "mb-2 block text-sm font-medium";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelBase} htmlFor="name">
            نام و نام خانوادگی <span className="text-danger">*</span>
          </label>
          <input
            id="name"
            {...register("name")}
            className={cn(inputBase, errors.name ? "border-danger" : "border-input")}
            placeholder="نام شما"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-danger">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className={labelBase} htmlFor="email">
            ایمیل <span className="text-danger">*</span>
          </label>
          <input
            id="email"
            dir="ltr"
            {...register("email")}
            className={cn(inputBase, "text-start", errors.email ? "border-danger" : "border-input")}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-danger">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className={labelBase} htmlFor="phone">
            شماره تماس <span className="text-muted-foreground">(اختیاری)</span>
          </label>
          <input
            id="phone"
            dir="ltr"
            {...register("phone")}
            className={cn(inputBase, "text-start border-input")}
            placeholder="09xxxxxxxxx"
          />
        </div>

        <div>
          <label className={labelBase} htmlFor="service">
            چه چیزی لازم دارید؟ <span className="text-muted-foreground">(اختیاری)</span>
          </label>
          <select id="service" {...register("service")} className={cn(inputBase, "border-input")}>
            <option value="">انتخاب کنید…</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelBase} htmlFor="budget">
            بودجه‌ی تقریبی <span className="text-muted-foreground">(اختیاری)</span>
          </label>
          <select id="budget" {...register("budget")} className={cn(inputBase, "border-input")}>
            <option value="">انتخاب کنید…</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelBase} htmlFor="message">
            درباره‌ی پروژه بگویید <span className="text-danger">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            {...register("message")}
            className={cn(
              "w-full rounded-xl border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary",
              errors.message ? "border-danger" : "border-input"
            )}
            placeholder="مثلاً: فروشگاه لباس دارم و می‌خواهم مشتری‌ها در تلگرام سفارش بدهند."
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-danger">{errors.message.message}</p>
          )}
        </div>
      </div>

      {state === "error" && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          <AlertCircle className="h-4 w-4" />
          مشکلی پیش آمد. لطفاً دوباره تلاش کنید یا از راه دیگری تماس بگیرید.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-shine mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-full gradient-brand text-base font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            ارسال پیام
            <Send className="h-5 w-5" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        اطلاعات شما محرمانه می‌ماند و فقط برای پاسخ‌گویی استفاده می‌شود.
      </p>
    </form>
  );
}
