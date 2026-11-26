import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

module.exports = {
  images: {
    remotePatterns: [new URL("https://cdn.dummyjson.com/product-images/**")],
  },
};

export default nextConfig;
