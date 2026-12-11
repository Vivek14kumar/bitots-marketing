/** Tiny className joiner (no dependency needed). */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Shared button styles — every CTA is at least 44px tall for touch.
 * Always combine base + one variant + ONE size (sm | md | lg). Sizing lives only in the size
 * tokens because Tailwind resolves conflicting utilities by stylesheet order, not class order.
 */
export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
  // ink — the default primary action on light surfaces
  primary: "bg-ink-950 text-white hover:bg-ink-800 focus-visible:outline-ink-700",
  // logo yellow — primary action on the dark ink band only
  accent: "bg-brand-400 text-ink-950 hover:bg-brand-300 focus-visible:outline-brand-400",
  // logo yellow on a light surface — the homepage hero's main CTA only (inset ring defines the edge on white)
  brand:
    "bg-brand-400 text-ink-950 shadow-sm ring-1 ring-ink-950/10 ring-inset hover:bg-brand-500 focus-visible:outline-ink-950",
  whatsapp: "bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:outline-emerald-700",
  secondary:
    "border border-slate-300 bg-white text-ink-950 hover:border-ink-950 focus-visible:outline-ink-700",
  secondaryDark: "border border-white/25 text-white hover:border-white/60 focus-visible:outline-brand-400",
  ghost: "text-ink-950 hover:bg-slate-100 focus-visible:outline-ink-700",
  sm: "min-h-[44px] px-3 text-sm",
  md: "min-h-[44px] px-4 text-sm",
  lg: "min-h-[48px] px-5 text-[15px]",
};

/** Indian-style grouping: 248600 -> "₹2,48,600". Deterministic on server and client. */
export function formatINR(value) {
  const negative = value < 0;
  const [intPart, decPart] = Math.abs(value).toFixed(0).split(".");
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
  return `${negative ? "−" : ""}₹${grouped}${decPart ? "." + decPart : ""}`;
}
