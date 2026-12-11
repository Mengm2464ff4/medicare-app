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
              // ✅ Added the live Render URL here
             "img-src 'self' data: blob: http://127.0.0.1:8000 http://localhost:8000 https://medicare-app-zzys.onrender.com https://*.stripe.com https://images.unsplash.com https://i.pinimg.com",
              "font-src 'self' data:",
              // ✅ Added the live Render URL here
              "connect-src 'self' http://127.0.0.1:8000 http://localhost:8000 https://medicare-app-zzys.onrender.com https://api.stripe.com https://*.stripe.com",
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