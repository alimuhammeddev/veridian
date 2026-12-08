"use client";

/**
 * Serves photography straight from Unsplash's image CDN (Imgix), which resizes,
 * compresses and converts to AVIF/WebP at the edge. This avoids routing large
 * originals through the Next.js optimizer. Local images fall through untouched.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  return src;
}
