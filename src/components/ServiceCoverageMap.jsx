import Link from "next/link";
import { INDIA_PATH, ISLAND_DOTS, MAP_VIEWBOX, projectLonLat } from "@/data/indiaMap";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";

/**
 * India map with the three on-site hubs (Mumbai, Noida, Bihar) from siteConfig.regions.
 * Server component, no client JS: the active pulse is a CSS keyframe (transform + opacity,
 * stopped by prefers-reduced-motion) and the other pins are plain links with CSS hover/focus tooltips.
 * @param {{ activeCity?: "mumbai" | "noida" | "bihar" | null, className?: string }} props
 */

const { width: W, height: H } = MAP_VIEWBOX;

const HUBS = siteConfig.regions.map((r) => {
  const [x, y] = projectLonLat(...r.lonLat);
  return { ...r, x, y, left: `${((x / W) * 100).toFixed(2)}%`, top: `${((y / H) * 100).toFixed(2)}%` };
});

// Where each hub's label card (from sm up) and tooltip sit relative to its pin, clear of the other pins.
const PLACEMENT = {
  mumbai: "left-5 top-0 -translate-y-1/2",
  noida: "bottom-5 -left-10",
  bihar: "top-5 -left-16",
};

// Gentle arcs between every pair of hubs, bowed north so they read as routes rather than borders.
const ARCS = HUBS.flatMap((a, i) =>
  HUBS.slice(i + 1).map((b) => {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    let nx = -dy / len;
    let ny = dx / len;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const bow = len * 0.2;
    const d = `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${(mx + nx * bow).toFixed(1)} ${(my + ny * bow).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    return { key: `${a.id}-${b.id}`, d, ids: [a.id, b.id] };
  }),
);

const HUB_NAMES = HUBS.map((h) => h.city).join(" · ");

export default function ServiceCoverageMap({ activeCity = null, className }) {
  const active = HUBS.find((h) => h.id === activeCity) ?? null;

  return (
    <figure className={cn("overflow-hidden rounded-xl border border-slate-200 bg-white", className)}>
      {/* dot matrix fills the whole panel; the map box keeps India's aspect ratio so the HTML pins line up with the SVG */}
      <div className="relative bg-ink-950 bg-[radial-gradient(circle,var(--color-ink-800)_1.1px,transparent_1.4px)] bg-size-[14px_14px] px-4 pt-10 pb-4">
        <p className="eyebrow absolute top-4 left-4 z-10 text-ink-300">Service coverage</p>

        <IndiaMapCanvas activeCity={activeCity} />

        {/* Phones: no room to float the card beside the pins, so it docks under the map instead. */}
        {active ? <HubCard hub={active} className="mt-4 sm:hidden" /> : null}
      </div>

      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
        {active ? (
          <span className="flex items-center gap-2 font-medium text-ink-950">
            <span className="size-2.5 rounded-full bg-brand-400 ring-2 ring-ink-950" aria-hidden="true" />
            {active.city} hub
          </span>
        ) : null}
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-white ring-2 ring-ink-950" aria-hidden="true" />
          On-site coverage: {HUB_NAMES}
        </span>
        <span className="flex items-center gap-2">
          <svg width="18" height="4" viewBox="0 0 18 4" aria-hidden="true" className="stroke-ink-400">
            <path d="M1 2h16" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
          </svg>
          Remote onboarding across India
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * The map itself (outline, arcs and pins) without the card chrome, so CityServiceMap can reuse it as its
 * India view. `showCard` adds the floating active-hub card (sm and up). `className` sets the width.
 */
export function IndiaMapCanvas({ activeCity = null, showCard = true, className = "max-w-[20rem] sm:max-w-[21.5rem]" }) {
  const active = HUBS.find((h) => h.id === activeCity) ?? null;
  return (
    <div className={cn("relative mx-auto aspect-[600/673] w-full", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={`Map of India showing Bitots on-site hubs in ${HUB_NAMES}${active ? `, with ${active.city} highlighted` : ""}`}
      >
        <path
          d={INDIA_PATH}
          fillRule="evenodd"
          className="fill-ink-900 stroke-ink-500"
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <g className="fill-ink-500">
          {ISLAND_DOTS.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" />
          ))}
        </g>

        <g fill="none" strokeWidth="1.25" strokeDasharray="3 5" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          {ARCS.map((arc) => (
            <path
              key={arc.key}
              d={arc.d}
              vectorEffect="non-scaling-stroke"
              className={active && arc.ids.includes(active.id) ? "stroke-brand-400/70" : "stroke-ink-400/50"}
            />
          ))}
        </g>
      </svg>

      {HUBS.map((hub) =>
        hub.id === active?.id ? (
          <div key={hub.id} className="absolute z-20 size-0" style={{ left: hub.left, top: hub.top }}>
            <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <span className="absolute inset-0 animate-map-pulse rounded-full border-2 border-brand-400" />
              <span className="absolute inset-0 rounded-full bg-brand-400 ring-[3px] ring-ink-950" />
            </span>
            {showCard ? <HubCard hub={hub} className={cn("absolute hidden w-52 sm:block", PLACEMENT[hub.id])} /> : null}
          </div>
        ) : (
          <div
            key={hub.id}
            className="group absolute z-10 size-0 hover:z-30 has-focus-visible:z-30"
            style={{ left: hub.left, top: hub.top }}
          >
            <Link
              href={hub.href}
              className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-brand-400"
            >
              <span
                className="size-2.5 rounded-full bg-white ring-[3px] ring-ink-950 transition-transform group-hover:scale-125 group-has-focus-visible:scale-125"
                aria-hidden="true"
              />
              <span className="absolute top-1/2 left-[calc(50%+0.6rem)] -translate-y-1/2 text-[11px] font-semibold whitespace-nowrap text-ink-200 group-hover:text-white">
                <span className="sr-only">Hospital software in </span>
                {hub.city}
              </span>
            </Link>
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute w-40 rounded-md bg-white px-3 py-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-has-focus-visible:opacity-100 sm:w-52",
                PLACEMENT[hub.id],
              )}
            >
              <span className="block text-[13px] font-semibold text-ink-950">{hub.city}</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">{hub.areas}</span>
              <span className="mt-1.5 block text-[11px] font-semibold text-ink-950">View {hub.city} page →</span>
            </span>
          </div>
        ),
      )}
    </div>
  );
}

/** Active hub: name, the areas the team covers on site, and its support status. */
function HubCard({ hub, className }) {
  return (
    <div className={cn("rounded-md bg-white px-3 py-2.5", className)}>
      <p className="text-sm font-semibold text-ink-950">{hub.city}</p>
      <p className="mt-0.5 text-xs leading-snug text-slate-500">{hub.areas}</p>
      <p className="mt-2 flex items-center gap-1.5 border-t border-slate-200 pt-2 text-[11px] font-medium text-slate-700">
        <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
        On-site &amp; remote support
      </p>
    </div>
  );
}
