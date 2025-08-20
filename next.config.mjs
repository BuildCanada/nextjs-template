/** @type {import('next').NextConfig} */
const nextConfig = {
  // TODO: Add a basePath if this is going to be deployed to a subdirectory on buildcanada.com
  // basePath: "/tracker",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/ph/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
    ];
  },
};

export default nextConfig;
