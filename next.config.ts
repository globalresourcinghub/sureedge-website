import type { NextConfig } from "next";

/**
 * Everything the site is allowed to load. Adding an outside service (script,
 * embed, image host or API called from the browser) means adding it here.
 * Inline scripts stay allowed because the pages are static, so they cannot
 * carry a per-request nonce.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // React's dev build needs eval; production does not.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  // Google Fonts are used by public/banner.html only.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://images.unsplash.com https://*.google-analytics.com https://www.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://api.web3forms.com https://portal.sureedgetax.com",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/**
 * Security headers applied to every response.
 *
 * - X-Frame-Options / frame-ancestors: block clickjacking (no other site
 *   can embed us in an iframe, except the booking iframe Calendly renders
 *   on our page — that's outbound, not inbound).
 * - Content-Security-Policy: only load code, styles and data from the
 *   services listed above.
 * - X-Content-Type-Options: prevent MIME sniffing (browsers respect the
 *   Content-Type header strictly instead of guessing).
 * - Referrer-Policy: only send origin on cross-origin requests so URL
 *   paths aren't leaked to third parties.
 * - Permissions-Policy: disable sensitive browser APIs we don't use.
 * - Strict-Transport-Security: already set by Vercel at the edge — keeping
 *   here for defense in depth.
 */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
      "magnetometer=()",
      "accelerometer=()",
      "gyroscope=()",
    ].join(", "),
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "sureedgetax.com" },
      { protocol: "https", hostname: "www.sureedgetax.com" },
      // Hero/about/tools photos still load from Unsplash; removing this host
      // makes the homepage prerender throw (next/image unconfigured host).
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/personalized-financial-solutions-for-modern-entrepreneurs",
        destination: "/services",
        permanent: true,
      },
      {
        // TSBPA compliance: old slug contained the regulated word "accounting"
        source: "/blog/choosing-accounting-service",
        destination: "/blog/choosing-tax-professional",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Apply to every path
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
