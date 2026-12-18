import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // Prefer AVIF (smaller), fall back to WebP for older browsers.
    formats: ["image/avif", "image/webp"],
    // Source masters are capped at 2560px, so no point generating larger variants.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    // Small fixed-size images (flags, logos, the 180px award badge at 2x -> 384).
    imageSizes: [64, 128, 256, 384],
    // Cache optimized variants for 31 days.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-src 'self' https://tipilan.ee https://player.twitch.tv https://embed.twitch.tv; frame-ancestors 'self' https://tipilan.ee;",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
