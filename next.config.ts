import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,

  // Addresses from the old site lead to the matching part of the new page.
  async redirects() {
    return [
      { source: "/o-nama", destination: "/#o-centru", permanent: true },
      { source: "/kontakt", destination: "/#kontakt", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
