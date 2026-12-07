import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/design-system",
  transpilePackages: ["@ttdk-design-system/library-react"],
  typescript: {
    // @ttdk-design-system/library-react publishes raw .tsx source files with internal TS errors;
    // src/ itself is verified clean via `tsc --noEmit`.
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/design-system",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
