import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The encrypted case studies are read from disk at runtime; ship them with the server code.
  outputFileTracingIncludes: {
    "/": ["./sealed/**/*"],
    "/work/[slug]": ["./sealed/**/*"],
    "/media/[...path]": ["./sealed/**/*"],
  },
  async headers() {
    return [{ source: "/work/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
