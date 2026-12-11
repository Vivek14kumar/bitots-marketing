import { LOCATIONS } from "@/data/locations";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Every indexable route, served at /sitemap.xml and declared in robots.txt for Google Search Console.
 * Location routes come from the same data that feeds generateStaticParams, so a new city is indexed
 * automatically. URLs are absolute and built from siteConfig.siteUrl (NEXT_PUBLIC_SITE_URL), matching
 * each page's canonical.
 *
 * lastModified: a static date, because Cache Components forbids reading the clock at prerender.
 * Bump siteConfig.lastUpdated when the site's content changes, or give a route its own `updated`
 * (YYYY-MM-DD) when only that page changed.
 */
const ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/products/hims", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/lims", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/ris", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/pharmacy", changeFrequency: "monthly", priority: 0.9 },
  { path: "/solutions/abdm-integration", changeFrequency: "monthly", priority: 0.9 },
  { path: "/solutions/ayushman-bharat", changeFrequency: "monthly", priority: 0.9 },
  ...LOCATIONS.map((l) => ({ path: `/locations/${l.slug}`, changeFrequency: "monthly", priority: 0.8 })),
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/about", changeFrequency: "yearly", priority: 0.6 },
];

export default function sitemap() {
  return ROUTES.map((r) => ({
    url: `${siteConfig.siteUrl}${r.path}`, // root has no trailing slash, matching its canonical
    lastModified: new Date(`${r.updated ?? siteConfig.lastUpdated}T00:00:00.000Z`),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
