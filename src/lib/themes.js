/**
 * Page accent themes. The site stays ink + Bitots clinical teal (brand-*); the two solution pages add a restrained accent
 * that echoes their programme: ABDM -> teal #0D9488 (teal-600) + sky #0284C7 (sky-600), Ayushman Bharat
 * PM-JAY -> saffron #EA580C (orange-600) + emerald #059669 (emerald-600).
 * The -600 shades are used for icons, rules and bars (non-text, ≥ 3:1 on white); text uses -700/-800
 * so small labels pass WCAG AA. Full class strings live here so Tailwind can see them.
 * No emblems or government marks: these are colour accents only.
 */
export const THEMES = {
  default: {
    rule: "bg-brand-600",
    iconBadge: "bg-slate-100 text-ink-950 group-hover:bg-ink-950 group-hover:text-brand-400",
    iconUnderline: "bg-brand-600",
    check: "text-ink-950",
    keyText: "text-ink-950",
    keyTag: "border border-slate-200 text-ink-700",
    noteRule: "border-brand-600",
    barFill: "bg-brand-600",
    barTrack: "bg-slate-200",
  },
  abdm: {
    rule: "bg-teal-600",
    iconBadge: "bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white",
    iconUnderline: "bg-sky-600",
    check: "text-teal-700",
    keyText: "text-teal-700",
    keyTag: "bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-200",
    noteRule: "border-teal-600",
    barFill: "bg-teal-600",
    barTrack: "bg-sky-100",
  },
  pmjay: {
    rule: "bg-orange-600",
    iconBadge: "bg-orange-50 text-orange-700 group-hover:bg-orange-700 group-hover:text-white",
    iconUnderline: "bg-emerald-600",
    check: "text-emerald-700",
    keyText: "text-orange-700",
    keyTag: "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200",
    noteRule: "border-orange-600",
    barFill: "bg-emerald-600",
    barTrack: "bg-orange-100",
  },
};

export const themeFor = (name) => THEMES[name] ?? THEMES.default;
