"use client";

import { ErrorView } from "@/components/system/error-view";

export default function AdminError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <ErrorView
      error={error}
      retry={unstable_retry}
      homeHref="/admin"
      homeLabel="بازگشت به داشبورد"
    />
  );
}
