// Builds src/stories/denali-map-data.ts for the Dec 12, 2026 Denali name video.
// Data: us-atlas 3.0.1 states-10m (U.S. Census Bureau cartographic boundaries, public domain; ISC package),
// world-atlas 2.0.2 land-50m + countries-50m (Natural Earth, public domain), d3-geo. npm pack'ed under /tmp/claude-0/geo.
// Run: node denali-map-data.mjs ../../trailbrief-site/tools/videos/src/stories/denali-map-data.ts
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const d3 = require("/opt/npm-tools/node_modules/d3-geo");
const topo = require("/tmp/claude-0/geo/topojson-client/package/dist/topojson-client.js");
const fs = require("fs");
const G = "/tmp/claude-0/geo/";
const states = JSON.parse(fs.readFileSync(G + "us-atlas/package/states-10m.json"));
const land = JSON.parse(fs.readFileSync(G + "world-atlas/package/land-50m.json"));
const countries = JSON.parse(fs.readFileSync(G + "world-atlas/package/countries-50m.json"));
const st = topo.feature(states, states.objects.states).features;
const AK = st.find((f) => f.properties.name === "Alaska");
const OH = st.find((f) => f.properties.name === "Ohio");
const lower = topo.mesh(states, states.objects.states, (a, b) => a !== b);
const LAND = topo.feature(land, land.objects.land);
const borders = topo.mesh(countries, countries.objects.countries, (a, b) => a !== b);
const DENALI = [-151.007, 63.069]; // summit coordinates
const view = (rot, pts, ext) => {
  const p = d3.geoAzimuthalEqualArea().rotate(rot).fitExtent(ext, { type: "MultiPoint", coordinates: pts }).clipExtent([[-200, -200], [1280, 2120]]);
  const path = d3.geoPath(p).digits(1);
  return {
    land: path(LAND),
    borders: path(borders),
    states: path(lower),
    ak: path(AK),
    oh: path(OH),
    denali: p(DENALI).map((v) => +v.toFixed(1)),
    ohio: p(d3.geoCentroid(OH)).map((v) => +v.toFixed(1)),
    akc: p([-152, 64.5]).map((v) => +v.toFixed(1)),
  };
};
const NA = view([115, -55], [[-168, 70], [-160, 55], [-80, 37], [-74, 45], [-120, 49]], [[90, 420], [990, 1130]]);
const AKV = view([152, -63], [[-166, 70], [-141, 70], [-141, 59.5], [-163, 55]], [[70, 360], [1010, 1150]]);
const out = `// Generated Dec 12, 2026 by sources/2026-12-12-denali-map-data.mjs: us-atlas 3.0.1 (U.S. Census Bureau, public domain),
// world-atlas 2.0.2 (Natural Earth, public domain), d3-geo azimuthal equal-area. Screen coordinates (1080x1920).
export const NA = ${JSON.stringify(NA)};
export const AKV = ${JSON.stringify(AKV)};
`;
fs.writeFileSync(process.argv[2], out);
console.log((out.length / 1024).toFixed(0) + " KB", "NA denali", NA.denali, "ohio", NA.ohio, "AKV denali", AKV.denali);
