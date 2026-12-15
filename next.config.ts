import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dev server be tested from a phone on the same Wi-Fi via its LAN IP
  // (e.g. http://192.168.1.103:3000). Without this, Next.js blocks its own JS/HMR
  // bundle for any non-localhost origin in dev, so the page looks "dead": no client
  // JS runs, link clicks fall back to full reloads, and onClick handlers never attach.
  // Update this IP if your machine's address changes. Has no effect on `next build`/production.
  allowedDevOrigins: ["192.168.1.103"],
  images: {
    formats: ["image/webp"],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
};

export default nextConfig;
