/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Supabase Storage
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "*.supabase.in" },
      // Development / staging
      { protocol: "http",  hostname: "localhost" },
      // Common image CDNs used during development
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "via.placeholder.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },

  webpack: (config, { isServer }) => {
    if (isServer) {
      // Mark `resend` as a CommonJS external so webpack emits require('resend') at
      // runtime instead of failing at build time when the package is not installed.
      // The try/catch in app/api/contact/route.ts handles the missing module gracefully.
      config.externals.push({ resend: "commonjs resend" });
    }
    return config;
  },
};

export default nextConfig;
