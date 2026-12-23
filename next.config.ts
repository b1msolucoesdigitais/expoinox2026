import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: '/expoinox-2026', destination: '/expoinox-2027', permanent: true },
      { source: '/compre-seu-ingresso', destination: '/retire-seu-ingresso', permanent: true },
      { source: '/compre-seu-stand', destination: '/seja-um-expositor', permanent: false },
    ]
  },
};

export default nextConfig;
