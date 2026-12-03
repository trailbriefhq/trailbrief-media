import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Cam, Route, TerrainShot } from "./TerrainShot";
import routeData from "../pilot/matterhorn-route.json";

// "Would you climb this?" #1: the Matterhorn's Hörnli Ridge (made Dec 3, 2026 on Bryce's request; text + music, no voice).
// Facts: SAC route portal, Matterhorn 1138 (4478 m Swiss summit; Hörnligrat NE ridge = normal route; AD+; ascent 4-5 h, 1200 m),
// Hörnlihütte site (3,260 m). See trailbrief-media/videos/2026-12/2026-12-04-would-you-climb-matterhorn.facts.md.
// Terrain: AWS Terrain Tiles (Copernicus EU-DEM / SRTM); colours, snow and lighting simulated. Route: OpenStreetMap (ODbL).
// The DEM's own summit is lower than 4,478 m: never show it.

export const MATTERHORN_FRAMES = 450; // 15 s

const T = { hook: 0, name: 62, route: 132, gain: 206, hours: 278, ask: 344, end: 404 };
const SHOT_END = T.end + 8;

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fade = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const v = (a: number, b: number, c: number) => [a, b, c] as [number, number, number];
const cam = (pos: [number, number, number], look: [number, number, number]): Cam => ({ pos, look });

const route = (drawFrom: number, drawTo: number): Route => ({
  pts: routeData.pts as [number, number, number][],
  split: 0, // the whole Hörnli Ridge line in gold
  drawFrom,
  drawTo,
  splitColor: "#f5b83d",
});

const shot = {
  name: "matterhorn",
  heightFile: "matterhorn-height-1024.f32",
  exag: 1.4,
  fov: 28,
  fog: ["#c3b7c9", 7, 22] as [string, number, number],
  sky: ["#22365f", "#8a8fb2", "#efc7a2"] as [string, string, string],
  // from the north (Zermatt side), drifting east and rising: the Hornli Ridge is the left skyline
  from: cam(v(1.2, -1.1, -6.6), v(0, -0.5, 0)),
  to: cam(v(3.0, -0.55, -5.2), v(0, -0.42, 0)),
  arc: 0.3,
};

const Text: React.FC<{ from: number; to: number; children: React.ReactNode; top?: number }> = ({ from, to, children, top = 250 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return <AbsoluteFill style={{ ...UP, opacity: fade(f, to), alignItems: "center", paddingTop: top }}>{children}</AbsoluteFill>;
};

const Top: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.55) 0%, rgba(20,8,26,0.15) 30%, rgba(20,8,26,0) 45%)" }} />
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.end - 4) return null;
  const scrim = interpolate(f, [T.end - 4, T.end + 8], [0, 0.95], clamp);
  const s = spring({ frame: f - (T.end + 8), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <Rise delay={T.end} dist={30}>
          <LogoMark size={230} />
        </Rise>
        <Rise delay={T.end + 3} dist={24} style={{ marginTop: 30, fontSize: 76, color: C.cream, lineHeight: 1.0, width: 900 }}>
          Follow for #2
        </Rise>
        {f >= T.end + 8 ? (
          <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.6, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 76, letterSpacing: "0.03em", textTransform: "none" }}>
            @trailbrief
          </div>
        ) : null}
        <Rise delay={T.end + 12} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent. Not affiliated with the Swiss Alpine Club or the Hörnli Hut.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MatterhornWYCT: React.FC<{ camFrom?: Cam; camTo?: Cam; ex?: number; fv?: number }> = ({ camFrom, camTo, ex, fv }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <TerrainShot
        {...shot}
        from={camFrom ?? shot.from}
        to={camTo ?? shot.to}
        exag={ex ?? shot.exag}
        fov={fv ?? shot.fov}
        frames={SHOT_END}
        fadeOut={10}
        route={route(T.route - 20, T.hours)}
        credit={f < T.end ? "Terrain: Copernicus EU-DEM / SRTM via AWS Terrain Tiles · Route: © OpenStreetMap contributors · colors and light simulated" : undefined}
      />
      <Top />
      <Text from={T.hook} to={T.name}>
        {/* no slam on the hook: frame 0 must already read (first impression and the cover) */}
        <div style={{ fontSize: 150, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>Would you</div>
        <div style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>climb this?</div>
      </Text>
      <Text from={T.name} to={T.route}>
        <Slam delay={T.name} style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Matterhorn
        </Slam>
        <Rise delay={T.name + 6} dist={22} style={{ marginTop: 16, fontSize: 64, color: C.cream, textShadow: SH, width: 940 }}>
          14,692 ft tall
        </Rise>
      </Text>
      <Text from={T.route} to={T.gain}>
        <Rise delay={T.route} dist={18} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH, width: 940 }}>
          The normal route
        </Rise>
        <Slam delay={T.route + 4} style={{ fontSize: 132, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Hörnli Ridge
        </Slam>
      </Text>
      <Text from={T.gain} to={T.hours}>
        <Slam delay={T.gain} style={{ fontSize: 124, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          About 3,900 ft up
        </Slam>
        <Rise delay={T.gain + 6} dist={22} style={{ marginTop: 16, fontSize: 56, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 940 }}>
          from the Hörnli Hut (10,696 ft)
        </Rise>
      </Text>
      <Text from={T.hours} to={T.ask}>
        <Slam delay={T.hours} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          4–5 hours
        </Slam>
        <Rise delay={T.hours + 6} dist={22} style={{ marginTop: 16, fontSize: 56, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 940 }}>
          just to get to the top
        </Rise>
      </Text>
      <Text from={T.ask} to={T.end}>
        <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.ask + 6} dist={22} style={{ marginTop: 18, fontSize: 60, color: C.gold, textShadow: SH, width: 940 }}>
          Yes or no · tell us below
        </Rise>
      </Text>
      <Vignette />
      <Grain />
      <EndCard />
    </AbsoluteFill>
  );
};
