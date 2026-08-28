"use client";

import { useActionState } from "react";
import { Loader2, LogIn, AlertCircle } from "lucide-react";
import { loginAction, type LoginState } from "@/lib/actions/auth";

export function LoginForm({ from }: { from: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    loginAction,
    {}
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="from" value={from} />

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          ایمیل
        </label>
        <input
          id="email"
          name="email"
          type="email"
          dir="ltr"
          required
          autoComplete="email"
          defaultValue="admin@ariandev.ir"
          className="h-12 w-full rounded-xl border border-input bg-background px-4 text-start text-sm outline-none transition-colors focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">
          رمز عبور
        </label>
        <input
          id="password"
          name="password"
          type="password"
          dir="ltr"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          className="h-12 w-full rounded-xl border border-input bg-background px-4 text-start text-sm outline-none transition-colors focus:border-primary"
        />
      </div>

      {state.error && (
        <div className="flex items-center gap-2 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          <AlertCircle className="h-4 w-4" />
          {state.error}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-shine flex h-12 w-full items-center justify-center gap-2 rounded-xl gradient-brand text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            ورود به پنل
            <LogIn className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
