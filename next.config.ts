import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  devIndicators: {
    buildActivity: false,
  },
};

module.exports = nextConfig;

export default nextConfig;



