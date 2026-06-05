import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: '/',
        destination: 'https://checkout.maisvip.com.br/expoinox-2026',
        permanent: false,
      },
    ]
  },
};

export default nextConfig;
