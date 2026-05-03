import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "codienergy.com",
        pathname: "/u_file/**",
      },
    ],
  },
};

export default nextConfig;
