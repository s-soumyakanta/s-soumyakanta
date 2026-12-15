import type { NextConfig } from "next";

// The whole site is exported as static files to out/ and served by GitHub
// Pages (see .github/workflows/deploy.yml). There is no server, so:
// - redirects and response headers can't be set here. GitHub Pages enforces
//   HTTPS and sends s-soumyakanta.com to www.s-soumyakanta.com itself once
//   the custom domain is set in the repo's Pages settings.
// - images are served as-is instead of through Next's image optimizer.
const nextConfig: NextConfig = {
  // Only for `next build`. In `next dev --turbopack`, export mode makes
  // /robots.txt and /sitemap.xml fail with "force-static not configured"
  // even though both set it; the production build handles them fine.
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  // Every page becomes <path>/index.html, which is how GitHub Pages serves
  // folders. Without it, /blog.html and the /blog/ folder would collide.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
