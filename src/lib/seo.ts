import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Build consistent per-page metadata: title, description, canonical, OG, Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  type = "website",
  publishedTime,
  noIndex,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const url = path.startsWith("/") ? path : `/${path}`;
  const ogImage = `/api/og?title=${encodeURIComponent(ogTitle ?? title)}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    // Leave the key out when indexable: even `undefined` would replace the root
    // layout's robots (max-image-preview etc.).
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.brand,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
