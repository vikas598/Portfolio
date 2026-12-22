import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(".") },
  sassOptions: { loadPaths: [path.resolve("src/styles")] },
};

export default nextConfig;
