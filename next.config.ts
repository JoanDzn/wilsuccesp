import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    qualities: [75, 92],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
