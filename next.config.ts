import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // В dev отключаем sourcemaps, чтобы обойти баг "Invalid source map" в Turbopack/webpack стеке.
  webpack: (config, { dev }) => {
    if (dev) {
      config.devtool = false;
    }
    return config;
  },
  turbopack: {},
};

export default nextConfig;
