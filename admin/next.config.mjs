/** @type {import('next').NextConfig} */
// The admin app is served from ignivance.in/admin: the main site's build copies this export into dist/admin.
const basePath = "/admin";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
