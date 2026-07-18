import type { NextConfig } from "next";

// GitHub Pages serves the gallery at /namu-ui — CI sets BASE_PATH.
// Local dev and the registry payloads are unaffected (empty base path).
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
