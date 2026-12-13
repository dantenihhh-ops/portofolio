import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@eco/shared"],
  reactStrictMode: true,
};

export default nextConfig;
