import { siteConfig } from "@/lib/siteConfig";

/** /robots.txt: every crawler may index the site except the lead API; the sitemap URL uses the canonical origin. */
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
    host: siteConfig.siteUrl,
  };
}
