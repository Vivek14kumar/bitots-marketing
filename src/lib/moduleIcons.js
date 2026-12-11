import {
  Building2,
  Fingerprint,
  FlaskConical,
  HeartPulse,
  Hospital,
  MapPin,
  Pill,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

/**
 * One icon per Bitots page, keyed by the page's href. Navbar menus, the drawer, related links and the
 * location "suite" rows read from here, so a module keeps the same icon everywhere on the site.
 */
const ICONS = {
  "/products/hims": Hospital,
  "/products/lims": FlaskConical,
  "/products/ris": ScanLine,
  "/products/pharmacy": Pill,
  "/solutions/abdm-integration": Fingerprint,
  "/solutions/ayushman-bharat": ShieldCheck,
  "/locations/mumbai": Building2,
  "/locations/noida": Building2,
  "/locations/bihar": MapPin,
};

/** Icon component for a site href; falls back to a neutral clinical mark. */
export function iconFor(href) {
  return ICONS[href] ?? HeartPulse;
}
