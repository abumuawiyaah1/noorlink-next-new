import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self' https://checkout.stripe.com https://www.paypal.com https://www.sandbox.paypal.com",
      "frame-ancestors 'none'",
      "img-src 'self' data: https: blob:",
      "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com https://cdn-cookieyes.com data:",
      // CookieYes banner styles load from their CDN
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://cdn-cookieyes.com",
      // Stripe + CookieYes + PayPal + Google tag (Ads AW-18632060503 / GA4 G-420F82BF4J)
      // Include both www and apex hosts — CSP does not treat them as equivalent.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com https://embed.tawk.to https://cdn-cookieyes.com https://www.paypal.com https://www.sandbox.paypal.com https://www.paypalobjects.com https://www.googletagmanager.com https://googletagmanager.com https://www.googleadservices.com https://googleadservices.com https://www.google.com https://google.com https://googleads.g.doubleclick.net",
      // img-src already allows all https: (covers google-analytics / googletagmanager / google / doubleclick pixels)
      "frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://checkout.stripe.com https://embed.tawk.to https://www.paypal.com https://www.sandbox.paypal.com https://www.paypalobjects.com https://www.googletagmanager.com https://googletagmanager.com https://td.doubleclick.net",
      // CookieYes + PayPal + Google Analytics / Ads ping endpoints
      "connect-src 'self' https://api.noorlink.co http://127.0.0.1:8000 http://localhost:8000 https://api.stripe.com https://*.tawk.to wss://*.tawk.to https://cdn-cookieyes.com https://*.cookieyes.com https://www.paypal.com https://www.sandbox.paypal.com https://*.paypal.com https://*.paypalobjects.com https://www.googletagmanager.com https://googletagmanager.com https://www.google-analytics.com https://google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.google.com https://google.com https://www.googleadservices.com https://googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://stats.g.doubleclick.net",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

// Enables Cloudflare bindings during local `next dev`
initOpenNextCloudflareForDev();
