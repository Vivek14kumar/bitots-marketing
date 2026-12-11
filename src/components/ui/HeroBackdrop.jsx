/**
 * Decorative dot grid for hero sections. The parent section needs `relative isolate` so the grid sits
 * behind the content (-z-10) without escaping the section. Static CSS only: nothing to hydrate, no motion.
 */
export default function HeroBackdrop() {
  return <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10" />;
}
