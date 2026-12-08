import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BODY, C, COND, Grain, LogoMark, clamp } from "../brand";
import ROUTE from "./everest-route.json";

// "The entire Everest climb in 60 seconds": a chase-camera flight up the South Col route.
// Terrain: AWS Terrain Tiles (terrarium z13) baked in terrain/bake_everest.py; colours, snow and light simulated.
// Route line is approximate (traced on the elevation grid). The altitude counter is the grid's height along the
// line, pinned to sourced anchors (Base Camp over 5,300 m, South Col ≈7,900 m, summit 8,848.86 m) and shown with "≈".
// The grid's own summit height (lower than the official figure) is never shown.

export const EVEREST_FRAMES = 1800; // 60 s at 30 fps
const EXAG = 1.3;
const FOV = 34;

type Meta = { n: number; ext_x_km: number; ext_y_km: number };
type Data = { meta: Meta; heights: Float32Array; texture: THREE.Texture };

let cache: Promise<Data> | null = null;
const loadData = (): Promise<Data> => {
  if (!cache) {
    cache = (async () => {
      const meta: Meta = await (await fetch(staticFile("terrain/everest-meta.json"))).json();
      const heights = new Float32Array(await (await fetch(staticFile("terrain/everest-height-1024.f32"))).arrayBuffer());
      const texture = await new THREE.TextureLoader().loadAsync(staticFile("terrain/everest-color.jpg"));
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 16;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      return { meta, heights, texture };
    })();
  }
  return cache;
};

const buildGeometry = (d: Data) => {
  const { n, ext_x_km, ext_y_km } = d.meta;
  const pos = new Float32Array(n * n * 3);
  const uv = new Float32Array(n * n * 2);
  for (let r = 0, k = 0, u = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      pos[k++] = (c / (n - 1) - 0.5) * ext_x_km;
      pos[k++] = (d.heights[r * n + c] / 1000) * EXAG;
      pos[k++] = (r / (n - 1) - 0.5) * ext_y_km;
      uv[u++] = c / (n - 1);
      uv[u++] = 1 - r / (n - 1);
    }
  }
  const idx = new Uint32Array((n - 1) * (n - 1) * 6);
  for (let r = 0, i = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const a = r * n + c;
      idx.set([a, a + n, a + 1, a + 1, a + n, a + n + 1], i);
      i += 6;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
};

// terrain height (km, exaggerated) at world x,z, bilinear
const groundAt = (d: Data, x: number, z: number) => {
  const { n, ext_x_km, ext_y_km } = d.meta;
  const c = Math.min(n - 1.001, Math.max(0, (x / ext_x_km + 0.5) * (n - 1)));
  const r = Math.min(n - 1.001, Math.max(0, (z / ext_y_km + 0.5) * (n - 1)));
  const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0;
  const h = (rr: number, cc: number) => d.heights[rr * n + cc];
  const v = h(r0, c0) * (1 - fc) * (1 - fr) + h(r0, c0 + 1) * fc * (1 - fr) + h(r0 + 1, c0) * (1 - fc) * fr + h(r0 + 1, c0 + 1) * fc * fr;
  return (v / 1000) * EXAG;
};

// ---------- route ----------
const N = ROUTE.rc.length;
const L = ROUTE.labels as Record<string, number>;
const EXT = 25.917479283642237;
const P: THREE.Vector3[] = ROUTE.rc.map(([r, c], i) => new THREE.Vector3((c - 0.5) * EXT, (ROUTE.h_m[i] / 1000) * EXAG + 0.014, (r - 0.5) * EXT));
// heading: wide look-ahead, then gaussian-smoothed, so the chase camera turns gently
const HEAD: THREE.Vector2[] = (() => {
  const raw = P.map((_, i) => {
    const a = P[Math.max(0, i - 18)], b = P[Math.min(N - 1, i + 18)];
    return new THREE.Vector2(b.x - a.x, b.z - a.z).normalize();
  });
  return raw.map((_, i) => {
    let sx = 0, sz = 0, w = 0;
    for (let k = -40; k <= 40; k++) {
      const j = Math.min(N - 1, Math.max(0, i + k));
      const g = Math.exp(-(k * k) / (2 * 16 * 16));
      sx += raw[j].x * g;
      sz += raw[j].y * g;
      w += g;
    }
    return new THREE.Vector2(sx / w, sz / w).normalize();
  });
})();
const at = <T,>(arr: T[], u: number, lerp: (a: T, b: T, t: number) => T) => {
  const i = Math.min(N - 2, Math.max(0, Math.floor(u)));
  return lerp(arr[i], arr[i + 1], Math.min(1, Math.max(0, u - i)));
};
const pointAt = (u: number) => at(P, u, (a, b, t) => a.clone().lerp(b, t));
const headAt = (u: number) => at(HEAD, u, (a, b, t) => a.clone().lerp(b, t).normalize());
const altAt = (u: number) => at(ROUTE.alt_m, u, (a, b, t) => a + (b - a) * t);

// ---------- timeline (frames) ----------
// timed to the narration (out/ev2/vo.wav): icefall 10.0 s, Cwm 15.5 s, Lhotse Face 21.5 s, South Col 26.8 s,
// ridge 36.0 s, summit 45.2 s, end card 57.0 s
const T = { swoop: 150, ice: 300, cwm: 465, lhotse: 645, col: 805, hold: 1020, ridge: 1080, top: 1356, end: 1710 };
const routeLin = (f: number) =>
  interpolate(
    f,
    [0, T.swoop, T.ice, T.cwm, T.lhotse, T.col, T.hold, T.ridge, T.top],
    [0, 0, L["Khumbu Icefall"], L["Western Cwm"], L["Lhotse Face"], L["South Col"], L["South Col"] + 3, L["Southeast Ridge"], N - 1],
    clamp,
  );
// a steady pace, averaged over ±0.5 s so the marker glides through each section mark instead of stopping
const routeU = (f: number) => {
  let sum = 0;
  for (let k = -15; k <= 15; k++) sum += routeLin(f + k);
  return sum / 31;
};

const SECTIONS: { key: string; name: string; from: number; sub?: string }[] = [
  { key: "Everest Base Camp", name: "Everest Base Camp", from: 0, sub: "On the Khumbu Glacier" },
  { key: "Khumbu Icefall", name: "Khumbu Icefall", from: L["Khumbu Icefall"], sub: "Crevasses and towering columns of ice" },
  { key: "Western Cwm", name: "Western Cwm", from: L["Western Cwm"], sub: "So named by George Mallory, 1921" },
  { key: "Lhotse Face", name: "Lhotse Face", from: L["Lhotse Face"], sub: "Fixed ropes · Camp 3" },
  { key: "South Col", name: "South Col", from: L["South Col"], sub: "Camp 4 · usually the last camp" },
  { key: "Southeast Ridge", name: "Southeast Ridge", from: L["Southeast Ridge"], sub: "Past the South Summit and the Hillary Step" },
  { key: "Summit", name: "Summit", from: N - 1.2 },
];
// the on-screen section labels follow the narration (out/ev3/vo.wav), which runs a little behind the camera
const SECTION_FRAMES = [0, 320, 539, 704, 884, 1123, 1370];
const sectionAtFrame = (f: number) => {
  let s = 0;
  SECTION_FRAMES.forEach((x, i) => {
    if (f >= x) s = i;
  });
  return s;
};
const CAMPS = ["Camp 1", "Camp 2", "Camp 3", "Camp 4"].map((name) => ({ name, i: L[name === "Camp 4" ? "South Col" : name] }));
export const campTop = (i: number, camDist: number) => {
  const sc = Math.max(0.6, camDist / 4);
  return P[i].clone().add(new THREE.Vector3(0, 0.22 * sc, 0));
};

// ---------- camera ----------
type Pose = { p: THREE.Vector3; l: THREE.Vector3 };
const SUMMIT = P[N - 1];
const MID = P[Math.round(N * 0.45)];
const overview = (f: number): Pose => {
  const t = f / T.swoop;
  return {
    p: new THREE.Vector3(MID.x - 14 + t * 0.8, MID.y + 11, MID.z + 15),
    l: new THREE.Vector3(MID.x + 1.2, MID.y - 0.6, MID.z - 1.5),
  };
};
const chase = (u: number, d: Data | null): Pose => {
  const c = pointAt(u);
  const h = headAt(u);
  const side = new THREE.Vector2(-h.y, h.x);
  // pull back further in the wide valley, closer on the face and ridge
  // wide, high chase (the terrain grid is ~25 m per cell, so it only looks sharp from a few km away)
  const k = interpolate(u, [0, L["Western Cwm"], L["Lhotse Face"], L["South Col"], N - 1], [1.0, 1.05, 0.92, 0.82, 0.78], clamp);
  const back = 10.5 * k, up = 6.4 * k, off = 3.6 * k;
  const p = new THREE.Vector3(c.x - h.x * back + side.x * off, c.y + up, c.z - h.y * back + side.y * off);
  if (d) p.y = Math.max(p.y, groundAt(d, p.x, p.z) + 2.0);
  const l = new THREE.Vector3(c.x + h.x * 0.6 - side.x * 1.3 * k, c.y - 1.0 * k, c.z + h.y * 0.6 - side.y * 1.3 * k);
  return { p, l };
};
const orbit = (f: number): Pose => {
  const t = interpolate(f, [T.top, T.end], [0, 1], clamp);
  const a0 = Math.atan2(-HEAD[N - 1].y, -HEAD[N - 1].x) + 0.35;
  const a = a0 + t * 1.45;
  const r = 8.0 + t * 2.5;
  return {
    p: new THREE.Vector3(SUMMIT.x + Math.cos(a) * r, SUMMIT.y + 2.6 + t * 1.2, SUMMIT.z + Math.sin(a) * r),
    l: new THREE.Vector3(SUMMIT.x, SUMMIT.y - 1.0 - t * 0.6, SUMMIT.z),
  };
};
const mixPose = (a: Pose, b: Pose, t: number): Pose => ({ p: a.p.clone().lerp(b.p, t), l: a.l.clone().lerp(b.l, t) });
const poseAt = (f: number, d: Data | null): Pose => {
  const u = routeU(f);
  let pose = chase(u, d);
  if (f < T.swoop + 25) pose = mixPose(overview(Math.min(f, T.swoop)), pose, interpolate(f, [12, T.swoop + 25], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  if (f > T.top - 70) pose = mixPose(pose, orbit(f), interpolate(f, [T.top - 70, T.top + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  return pose;
};

const Rig: React.FC<{ pose: Pose }> = ({ pose }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.position.copy(pose.p);
    camera.lookAt(pose.l);
    camera.fov = FOV;
    camera.near = 0.03;
    camera.far = 120;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }, [camera, pose]);
  return null;
};

const Tube: React.FC<{ pts: THREE.Vector3[]; color: string; r: number; opacity?: number }> = ({ pts, color, r, opacity = 1 }) => {
  const geo = useMemo(() => (pts.length < 2 ? null : new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 3), r, 10, false)), [pts, r]);
  useEffect(() => () => geo?.dispose(), [geo]);
  if (!geo) return null;
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial color={color} transparent={opacity < 1} opacity={opacity} fog={false} depthWrite={opacity >= 1} />
    </mesh>
  );
};

const Scene: React.FC<{ d: Data; geometry: THREE.BufferGeometry; f: number; pose: Pose }> = ({ d, geometry, f, pose }) => {
  const u = routeU(f);
  const k = Math.floor(u);
  const head = pointAt(u);
  const done = useMemo(() => [...P.slice(0, k + 1), head], [k, head]);
  const dist = pose.p.distanceTo(head);
  const s = Math.max(0.6, dist / 4); // keep the line and marker a steady on-screen size
  const pulse = 1 + 0.35 * Math.abs(Math.sin(f / 9));
  return (
    <>
      <fog attach="fog" args={["#e3c3ad", 22, 70]} />
      <Rig pose={pose} />
      <mesh geometry={geometry}>
        <meshBasicMaterial map={d.texture} />
      </mesh>
      {/* whole route, faint: where the climb is going */}
      <Tube pts={P} color="#fff1e2" r={0.009 * s} opacity={0.5} />
      {/* travelled route: gold with a soft glow */}
      <Tube pts={done} color="#F7C548" r={0.04 * s} opacity={0.3} />
      <Tube pts={done} color="#F7C548" r={0.016 * s} />
      {/* camp pins: a short post and a ring, drawn on top so they read from far away */}
      {CAMPS.map((cp) => {
        const base = P[cp.i];
        const sc = Math.max(0.6, pose.p.distanceTo(base) / 4);
        const hgt = 0.22 * sc;
        const reached = u >= cp.i;
        return (
          <group key={cp.name} position={base}>
            <mesh position={[0, hgt / 2, 0]}>
              <cylinderGeometry args={[0.006 * sc, 0.006 * sc, hgt, 8]} />
              <meshBasicMaterial color="#FFF1E2" fog={false} depthTest={false} transparent opacity={0.9} />
            </mesh>
            <mesh position={[0, hgt, 0]}>
              <sphereGeometry args={[0.028 * sc, 20, 20]} />
              <meshBasicMaterial color={reached ? "#F7C548" : "#FFF1E2"} fog={false} depthTest={false} transparent />
            </mesh>
          </group>
        );
      })}
      {/* climber marker */}
      <mesh position={head}>
        <sphereGeometry args={[0.045 * s, 24, 24]} />
        <meshBasicMaterial color="#FFF1E2" fog={false} depthTest={false} transparent />
      </mesh>
      <mesh position={head}>
        <sphereGeometry args={[0.11 * s * pulse, 24, 24]} />
        <meshBasicMaterial color="#F7C548" transparent opacity={0.38 / pulse} fog={false} depthWrite={false} depthTest={false} />
      </mesh>
    </>
  );
};

// ---------- overlays ----------
const fmt = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const shadow = "0 3px 18px rgba(20,8,26,0.65)";

const Title: React.FC<{ f: number }> = ({ f }) => {
  const a = interpolate(f, [0, 8], [0.92, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const out = interpolate(f, [T.end - 12, T.end], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 200, opacity: out, transform: `scale(${a})`, transformOrigin: "left top" }}>
      <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 112, lineHeight: 0.92, letterSpacing: "0.01em", color: C.cream, textShadow: shadow }}>
        BASE CAMP TO
        <br />
        EVEREST&apos;S SUMMIT
        <br />
        IN <span style={{ color: C.gold }}>60 SECONDS</span>
      </div>
    </div>
  );
};

const Counter: React.FC<{ f: number }> = ({ f }) => {
  const u = routeU(f);
  const done = f >= T.top - 4;
  const m = done ? 8848.86 : Math.round(altAt(u) / 10) * 10;
  const ft = done ? 29032 : Math.round((altAt(u) * 3.28084) / 10) * 10;
  const pop = done ? interpolate(f, [T.top - 4, T.top + 10], [1.18, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
  const out = interpolate(f, [T.end - 12, T.end], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 70, top: 540, opacity: out }}>
      <div style={{ display: "inline-block", padding: "18px 30px 20px", borderRadius: 26, background: "rgba(42,22,51,0.68)", border: "2px solid rgba(247,197,72,0.55)", boxShadow: "0 10px 40px rgba(20,8,26,0.35)" }}>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, letterSpacing: "0.18em", color: C.gold }}>{done ? "SUMMIT ELEVATION" : "ALTITUDE"}</div>
        <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 118, lineHeight: 1, color: C.cream, transform: `scale(${pop})`, transformOrigin: "left center", fontVariantNumeric: "tabular-nums" }}>
          {done ? "" : <span style={{ color: C.muted, fontSize: 80 }}>≈ </span>}
          {done ? "8,848.86" : fmt(m)}
          <span style={{ fontSize: 66, marginLeft: 8 }}>M</span>
        </div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.muted, fontVariantNumeric: "tabular-nums" }}>
          {done ? "" : "≈ "}
          {fmt(ft)} ft
        </div>
      </div>
    </div>
  );
};

const SectionChip: React.FC<{ f: number }> = ({ f }) => {
  const si = sectionAtFrame(f);
  const s = SECTIONS[si];
  const f0 = SECTION_FRAMES[si];
  const inn = interpolate(f, [f0, f0 + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const subIn = interpolate(f, [f0 + 10, f0 + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const out = interpolate(f, [T.end - 12, T.end], [1, 0], clamp);
  const isTop = s.key === "Summit";
  if (isTop) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 1090, opacity: out }}>
      <div style={{ opacity: inn, transform: `translateY(${(1 - inn) * 24}px)` }}>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, letterSpacing: "0.18em", color: C.gold, textShadow: shadow }}>
          {String(si + 1).padStart(2, "0")} / 07
        </div>
        <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 92, lineHeight: 1, color: C.cream, textShadow: shadow, textTransform: "uppercase" }}>{s.name}</div>
      </div>
      {s.sub ? (
        <div style={{ marginTop: 10, opacity: subIn, transform: `translateY(${(1 - subIn) * 14}px)`, fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.sun, textShadow: shadow }}>{s.sub}</div>
      ) : null}
    </div>
  );
};

const Progress: React.FC<{ f: number }> = ({ f }) => {
  const u = routeU(f);
  const w = 940;
  const out = interpolate(f, [T.top - 10, T.top + 8], [1, 0], clamp);
  const x = (i: number) => (ROUTE.dist_km[Math.round(i)] / ROUTE.dist_km[N - 1]) * w;
  const now = (at(ROUTE.dist_km, u, (a, b, t) => a + (b - a) * t) / ROUTE.dist_km[N - 1]) * w;
  return (
    <svg width={1080} height={60} style={{ position: "absolute", left: 0, top: 1290, opacity: out }}>
      <line x1={70} y1={30} x2={70 + w} y2={30} stroke="rgba(255,241,226,0.35)" strokeWidth={6} strokeLinecap="round" />
      <line x1={70} y1={30} x2={70 + now} y2={30} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      {SECTIONS.map((s, i) => (
        <circle key={i} cx={70 + x(Math.min(N - 1, Math.max(0, s.from)))} cy={30} r={8} fill={u >= s.from ? C.gold : "#5a4560"} stroke={C.cream} strokeWidth={2.5} />
      ))}
      <circle cx={70 + now} cy={30} r={13} fill={C.cream} />
    </svg>
  );
};

const SummitBeat: React.FC<{ f: number }> = ({ f }) => {
  const a = interpolate(f, [T.top - 4, T.top + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const b = interpolate(f, [T.top + 70, T.top + 90], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const out = interpolate(f, [T.end - 12, T.end], [1, 0], clamp);
  if (f < T.top - 4) return null;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 1060, opacity: out }}>
      <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 150, lineHeight: 0.95, color: C.gold, textShadow: shadow, transform: `scale(${0.8 + 0.2 * a})`, transformOrigin: "left bottom", opacity: a }}>SUMMIT</div>
      <div style={{ marginTop: 14, opacity: b, transform: `translateY(${(1 - b) * 14}px)`, fontFamily: BODY, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: C.cream, textShadow: shadow }}>
        Earth&apos;s highest mountain above sea level
        <br />
        <span style={{ color: C.sun }}>First recorded ascent: May 29, 1953</span>
        <br />
        <span style={{ color: C.muted, fontSize: 30 }}>Edmund Hillary &amp; Tenzing Norgay</span>
      </div>
    </div>
  );
};

const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const a = interpolate(f, [T.end, T.end + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < T.end) return null;
  return (
    <AbsoluteFill style={{ opacity: a, background: "radial-gradient(ellipse at 50% 42%, #3d2149 0%, #2A1633 60%, #1a0d21 100%)", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.9 + 0.1 * a})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, marginTop: -120 }}>
        <LogoMark size={250} />
        <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 76, color: C.cream, textAlign: "center", lineHeight: 1 }}>Follow for more mountain stories</div>
        <div style={{ padding: "16px 40px", borderRadius: 999, background: C.gold, fontFamily: BODY, fontWeight: 800, fontSize: 46, color: C.plum }}>trailbrief.app</div>
      </div>
    </AbsoluteFill>
  );
};

export type Layer = "full" | "3d" | "hud";
export const EverestClimb60: React.FC<{ layer?: Layer }> = ({ layer = "full" }) => {
  const f = useCurrentFrame();
  const show3d = layer !== "hud";
  const showHud = layer !== "3d";
  const { width, height } = useVideoConfig();
  const [d, setD] = useState<Data | null>(null);
  const [handle] = useState(() => delayRender("everest terrain"));
  useEffect(() => {
    loadData().then((x) => {
      setD(x);
      continueRender(handle);
    });
  }, [handle]);
  const geometry = useMemo(() => (d ? buildGeometry(d) : null), [d]);
  const pose = useMemo(() => poseAt(f, d), [f, d]);
  return (
    <AbsoluteFill style={{ background: show3d ? "linear-gradient(180deg, #1c2244 0%, #4f5a8a 26%, #b99aa6 46%, #efc49d 60%, #efc49d 100%)" : "transparent" }}>
      {show3d && d && geometry ? (
        <ThreeCanvas width={width} height={height} camera={{ fov: FOV, near: 0.03, far: 120, position: [0, 5, 12] }} gl={{ antialias: true }}>
          <Scene d={d} geometry={geometry} f={f} pose={pose} />
        </ThreeCanvas>
      ) : null}
      {show3d ? (
        <>
          {/* low sun from the west: warm glow + depth */}
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 12% 30%, rgba(255,210,150,0.32) 0%, rgba(255,210,150,0) 55%)", mixBlendMode: "screen" }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.55) 0%, rgba(20,8,26,0) 34%, rgba(20,8,26,0) 46%, rgba(20,8,26,0.72) 100%)" }} />
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 48%, rgba(0,0,0,0) 60%, rgba(10,4,14,0.45) 100%)" }} />
          <Grain />
        </>
      ) : null}
      {showHud ? <Hud f={f} pose={pose} /> : null}
    </AbsoluteFill>
  );
};

const Hud: React.FC<{ f: number; pose: Pose }> = ({ f, pose }) => {
  return (
    <AbsoluteFill>
      <CampLabels f={f} pose={pose} />
      <PhotoCard f={f} />
      <Title f={f} />
      <Counter f={f} />
      <SectionChip f={f} />
      <SummitBeat f={f} />
      <Progress f={f} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 1372, fontFamily: BODY, fontWeight: 500, fontSize: 21, lineHeight: 1.3, color: "rgba(255,241,226,0.78)", textShadow: "0 2px 10px rgba(20,8,26,0.8)", opacity: interpolate(f, [T.end - 12, T.end], [1, 0], clamp) }}>
        Route and altitudes approximate · 3D terrain: AWS Terrain Tiles (Mapzen); SRTM & GMTED2010 data courtesy of the U.S. Geological Survey; ETOPO1: NOAA · colors simulated
      </div>
      <EndCard f={f} />
    </AbsoluteFill>
  );
};

// real photos of each stretch: public domain, CC0 or CC BY only (credits in public/library/everest/CREDITS.json)
const PHOTOS: { file: string; from: number; label: string; credit: string; focus: [number, number]; zoom: [number, number] }[] = [
  { file: "basecamp", from: 160, label: "Everest Base Camp, Nepal", credit: "Billjones94 · CC0", focus: [40, 60], zoom: [1.05, 1.15] },
  { file: "icefall", from: 330, label: "The Khumbu Icefall above Base Camp", credit: "McKay Savage · CC BY 2.0", focus: [60, 40], zoom: [1.0, 1.12] },
  { file: "cwm", from: 549, label: "The Western Cwm", credit: "Moving Mountains Trust · CC BY 2.0", focus: [45, 55], zoom: [1.0, 1.1] },
  { file: "lhotse", from: 714, label: "Everest, Lhotse & the Western Cwm from the ISS", credit: "NASA · public domain", focus: [55, 55], zoom: [1.05, 1.18] },
  { file: "southcol", from: 894, label: "Everest from Nepal", credit: "Vyacheslav Argenberg · CC BY 4.0", focus: [70, 55], zoom: [1.15, 1.3] },
  { file: "ridge", from: 1133, label: "Everest's summit from Nepal", credit: "Vyacheslav Argenberg · CC BY 4.0", focus: [62, 30], zoom: [1.1, 1.3] },
];
const PHOTO_LEN = 95;
const PhotoCard: React.FC<{ f: number }> = ({ f }) => {
  const ph = PHOTOS.find((x) => f >= x.from && f < x.from + PHOTO_LEN);
  if (!ph) return null;
  const t = f - ph.from;
  const inn = interpolate(t, [0, 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const out = interpolate(t, [PHOTO_LEN - 12, PHOTO_LEN], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  const z = interpolate(t, [0, PHOTO_LEN], ph.zoom, clamp);
  const W = 400, H = 225;
  return (
    <div style={{ position: "absolute", left: 70, top: 800, width: W, opacity: Math.min(inn, out), transform: `translateX(${(inn - 1) * 60}px) rotate(${(1 - inn) * -4 - 1}deg)`, transformOrigin: "0% 0%" }}>
      <div style={{ width: W, height: H, borderRadius: 16, overflow: "hidden", border: `4px solid ${C.cream}`, boxShadow: "0 14px 40px rgba(10,4,14,0.55)", background: C.plum, position: "relative" }}>
        <Img src={staticFile(`library/everest/${ph.file}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${ph.focus[0]}% ${ph.focus[1]}%`, transform: `scale(${z})`, transformOrigin: `${ph.focus[0]}% ${ph.focus[1]}%` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 12px 8px", background: "linear-gradient(180deg, rgba(20,8,26,0) 0%, rgba(20,8,26,0.8) 100%)", fontFamily: BODY, fontWeight: 700, fontSize: 19, lineHeight: 1.15, color: C.cream }}>{ph.label}</div>
        <div style={{ position: "absolute", left: 10, top: 10, padding: "4px 10px", borderRadius: 999, background: C.gold, fontFamily: BODY, fontWeight: 800, fontSize: 17, letterSpacing: "0.12em", color: C.plum }}>REAL PHOTO</div>
      </div>
      <div style={{ marginTop: 6, fontFamily: BODY, fontWeight: 500, fontSize: 16, color: "rgba(255,241,226,0.85)", textShadow: shadow, whiteSpace: "nowrap" }}>Photo: {ph.credit} · Wikimedia Commons</div>
    </div>
  );
};

// camp name tags, placed on screen where each 3D pin is
const CampLabels: React.FC<{ f: number; pose: Pose }> = ({ f, pose }) => {
  const { width, height } = useVideoConfig();
  const u = routeU(f);
  const cam = new THREE.PerspectiveCamera(FOV, width / height, 0.03, 120);
  cam.position.copy(pose.p);
  cam.lookAt(pose.l);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  const out = interpolate(f, [T.end - 12, T.end], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      {CAMPS.map((cp) => {
        const top = campTop(cp.i, pose.p.distanceTo(P[cp.i]));
        const v = top.clone().project(cam);
        if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return null;
        const x = (v.x * 0.5 + 0.5) * width;
        const y = (-v.y * 0.5 + 0.5) * height;
        if ((y < 760 && x < 620) || y > 1060 || y < 190) return null;
        const reached = u >= cp.i;
        const near = Math.abs(u - cp.i) < 12;
        const sc = near ? 1.15 : 0.85;
        const isCol = cp.name === "Camp 4";
        return (
          <div key={cp.name} style={{ position: "absolute", left: x, top: y - 14, transform: `translate(-50%, -100%) scale(${sc})`, transformOrigin: "50% 100%" }}>
            <div style={{ padding: "6px 14px", borderRadius: 999, whiteSpace: "nowrap", background: reached ? C.gold : "rgba(42,22,51,0.82)", border: `2px solid ${reached ? C.gold : "rgba(255,241,226,0.7)"}`, fontFamily: COND, fontWeight: 800, fontSize: 30, letterSpacing: "0.04em", color: reached ? C.plum : C.cream, boxShadow: "0 4px 14px rgba(20,8,26,0.45)" }}>
              {cp.name.toUpperCase()}
              {isCol ? <span style={{ fontWeight: 600, opacity: 0.85 }}> · SOUTH COL</span> : null}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
