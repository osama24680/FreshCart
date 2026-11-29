import type { Metadata } from "next";

// Shared SEO bits. A page's `openGraph` REPLACES the layout's (it doesn't merge),
// so pages that set their own spread `baseOpenGraph` to keep the site name etc.

export const siteName = "FreshCart";

// Full site address: links and images in a shared preview must be absolute.
// NEXTAUTH_URL is already the site address (.env.local / hosting settings).
export const siteUrl = new URL(
  process.env.NEXTAUTH_URL ?? "http://localhost:3000",
);

export const baseOpenGraph = {
  siteName,
  type: "website",
  locale: "en_US",
} satisfies Metadata["openGraph"];

// For pages that belong to one user (cart, orders...): keep them out of Google
export const privatePage = {
  robots: { index: false, follow: false },
} satisfies Metadata;

// "Line 1\n\tLine 2   ..." → one clean line, cut at a word, max ~155 chars
// (about what Google shows under a result)
export function toDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, clean.lastIndexOf(" ", max)) + "…";
}
