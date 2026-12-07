/**
 * Regenerates src/data/cityMaps.js: the base geography behind CityServiceMap on /locations/[city].
 *
 *   node scripts/build-city-maps.mjs <input-dir>
 *
 * <input-dir> must hold (keep these out of the repo; they are large):
 *   Natural Earth 1:10m, public domain (https://github.com/nvkelso/natural-earth-vector, geojson/):
 *     ne_10m_admin_1_states_provinces.geojson, ne_10m_rivers_lake_centerlines.geojson
 *   OpenStreetMap extracts from the Overpass API (© OpenStreetMap contributors, ODbL — the map credits them):
 *     mumbai-coast.json   way["natural"="coastline"](18.70,72.50,19.50,73.30); out geom;   (optional: without it
 *                         the Mumbai land shape falls back to ne_10m_admin_0_countries_ind.geojson, which is coarser)
 *     mumbai-roads.json   way["highway"~"^(motorway|trunk)$"](18.85,72.75,19.40,73.20); out tags geom;
 *     noida-admin.json    relation["boundary"="administrative"]["admin_level"="4"]["name"="Delhi"] and
 *                         relation["boundary"="administrative"]["admin_level"="5"]["name"~"Gautam|Ghaziabad"]; out geom;
 *     noida-water.json    way["waterway"="river"]["name"~"Yamuna|Hindon",i](28.25,77.10,28.85,77.70); out tags geom;
 *     noida-roads.json    way["highway"~"^(motorway|trunk)$"](28.35,77.18,28.78,77.62); out tags geom;
 *
 * Every map uses the same 600 × 673 viewBox as the India map, so the two views swap without layout shift.
 * Projection: equirectangular scaled by cos(centre latitude), which is accurate at city and state scale.
 */
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const OUT = process.argv[3] || "src/data/cityMaps.js";
if (!dir) {
  console.error("usage: node scripts/build-city-maps.mjs <input-dir> [output]");
  process.exit(1);
}
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));

const W = 600;
const H = 673;
const TOL = 0.7; // Douglas–Peucker tolerance in viewBox units

/* ── projection ───────────────────────────────────────────────────────────── */
function makeView({ lon, lat, widthDeg }) {
  const cos = Math.cos((lat * Math.PI) / 180);
  const k = W / (widthDeg * cos);
  const heightDeg = H / k;
  const view = { west: lon - widthDeg / 2, east: lon + widthDeg / 2, south: lat - heightDeg / 2, north: lat + heightDeg / 2, cos, k };
  view.project = ([x, y]) => [(x - view.west) * cos * k, (view.north - y) * k];
  return view;
}

/* ── geometry helpers (lon/lat space) ─────────────────────────────────────── */
const key = (p) => `${p[0]},${p[1]}`;

/** Join ways whose end meets another's start (coastlines and rivers are drawn in a consistent direction). */
function mergeChains(ways, { reversible = false } = {}) {
  const chains = ways.map((w) => w.slice());
  let merged = true;
  while (merged) {
    merged = false;
    outer: for (let i = 0; i < chains.length; i++) {
      for (let j = 0; j < chains.length; j++) {
        if (i === j) continue;
        const a = chains[i];
        let b = chains[j];
        if (key(a[0]) === key(a[a.length - 1])) continue;
        if (key(a[a.length - 1]) !== key(b[0]) && reversible && key(a[a.length - 1]) === key(b[b.length - 1])) b = b.slice().reverse();
        if (key(a[a.length - 1]) === key(b[0])) {
          chains[i] = a.concat(b.slice(1));
          chains.splice(j, 1);
          merged = true;
          break outer;
        }
      }
    }
  }
  return chains;
}

/** Sutherland–Hodgman: clip a closed ring to the rectangle. */
function clipRing(ring, r) {
  const edges = [
    [(p) => p[0] >= r.west, (a, b) => lerpX(a, b, r.west)],
    [(p) => p[0] <= r.east, (a, b) => lerpX(a, b, r.east)],
    [(p) => p[1] >= r.south, (a, b) => lerpY(a, b, r.south)],
    [(p) => p[1] <= r.north, (a, b) => lerpY(a, b, r.north)],
  ];
  let out = ring;
  for (const [inside, cut] of edges) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i];
      const prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cut(prev, cur));
        out.push(cur);
      } else if (inside(prev)) out.push(cut(prev, cur));
    }
    if (!out.length) break;
  }
  return out;
}
const lerpX = (a, b, x) => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
const lerpY = (a, b, y) => [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y];

/** Liang–Barsky per segment: split a polyline into the runs that lie inside the rectangle. */
function clipLine(line, r) {
  const runs = [];
  let run = null;
  for (let i = 0; i < line.length - 1; i++) {
    const seg = clipSegment(line[i], line[i + 1], r);
    if (!seg) {
      if (run) runs.push(run), (run = null);
      continue;
    }
    const [p, q, enteredInside, leftInside] = seg;
    if (!run || !enteredInside) {
      if (run) runs.push(run);
      run = [p];
    }
    run.push(q);
    if (!leftInside) runs.push(run), (run = null);
  }
  if (run) runs.push(run);
  return runs;
}
function clipSegment(a, b, r) {
  let t0 = 0;
  let t1 = 1;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  for (const [p, q] of [
    [-dx, a[0] - r.west],
    [dx, r.east - a[0]],
    [-dy, a[1] - r.south],
    [dy, r.north - a[1]],
  ]) {
    if (p === 0) {
      if (q < 0) return null;
    } else {
      const t = q / p;
      if (p < 0) t0 = Math.max(t0, t);
      else t1 = Math.min(t1, t);
    }
  }
  if (t0 > t1) return null;
  return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy], t0 === 0, t1 === 1];
}

/**
 * Turn coastline chains (land on the left) into land polygons inside the rectangle: open runs are
 * closed by walking the rectangle's edge counter-clockwise from each exit to the next entry.
 */
function coastlineToLand(ways, r) {
  const chains = mergeChains(ways);
  const polys = [];
  const runs = [];
  for (const c of chains) {
    if (key(c[0]) === key(c[c.length - 1])) {
      const clipped = clipRing(c, r);
      if (clipped.length > 2) polys.push(clipped);
    } else {
      for (const run of clipLine(c, r)) if (onEdge(run[0], r) && onEdge(run[run.length - 1], r)) runs.push(run);
    }
  }
  const P = 2 * (r.east - r.west) + 2 * (r.north - r.south);
  const perim = (p) => {
    const e = 1e-9;
    if (Math.abs(p[1] - r.south) < e) return p[0] - r.west;
    if (Math.abs(p[0] - r.east) < e) return r.east - r.west + (p[1] - r.south);
    if (Math.abs(p[1] - r.north) < e) return r.east - r.west + (r.north - r.south) + (r.east - p[0]);
    return 2 * (r.east - r.west) + (r.north - r.south) + (r.north - p[1]);
  };
  const corners = [
    [perim([r.east, r.south]) || 0, [r.east, r.south]],
    [r.east - r.west + (r.north - r.south), [r.east, r.north]],
    [2 * (r.east - r.west) + (r.north - r.south), [r.west, r.north]],
    [P, [r.west, r.south]],
  ];
  const items = runs.map((run) => ({ run, tin: perim(run[0]), tout: perim(run[run.length - 1]), used: false }));
  for (const start of items) {
    if (start.used) continue;
    const ring = [];
    let cur = start;
    for (let guard = 0; guard < items.length + 1; guard++) {
      cur.used = true;
      ring.push(...cur.run);
      // next entry counter-clockwise from this exit
      const from = cur.tout;
      let best = null;
      let bestD = Infinity;
      for (const it of items) {
        const d = (it.tin - from + P) % P;
        if (d < bestD && (!it.used || it === start)) (bestD = d), (best = it);
      }
      for (const [t, corner] of corners.map(([t, c]) => [(t - from + P) % P, c]).sort((a, b) => a[0] - b[0]))
        if (t > 0 && t < bestD) ring.push(corner);
      if (!best || best === start) break;
      cur = best;
    }
    polys.push(ring);
  }
  return polys;
}
const onEdge = (p, r) =>
  Math.abs(p[0] - r.west) < 1e-9 || Math.abs(p[0] - r.east) < 1e-9 || Math.abs(p[1] - r.south) < 1e-9 || Math.abs(p[1] - r.north) < 1e-9;

/** Assemble an OSM boundary relation's outer ways into closed rings. */
function relationRings(rel) {
  const ways = rel.members.filter((m) => m.type === "way" && m.role !== "inner" && m.geometry).map((m) => m.geometry.map((g) => [g.lon, g.lat]));
  return mergeChains(ways, { reversible: true }).filter((c) => c.length > 3);
}

/* ── output helpers (projected space) ─────────────────────────────────────── */
function dp(pts, eps) {
  if (pts.length < 3) return pts;
  let max = 0;
  let idx = 0;
  const [ax, ay] = pts[0];
  const [bx, by] = pts[pts.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / len;
    if (d > max) (max = d), (idx = i);
  }
  if (max <= eps) return [pts[0], pts[pts.length - 1]];
  return [...dp(pts.slice(0, idx + 1), eps).slice(0, -1), ...dp(pts.slice(idx), eps)];
}
const area = (r) => Math.abs(r.reduce((t, [x1, y1], i) => t + x1 * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * y1, 0) / 2);
const n = (v) => String(Math.round(v * 10) / 10);
const pathOf = (lines, closed) => lines.map((l) => "M" + l.map((p) => `${n(p[0])} ${n(p[1])}`).join("L") + (closed ? "Z" : "")).join("");

function ringsPath(view, rings, { minArea = 6 } = {}) {
  const out = [];
  for (const ring of rings) {
    const clipped = clipRing(ring, pad(view));
    if (clipped.length < 3) continue;
    const proj = clipped.map(view.project);
    const half = Math.floor(proj.length / 2);
    const s = [...dp(proj.slice(0, half + 1), TOL).slice(0, -1), ...dp(proj.slice(half), TOL)];
    if (s.length > 2 && area(s) >= minArea) out.push(s);
  }
  return pathOf(out, true);
}
function linesPath(view, lines, { minLength = 8 } = {}) {
  const out = [];
  for (const line of lines)
    for (const run of clipLine(line, pad(view))) {
      const s = dp(run.map(view.project), TOL);
      const length = s.reduce((t, p, i) => (i ? t + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0);
      if (length >= minLength) out.push(s);
    }
  return pathOf(out, false);
}
/** View rectangle plus a small margin, so strokes run cleanly off the edge. */
const pad = (v) => {
  const mx = (v.east - v.west) * 0.02;
  const my = (v.north - v.south) * 0.02;
  return { west: v.west - mx, east: v.east + mx, south: v.south - my, north: v.north + my };
};

const osmWays = (file, filter = () => true) =>
  read(file)
    .elements.filter((e) => e.type === "way" && e.geometry && filter(e.tags || {}))
    .map((e) => e.geometry.map((g) => [g.lon, g.lat]));
const nameOf = (t) => `${t.name || ""} ${t["name:en"] || ""} ${t.ref || ""}`;

/* ── Mumbai ───────────────────────────────────────────────────────────────── */
function mumbai() {
  const view = makeView({ lon: 72.93, lat: 19.1, widthDeg: 0.5 });
  // Preferred: the OSM coastline (creeks and harbour in detail). Fallback when it could not be fetched:
  // Natural Earth 1:10m India outline (ne_10m_admin_0_countries_ind.geojson), which is coarser.
  const land = fs.existsSync(path.join(dir, "mumbai-coast.json"))
    ? coastlineToLand(osmWays("mumbai-coast.json"), pad(view))
    : read("ne_10m_admin_0_countries_ind.geojson")
        .features.find((f) => f.properties.ADM0_A3 === "IND")
        .geometry.coordinates.map((p) => p[0]);
  const roads = osmWays("mumbai-roads.json", (t) =>
    /western express|eastern express|sion.?panvel|atal setu|trans.?harbour|thane.?belapur|mumbai.?nashik|ghodbunder/i.test(nameOf(t)),
  );
  return {
    view,
    fills: [{ tone: "land", d: ringsPath(view, land, { minArea: 10 }) }],
    lines: [{ tone: "road", d: linesPath(view, mergeChains(roads, { reversible: true }), { minLength: 1 }) }],
  };
}

/* ── Noida / NCR ──────────────────────────────────────────────────────────── */
function noida() {
  const view = makeView({ lon: 77.4, lat: 28.56, widthDeg: 0.38 });
  const admin = read("noida-admin.json").elements.filter((e) => e.type === "relation");
  const byName = (re) => admin.filter((r) => re.test(r.tags.name || "")).flatMap(relationRings);
  const rivers = (re) => mergeChains(osmWays("noida-water.json", (t) => re.test(nameOf(t))), { reversible: true });
  const roads = osmWays("noida-roads.json", (t) =>
    /noida.?greater noida|greater noida expressway|delhi\s*[-–]?\s*meerut|dnd|nh.?9\b|nh.?24\b|yamuna expressway/i.test(nameOf(t)),
  );
  return {
    view,
    fills: [
      { tone: "context", d: ringsPath(view, byName(/^Delhi$/)) },
      { tone: "land", d: ringsPath(view, byName(/Gautam|Ghaziabad/)) },
    ],
    lines: [
      { tone: "road", d: linesPath(view, mergeChains(roads, { reversible: true }), { minLength: 1 }) },
      { tone: "river", d: linesPath(view, rivers(/hindon|हिंडन/i)) },
      { tone: "riverMajor", d: linesPath(view, rivers(/yamuna|यमुना/i)) },
    ],
  };
}

/* ── Bihar ────────────────────────────────────────────────────────────────── */
function bihar() {
  const view = makeView({ lon: 85.8, lat: 25.9, widthDeg: 5.3 });
  const states = read("ne_10m_admin_1_states_provinces.geojson").features;
  const ringsOf = (f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map((p) => p[0]));
  const biharF = states.filter((f) => f.properties.name === "Bihar" && f.properties.admin === "India");
  const rivers = read("ne_10m_rivers_lake_centerlines.geojson").features;
  const riverLines = (re) =>
    rivers
      .filter((f) => re.test(f.properties.name || ""))
      .flatMap((f) => (f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates));
  return {
    view,
    // Bihar alone: neighbours are named with text labels on the map rather than drawn.
    fills: [{ tone: "land", d: ringsPath(view, biharF.flatMap(ringsOf)) }],
    lines: [
      { tone: "river", d: linesPath(view, riverLines(/^(Son|Gandak|Sapt|Ghäghara|Ghaghara|Kosi)/i)) },
      { tone: "riverMajor", d: linesPath(view, riverLines(/^Ganges$/i)) },
    ],
  };
}

/* ── write ────────────────────────────────────────────────────────────────── */
const builders = { mumbai, noida, bihar };
const only = process.env.ONLY ? process.env.ONLY.split(",") : Object.keys(builders); // ONLY=bihar for a partial test build
const maps = Object.fromEntries(only.map((id) => [id, builders[id]()]));
const body = Object.entries(maps)
  .map(([id, m]) => {
    const v = m.view;
    const layers = (arr) => arr.filter((l) => l.d).map((l) => `      { tone: "${l.tone}", d: "${l.d}" },`).join("\n");
    return `  ${id}: {
    // west, north, cos(lat), scale — see projectCityMap()
    projection: [${v.west.toFixed(5)}, ${v.north.toFixed(5)}, ${v.cos.toFixed(6)}, ${v.k.toFixed(4)}],
    fills: [
${layers(m.fills)}
    ],
    lines: [
${layers(m.lines)}
    ],
  },`;
  })
  .join("\n");

const MUMBAI_LAND_SOURCE = fs.existsSync(path.join(dir, "mumbai-coast.json")) ? "OpenStreetMap coastline" : "Natural Earth 1:10m (fallback)";
const file = `/**
 * Base geography for CityServiceMap, generated by scripts/build-city-maps.mjs. Regenerate rather than hand-edit.
 * Mumbai roads, Noida: © OpenStreetMap contributors (ODbL). Mumbai land: ${MUMBAI_LAND_SOURCE}. Bihar: Natural Earth (public domain).
 * Same 600 × 673 viewBox as the India map (src/data/indiaMap.js).
 */
export const CITY_MAP_VIEWBOX = { width: ${W}, height: ${H} };

export const CITY_MAPS = {
${body}
};

/** [longitude, latitude] → [x, y] in a city map's viewBox. */
export function projectCityMap(map, [lon, lat]) {
  const [west, north, cos, k] = map.projection;
  return [(lon - west) * cos * k, (north - lat) * k];
}
`;
fs.writeFileSync(OUT, file);
for (const [id, m] of Object.entries(maps))
  console.log(id, [...m.fills, ...m.lines].map((l) => `${l.tone}:${l.d.length}`).join(" "));
console.log("bytes", file.length);
