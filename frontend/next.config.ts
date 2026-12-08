import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com https://*.stripe.com",
              "style-src 'self' 'unsafe-inline'",
              
              // 👈 ADDED http://127.0.0.1:8000 AND http://localhost:8000 HERE
              "img-src 'self' data: blob: http://127.0.0.1:8000 http://localhost:8000 https://*.stripe.com https://images.unsplash.com",
              
              "font-src 'self' data:",
              "connect-src 'self' http://127.0.0.1:8000 http://localhost:8000 https://api.stripe.com https://*.stripe.com",
              "frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://*.stripe.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;