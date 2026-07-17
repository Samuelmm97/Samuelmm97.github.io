import type { NextConfig } from "next";
import { BASE_PATH } from "./site.config";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: BASE_PATH,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
