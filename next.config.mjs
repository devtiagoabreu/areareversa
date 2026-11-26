/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
}

/** CSP headers for enhanced security */
const CSP_HEADERS = [
  {
    source: "/:all",
    headers: [
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
          "style-src 'self' 'unsafe-inline",
          "img-src 'self' data: https:",
          "connect-src 'self'",
          "font-src 'self",
          "frame-src 'none",
          "frame-ancestors 'none",
        ].join("; "),
      },
    ],
  },
]

/** @type {import('next-pwa').PWAOptions} */
const pwaConfig = {
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
      handler: "CacheFirst",
      options: {
        cacheName: "google-fonts",
        expiration: { maxEntries: 4, maxAgeSeconds: 365 * 24 * 60 * 60 },
      },
    },
    {
      urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
      handler: "CacheFirst",
      options: {
        cacheName: "google-fonts-static",
        expiration: { maxEntries: 4, maxAgeSeconds: 365 * 24 * 60 * 60 },
      },
    },
    {
      urlPattern: /^https:\/\/www\.googletagmanager\.com\/.*/i,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "google-tag-manager",
        expiration: { maxEntries: 10, maxAgeSeconds: 24 * 60 * 60 },
      },
    },
    {
      urlPattern: /\.(?:png|jpg|jpeg|svg|webp|avif)$/i,
      handler: "CacheFirst",
      options: {
        cacheName: "images",
        expiration: { maxEntries: 100, maxAgeSeconds: 30 * 24 * 60 * 60 },
      },
    },
  ],
}

/** @type {import('next').NextConfig & { headers: () => Array<{source: string, headers: Array<{key: string, value: string}>}> } } */
const configWithHeaders = {
  ...nextConfig,
  headers: () => CSP_HEADERS,
}

const withNextIntl = require("next-intl/plugin")("./src/i18n/request.ts");
const withPWA = require("next-pwa")({ dest: "public", register: true, skipWaiting: true, disable: process.env.NODE_ENV === "development" });

module.exports = withPWA(
  withNextIntl(configWithHeaders)
);