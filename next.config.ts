import type { NextConfig } from "next";

// For testing on caerphillyaccounting.co.uk/dev, build with:
//   NEXT_PUBLIC_BASE_PATH=/dev npm run build
// For the live site, build with no variable set:
//   npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
