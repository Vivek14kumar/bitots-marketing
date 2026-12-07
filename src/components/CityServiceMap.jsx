import CityMapExplorer from "@/components/city-map/CityMapExplorer";
import { IndiaMapCanvas } from "@/components/ServiceCoverageMap";
import { CITY_MAPS, CITY_MAP_VIEWBOX, projectCityMap } from "@/data/cityMaps";
import { AREA_SUPPORT, CITY_SERVICE_AREAS, CITY_SERVICES } from "@/data/cityServiceAreas";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Regional service-area map for /locations/[city], with an "India view" toggle back to the pan-India map.
 * Server wrapper: it renders this city's geography (and the India map) to HTML and hands them to the
 * small client component that handles selection, so map data never ships as client JavaScript.
 * @param {{ city: "mumbai" | "noida" | "bihar" }} props
 */

const { width: W, height: H } = CITY_MAP_VIEWBOX;

const FILL_TONE = {
  land: "fill-ink-800/70 stroke-ink-400/80",
  context: "fill-ink-900 stroke-ink-700",
};
const LINE_TONE = {
  road: { className: "stroke-ink-600", width: 1.25 },
  river: { className: "stroke-ink-400/60", width: 1.25 },
  riverMajor: { className: "stroke-ink-400", width: 2.25 },
};

const pct = ([x, y]) => ({ left: `${((x / W) * 100).toFixed(2)}%`, top: `${((y / H) * 100).toFixed(2)}%` });

/** Gentle curve from the hub to an area, bowed to one side so overlapping straight lines stay legible. */
function connector([x1, y1], [x2, y2]) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const bow = len * 0.12;
  const cx = (x1 + x2) / 2 + (-(y2 - y1) / len) * bow;
  const cy = (y1 + y2) / 2 + ((x2 - x1) / len) * bow;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export default function CityServiceMap({ city }) {
  const geo = CITY_MAPS[city];
  const config = CITY_SERVICE_AREAS[city];
  const region = siteConfig.regions.find((r) => r.id === city);
  if (!geo || !config || !region) return null;

  const points = Object.fromEntries(config.areas.map((a) => [a.id, projectCityMap(geo, a.lonLat)]));
  const hub = points[config.hubId];
  const areas = config.areas.map(({ lonLat, ...a }) => ({ ...a, ...pct(points[a.id]) }));
  const connectors = config.areas.filter((a) => a.id !== config.hubId).map((a) => ({ id: a.id, d: connector(hub, points[a.id]) }));
  const geoLabels = config.geoLabels.map(({ lonLat, ...l }) => ({ ...l, ...pct(projectCityMap(geo, lonLat)) }));

  const baseMap = (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Map of ${config.name} showing Bitots service areas: ${config.areas.map((a) => a.name).join(", ")}`}
    >
      {geo.fills.map((f) => (
        <path
          key={f.tone}
          d={f.d}
          fillRule="evenodd"
          className={FILL_TONE[f.tone]}
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {geo.lines.map((l) => (
        <path
          key={l.tone}
          d={l.d}
          fill="none"
          className={LINE_TONE[l.tone].className}
          strokeWidth={LINE_TONE[l.tone].width}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );

  return (
    <CityMapExplorer
      cityName={config.name}
      areas={areas}
      hubId={config.hubId}
      connectors={connectors}
      geoLabels={geoLabels}
      legend={config.legend}
      attribution={config.attribution}
      services={CITY_SERVICES}
      support={AREA_SUPPORT}
      viewBox={CITY_MAP_VIEWBOX}
      baseMap={baseMap}
      indiaView={<IndiaMapCanvas activeCity={city} showCard={false} className="" />}
      indiaCard={{ name: region.city, localities: region.areas }}
    />
  );
}
