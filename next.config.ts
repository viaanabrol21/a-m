import type { NextConfig } from "next";

/**
 * Security headers applied to every route.
 * Images are allowed from images.unsplash.com only because the demo uses
 * stock photos; once the institute's own photos are in /public/images,
 * remove that host from img-src.
 */
const csp = [
  "default-src 'self'",
  // React needs eval() for debugging in development only; production stays strict.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.unsplash.com",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com", // embedded campus map
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/**
 * GitHub Pages build (set GITHUB_PAGES=true, as the deploy workflow does):
 * static export served from https://<user>.github.io/<repo>/.
 * Static hosting can't send custom headers, so headers() is left out there.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? process.env.PAGES_BASE_PATH ?? "/a-m" : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  reactStrictMode: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: isPages,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  ...(isPages
    ? { output: "export" as const, trailingSlash: true }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
