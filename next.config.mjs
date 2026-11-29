/** @type {import('next').NextConfig} */
/*
 * Static export: `npm run build` writes plain HTML, CSS, JS and images to dist/, which the
 * Render Static Site publishes. There is no Node server, so:
 * - images are served as-is (unoptimized),
 * - every page is a folder with index.html (trailingSlash),
 * - redirects and security headers are set as Render rules instead (see docs/RENDER-STATIC.md).
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
