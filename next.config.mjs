/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const moved = [
      // Site structure changes
      ["/work", "/projects"],
      ["/work/:slug", "/projects/:slug"],
      ["/work-page", "/projects"],
      // Old service pages
      ["/services/digital-marketing-growth", "/services/digital-marketing"],
      ["/services/automation-and-ai", "/services/business-automation"],
      ["/services/ui-ux-brand-design", "/services/web-development"],
      ["/services/support-and-maintenance", "/services/web-development"],
      // Common alternative addresses
      ["/privacy-policy", "/privacy"],
      ["/terms-and-conditions", "/terms"],
      ["/cookie-policy", "/cookies"],
      ["/about-ignivance", "/about"],
      ["/team", "/about"],
      ["/pricing", "/services"],
      ["/insights", "/blog"],
      ["/jobs", "/careers"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
