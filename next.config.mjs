/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  transpilePackages: ['three'],
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
