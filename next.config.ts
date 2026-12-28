import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
  
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Devlog posts are read from disk when a page is requested.
  outputFileTracingIncludes: { "/**": ["./content/devlog/**/*"] },
  
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};
  
const withNextIntl = createNextIntlPlugin();
  
export default withNextIntl(nextConfig);
