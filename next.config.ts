import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/google-ads', destination: '/services/google-ads', permanent: true },
      { source: '/google-ads-management', destination: '/services/google-ads', permanent: true },
      { source: '/ppc', destination: '/services/google-ads', permanent: true },
      { source: '/ppc-management', destination: '/services/google-ads', permanent: true },
      { source: '/seo', destination: '/services/seo', permanent: true },
      { source: '/seo-services', destination: '/services/seo', permanent: true },
      { source: '/meta-ads', destination: '/services/meta-ads', permanent: true },
      { source: '/facebook-ads', destination: '/services/meta-ads', permanent: true },
      { source: '/social-media-ads', destination: '/services/meta-ads', permanent: true },
      { source: '/web-design', destination: '/services/web-design', permanent: true },
      { source: '/website-design', destination: '/services/web-design', permanent: true },
      { source: '/get-started', destination: '/contact', permanent: true },
      { source: '/free-audit', destination: '/contact', permanent: true },
      { source: '/book-call', destination: '/contact', permanent: true },
    ];
  },
};

export default nextConfig;