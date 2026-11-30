import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/projects/1", destination: "/projects/aura-blogpost", permanent: true },
      { source: "/projects/2", destination: "/projects/bellastore", permanent: true },
      { source: "/projects/3", destination: "/projects/ovza-ltd", permanent: true },
      { source: "/projects/4", destination: "/projects/gates-of-egypt", permanent: true },
      { source: "/projects/5", destination: "/projects/nextjs-wordpress-cms", permanent: true },
      { source: "/projects/10", destination: "/projects/the-hires-lab", permanent: true },
      { source: "/projects/11", destination: "/projects/birds-marketing-agency", permanent: true },
      { source: "/projects/12", destination: "/projects/spudy-fries", permanent: true },
    ];
  },
};

export default nextConfig;
