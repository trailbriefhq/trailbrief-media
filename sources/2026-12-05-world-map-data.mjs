// Builds src/stories/world-map-data.ts (not committed here: 0.9 MB). Needs world-atlas@2.0.2 + topojson-client@3.1.0 unpacked under /tmp/claude-0/geo (npm pack) and d3-geo.
// Run: node 2026-12-05-world-map-data.mjs src/stories/world-map-data.ts
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const d3 = require("/opt/npm-tools/node_modules/d3-geo");
const topo = require("/tmp/claude-0/geo/tc/package/dist/topojson-client.js");
const fs = require("fs");
const world = JSON.parse(fs.readFileSync("/tmp/claude-0/geo/wa/package/land-50m.json"));
const world110 = JSON.parse(fs.readFileSync("/tmp/claude-0/geo/wa/package/land-110m.json"));
const countries = JSON.parse(fs.readFileSync("/tmp/claude-0/geo/wa/package/countries-50m.json"));
const land = topo.feature(world, world.objects.land);
const W = 2000;
const proj = d3.geoNaturalEarth1().fitWidth(W, { type: "Sphere" });
const path = d3.geoPath(proj).digits(1);
const H = Math.ceil(path.bounds({ type: "Sphere" })[1][1]);
const cs = topo.feature(countries, countries.objects.countries).features;
const pick = (n) => cs.find((f) => f.properties.name === n);
const canada = pick("Canada");
const sphere = path({ type: "Sphere" });
const grat = path(d3.geoGraticule10());
const peaks = {
  everest: [86.925, 27.988], aconcagua: [-70.011, -32.653], denali: [-151.007, 63.069],
  kilimanjaro: [37.355, -3.066], elbrus: [42.439, 43.355], vinson: [-85.617, -78.525],
  kosciuszko: [148.263, -36.456], carstensz: [137.158, -4.079],
};
const P = Object.fromEntries(Object.entries(peaks).map(([k, v]) => [k, proj(v).map((x) => +x.toFixed(1))]));
const out = `// Generated Dec 5, 2026 from Natural Earth 1:50m and 1:110m (public domain) via world-atlas 2.0.2 (ISC) + d3-geo, Natural Earth projection, ${W}x${H}.
// Peak positions are the published summit coordinates, projected the same way.
export const MAP_W = ${W};
export const MAP_H = ${H};
export const SPHERE = ${JSON.stringify(sphere)};
export const GRAT = ${JSON.stringify(grat)};
export const LAND = ${JSON.stringify(path(land))};
export const LAND_LIGHT = ${JSON.stringify(path(topo.feature(world110, world110.objects.land)))};
export const CANADA = ${JSON.stringify(path(canada))};
export const PEAKS: Record<string, [number, number]> = ${JSON.stringify(P)};
`;
fs.writeFileSync(process.argv[2], out);
console.log(W, H, (out.length / 1024).toFixed(0) + " KB", P);
