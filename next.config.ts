import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SEO: render <title>, meta description, canonical and hreflang inside <head> for every visitor and crawler
  // (default streaming puts them in <body> for Googlebot, Ahrefs, GPTBot and normal browsers).
  htmlLimitedBots: /.*/,
};

export default nextConfig;
