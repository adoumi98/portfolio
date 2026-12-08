import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS/JS served from S3 + CloudFront.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
