// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Optimisations d'images
  images: {
    domains: [
      "localhost",
      "vtc-dashboard.com",
      "api.vtc-dashboard.com",
      "cloudinary.com",
      "res.cloudinary.com",
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Variables d'environnement publiques
  env: {
    NEXT_PUBLIC_APP_NAME:
      process.env.NEXT_PUBLIC_APP_NAME || "VTC Driver Dashboard",
    NEXT_PUBLIC_APP_VERSION: "1.0.0",
  },

  // Redirections
  async redirects() {
    return [
      {
        source: "/",
        destination: "/dashboard",
        permanent: false,
      },
    ];
  },

  // Headers de sécurité
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },

  // Webpack configuration
  webpack: (config, { isServer }) => {
    // Configuration personnalisée webpack si nécessaire
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    return config;
  },

  // TypeScript
  typescript: {
    // En production, ne pas ignorer les erreurs TypeScript
    ignoreBuildErrors: false,
  },

  // ESLint
  eslint: {
    // En production, ne pas ignorer les erreurs ESLint
    ignoreDuringBuilds: false,
  },

  // Compression
  compress: true,

  // Trailing slash
  trailingSlash: false,

  // PoweredBy header
  poweredByHeader: false,

  // SWC Minification (plus rapide que Terser)
  swcMinify: true,

  // Experimental features
  experimental: {
    // Optimized Package Imports
    optimizePackageImports: [
      "lucide-react",
      "recharts",
      "@radix-ui/react-icons",
    ],
  },

  // Output standalone pour Docker
  output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,
};

module.exports = nextConfig;
