"use client";

import "./globals.css";

// Last-resort boundary for errors in the root/locale layouts. It replaces the
// whole document, so it renders its own <html>/<body> and keeps styling minimal.
export default function GlobalError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
          <h1 className="text-2xl font-bold">خطای غیرمنتظره</h1>
          <p className="max-w-md leading-8 text-muted-foreground">
            متأسفانه مشکلی در بارگذاری سایت پیش آمد. لطفاً دوباره تلاش کنید.
          </p>
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="rounded-full gradient-brand px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            تلاش دوباره
          </button>
        </div>
      </body>
    </html>
  );
}
