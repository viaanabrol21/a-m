/**
 * Prefix a /public path with the site's base path (e.g. "/a-m" on GitHub Pages).
 * Plain <img> tags don't get basePath applied automatically. External URLs pass through.
 */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(src: string): string {
  return src.startsWith("/") && !src.startsWith("//") ? `${base}${src}` : src;
}
