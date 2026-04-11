import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'stockimages.tiendasd1.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
