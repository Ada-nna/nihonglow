import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qxedrkezjxgluguhfgpv.supabase.co",
        pathname: "/storage/v1/object/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/track-order",
        destination: "/track",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
