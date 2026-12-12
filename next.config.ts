import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      // The location map loads only after a click. Add its host here when the client supplies a map pin.
      "frame-src https://www.google.com https://maps.google.com",
      "media-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // The client-review build lives in its own folder so it never overwrites the normal production build.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    qualities: [60, 75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  outputFileTracingIncludes: { "/**": ["./content/**/*.json", "./content/**/*.md"] },
  async headers() {
    // Client-review builds (REVIEW_MODE=1) tell search engines not to index or follow anything.
    const review = process.env.REVIEW_MODE === "1" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : [];
    return [{ source: "/:path*", headers: [...securityHeaders, ...review] }];
  },
  async redirects() {
    // One canonical address: www.jazzberryvillas.in. The bare domain forwards to it in a single hop.
    return [
      { source: "/:path*", has: [{ type: "host" as const, value: "jazzberryvillas\\.in" }], destination: "https://www.jazzberryvillas.in/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
