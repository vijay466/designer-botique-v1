import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Our prototype placeholders are generated SVGs. Real photography
    // (JPEG/WebP via Vercel Blob or a CMS) will use the default pipeline —
    // this flag only affects local SVG assets.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    formats: ["image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Staged/blob-hosted uploads from the admin Media Library later.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
};

export default nextConfig;
