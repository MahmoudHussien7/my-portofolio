import type { NextConfig } from "next";

const CANONICAL_ORIGIN = "https://mahmoudhussein-sigma.vercel.app";
const LEGACY_HOST = "my-portofolio-sigma-flame.vercel.app";
const CV_PATH = "/Mahmoud_Hussein_Senior_Frontend_Developer.pdf";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Dashboard domain redirects are 307 and run before the app. This 308
      // applies once that old hostname is actually served by this deployment.
      {
        source: "/",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${CANONICAL_ORIGIN}/`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
      { source: "/projects/1", destination: "/projects/aura-blogpost", permanent: true },
      { source: "/projects/2", destination: "/projects/bellastore", permanent: true },
      { source: "/projects/3", destination: "/projects/ovza-ltd", permanent: true },
      { source: "/projects/4", destination: "/projects/gates-of-egypt", permanent: true },
      { source: "/projects/5", destination: "/projects/nextjs-wordpress-cms", permanent: true },
      { source: "/projects/10", destination: "/projects/the-hires-lab", permanent: true },
      { source: "/projects/11", destination: "/projects/birds-marketing-agency", permanent: true },
      { source: "/projects/12", destination: "/projects/spudy-fries", permanent: true },
      {
        source: "/mahmoud-hussien-abdulhaliem-fullstack-cv.pdf",
        destination: CV_PATH,
        permanent: true,
      },
      {
        source: "/Mahmoud-Hussein-CV.pdf",
        destination: CV_PATH,
        permanent: true,
      },
      {
        source: "/Mahmoud%20Hussein%20Abdulhaliem%20\\(1\\).pdf",
        destination: CV_PATH,
        permanent: true,
      },
      {
        source: "/Mahmoud%20Hussein%20Abdulhaliem%20%281%29.pdf",
        destination: CV_PATH,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
