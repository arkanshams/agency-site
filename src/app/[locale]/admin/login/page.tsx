import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "ورود به پنل مدیریت",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from = "/admin" } = await searchParams;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-20 start-1/3 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 end-1/4 h-72 w-72 rounded-full bg-accent-2/15 blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft-lg">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold">ورود به پنل مدیریت</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              برای مدیریت محتوای سایت وارد شوید.
            </p>
          </div>

          <LoginForm from={from} />

          <div className="mt-6 rounded-xl bg-muted/60 p-3 text-center text-xs text-muted-foreground">
            دموی مدیریت: <span dir="ltr">admin@ariandev.ir</span> / admin1234
          </div>
        </div>
      </div>
    </div>
  );
}
