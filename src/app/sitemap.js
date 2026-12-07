import { LOCATIONS } from "@/data/locations";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Every indexable route. Location routes come from the same data that feeds generateStaticParams,
 * so a new city is indexed automatically.
 * lastModified uses a static date: Cache Components forbids reading the clock at prerender.
 */
const ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/products/hims", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/lims", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/pharmacy", changeFrequency: "monthly", priority: 0.9 },
  { path: "/solutions/abdm-integration", changeFrequency: "monthly", priority: 0.9 },
  { path: "/solutions/ayushman-bharat", changeFrequency: "monthly", priority: 0.9 },
  ...LOCATIONS.map((l) => ({ path: `/locations/${l.slug}`, changeFrequency: "monthly", priority: 0.8 })),
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap() {
  return ROUTES.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: new Date(`${siteConfig.lastUpdated}T00:00:00.000Z`),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
