// Custom next/image loader: Unsplash's CDN resizes and serves AVIF/WebP itself,
// so no Vercel image-optimization quota is used.
export default function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality || 70));
  return url.toString();
}
