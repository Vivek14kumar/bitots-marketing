/**
 * Regenerates src/data/indiaMap.js (the outline used by ServiceCoverageMap).
 *
 * Source: Natural Earth 1:10m "admin 0 countries, India point of view" (public domain), which follows
 * India's official boundary (all of J&K and Ladakh incl. Gilgit-Baltistan and Aksai Chin, Arunachal).
 *   curl -L -o ne_india.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries_ind.geojson
 *   node scripts/build-india-map.mjs ne_india.geojson src/data/indiaMap.js
 * Keep the downloaded file out of the repo (13 MB).
 */
import fs from "node:fs";
const g = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const out = process.argv[3];
const india = g.features.find((f) => f.properties.ADM0_A3 === "IND");
const polys = india.geometry.coordinates.map((p) => p[0]);

// Mercator, scaled so the mainland spans the viewBox with a small margin.
const LON0 = 67.6, LON1 = 97.9, LAT0 = 6.4, LAT1 = 37.4;
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const W = 600;
const K = W / ((LON1 - LON0) * Math.PI / 180);
const H = Math.round((merc(LAT1) - merc(LAT0)) * K);
const proj = ([lon, lat]) => [((lon - LON0) * Math.PI / 180) * K, (merc(LAT1) - merc(lat)) * K];

function dp(pts, eps) {
  if (pts.length < 3) return pts;
  let max = 0, idx = 0;
  const [ax, ay] = pts[0], [bx, by] = pts[pts.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len;
    if (d > max) { max = d; idx = i; }
  }
  if (max <= eps) return [pts[0], pts[pts.length - 1]];
  return [...dp(pts.slice(0, idx + 1), eps).slice(0, -1), ...dp(pts.slice(idx), eps)];
}
const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; a += x1 * y2 - x2 * y1; } return Math.abs(a / 2); };
const fmt = (n) => (Math.round(n * 10) / 10).toString();

const rings = [];
const dots = [];
for (const poly of polys) {
  const r = poly.map(proj);
  const a = area(r);
  if (a > 2) {
    // Split closed ring in two halves so DP keeps both ends.
    const mid = Math.floor(r.length / 2);
    const s = [...dp(r.slice(0, mid + 1), 0.9).slice(0, -1), ...dp(r.slice(mid), 0.9)];
    if (s.length >= 4) rings.push(s);
  } else {
    // Tiny islands (Lakshadweep, outer Nicobar islets): a dot at the centroid.
    const cx = r.reduce((t, p) => t + p[0], 0) / r.length, cy = r.reduce((t, p) => t + p[1], 0) / r.length;
    dots.push([cx, cy]);
  }
}
// Merge dots closer than 6 units so the island chains read as a few points, not a smear.
const merged = [];
for (const d of dots) if (!merged.some((m) => Math.hypot(m[0] - d[0], m[1] - d[1]) < 6)) merged.push(d);

const d = rings.map((r) => "M" + r.map((p) => fmt(p[0]) + " " + fmt(p[1])).join("L") + "Z").join("");
const pts = rings.reduce((t, r) => t + r.length, 0);
const body = `/**
 * India outline for ServiceCoverageMap, generated from Natural Earth 1:10m
 * "admin 0 countries, India point of view" (public domain, naturalearthdata.com),
 * which follows India's official boundary: all of Jammu & Kashmir and Ladakh
 * (including Gilgit-Baltistan and Aksai Chin) and Arunachal Pradesh.
 * Mercator projection, simplified to ${pts} points. Regenerate rather than hand-edit.
 */
export const MAP_VIEWBOX = { width: ${W}, height: ${H} };

/** Mainland plus the larger Andaman & Nicobar islands. */
export const INDIA_PATH =
  "${d}";

/** Lakshadweep and the smallest Andaman & Nicobar islands, too small to draw as shapes. */
export const ISLAND_DOTS = ${JSON.stringify(merged.map((p) => p.map((n) => Math.round(n * 10) / 10)))};

const LON0 = ${LON0};
const K = ${K.toFixed(4)};
const MERC_TOP = ${merc(LAT1).toFixed(6)};

/** [longitude, latitude] → [x, y] in the map's viewBox. */
export function projectLonLat(lon, lat) {
  const y = Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  return [((lon - LON0) * Math.PI) / 180 * K, (MERC_TOP - y) * K];
}
`;
fs.writeFileSync(out, body);
console.log({ W, H, rings: rings.length, pts, dots: dots.length, merged: merged.length, bytes: body.length });
