import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

// "Would you climb this?" #1: the Matterhorn's Hörnli Ridge. v2 (Dec 3, 2026, after Bryce: "the mountain does not look like
// matterhorn, no voice, and bad hook"): real photos + AI voice (Puck) + hook "Would you climb the Matterhorn?".
// Facts: SAC route portal, Matterhorn 1138 (4478 m; Hörnligrat = normal route; ascent 4-5 h, 1200 m), Hörnli Hut 3,260 m.
// See trailbrief-media/videos/2026-12/2026-12-04-would-you-climb-matterhorn.facts.md.
// Photos (Wikimedia Commons): "Sunrise Matterhorn.jpg" Devil Dancer, CC BY 3.0 (from Zermatt, 2009);
// "Matterhorn august 2009.JPG" Simplon2010, public domain (from Furi); "Matterhorn und hoernlihuette august 2010.JPG"
// Simplon2010, public domain (below the Hörnligrat at the hut). The gold line on the hut photo is drawn by hand along the
// ridge skyline above the hut: approximate, and labeled so.

export const MATTERHORN_FRAMES = 760;

const T = {
  tall: fr(2000),
  photoB: fr(5450),
  ridge: fr(7250),
  photoC: fr(8900),
  hut: fr(9600),
  draw0: fr(12400),
  draw1: fr(15400),
  gain: fr(13400),
  hours: fr(16200),
  down: fr(18650),
  ask: fr(21450),
  end: fr(24500),
};

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

// A photo laid out at a fixed size (cover-fit to height 1920), panned by `x` and slowly zoomed about `origin`.
const Photo: React.FC<{ src: string; w: number; h: number; x: number; from: number; to: number; zoom: [number, number]; origin: string; credit: string; children?: React.ReactNode }> = ({ src, w, h, x, from, to, zoom, origin, credit, children }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = 1920 / h;
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: from === 0 ? Math.min(1, op + (f < 12 ? 1 : 0)) : op }}>
      <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: 1920, transform: `scale(${z})`, transformOrigin: origin }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%" }} />
        {children}
      </div>
      <div style={{ position: "absolute", left: 70, bottom: 110, maxWidth: 900, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.85)", textShadow: "0 2px 10px rgba(20,8,26,0.8)" }}>{credit}</div>
    </AbsoluteFill>
  );
};

// Hörnli Ridge on the hut photo (3840x2880), traced by hand along the skyline from the hut to the summit. Approximate.
const RIDGE: [number, number][] = [
  [2549, 1205], [2528, 1184], [2475, 1088], [2411, 1029], [2347, 976], [2293, 896], [2267, 789], [2245, 757], [2176, 731], [2128, 693], [2080, 619], [2027, 560], [1954, 510],
];
const HUT_SC = 1920 / 2880;
const RidgeLine: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [T.draw0, T.draw1], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 2) });
  const pts = RIDGE.map(([x, y]) => `${(x * HUT_SC).toFixed(1)},${(y * HUT_SC).toFixed(1)}`).join(" ");
  const len = RIDGE.slice(1).reduce((s, [x, y], i) => s + Math.hypot(x - RIDGE[i][0], y - RIDGE[i][1]) * HUT_SC, 0);
  if (f < T.draw0) return null;
  const tip = (() => {
    let want = p * len;
    for (let i = 1; i < RIDGE.length; i++) {
      const a = RIDGE[i - 1], b = RIDGE[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) * HUT_SC;
      if (want <= d) return [(a[0] + (b[0] - a[0]) * (want / d)) * HUT_SC, (a[1] + (b[1] - a[1]) * (want / d)) * HUT_SC];
      want -= d;
    }
    return [RIDGE[RIDGE.length - 1][0] * HUT_SC, RIDGE[RIDGE.length - 1][1] * HUT_SC];
  })();
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${3840 * HUT_SC} 1920`} style={{ position: "absolute", inset: 0 }}>
      <polyline points={pts} fill="none" stroke={C.gold} strokeOpacity={0.35} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <polyline points={pts} fill="none" stroke={C.gold} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <circle cx={tip[0]} cy={tip[1]} r={14} fill={C.cream} stroke={C.gold} strokeWidth={6} />
    </svg>
  );
};

const Pin: React.FC<{ at: number; x: number; y: number; text: string; sub: string }> = ({ at, x, y, text, sub }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -100%) scale(${s.toFixed(3)})`, transformOrigin: "50% 100%", textAlign: "center", ...UP, whiteSpace: "nowrap" }}>
      <div style={{ backgroundColor: "rgba(20,8,26,0.82)", borderRadius: 18, padding: "10px 22px" }}>
        <div style={{ fontSize: 48, color: C.gold }}>{text}</div>
        <div style={{ fontSize: 36, color: C.cream }}>{sub}</div>
      </div>
      <div style={{ width: 4, height: 60, margin: "0 auto", backgroundColor: C.gold }} />
    </div>
  );
};

const Text: React.FC<{ from: number; to: number; top?: number; bottom?: number; children: React.ReactNode }> = ({ from, to, top, bottom, children }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: fadeOutAt(f, to), alignItems: "center", justifyContent: bottom !== undefined ? "flex-end" : "flex-start", paddingTop: top ?? 0, paddingBottom: bottom ?? 0 }}>
      {children}
    </AbsoluteFill>
  );
};

const Shade: React.FC<{ where: "top" | "bottom" }> = ({ where }) => (
  <AbsoluteFill
    style={{
      background:
        where === "top"
          ? "linear-gradient(180deg, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0.15) 28%, rgba(20,8,26,0) 40%)"
          : "linear-gradient(0deg, rgba(20,8,26,0.75) 0%, rgba(20,8,26,0.35) 26%, rgba(20,8,26,0) 42%)",
    }}
  />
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

const SUNRISE = { src: "mh/mh-sunrise-zermatt-2009.jpg", w: 2448, h: 3264, x: 180, credit: "Photo: Matterhorn from Zermatt, 2009 · Devil Dancer, Wikimedia Commons (CC BY 3.0), cropped" };
const FURI = { src: "mh/mh-furi-2009.jpg", w: 3840, h: 2880, x: 740, credit: "Photo: Matterhorn from Furi, 2009 · Simplon2010, Wikimedia Commons (public domain)" };
const HUT = { src: "mh/mh-hornli-hut-2009.jpg", w: 3840, h: 2880, x: 1000, credit: "Photo: Hörnli Hut below the Hörnli Ridge, 2009 · Simplon2010, Wikimedia Commons (public domain) · gold line approximate" };

export const MatterhornWYCT: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    {/* hook + height: sunrise from Zermatt */}
    <Photo {...SUNRISE} from={0} to={T.photoB + 12} zoom={[1.0, 1.08]} origin="58% 45%" />
    <Shade where="top" />
    <Text from={0} to={T.tall} top={250}>
      <div style={{ fontSize: 140, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
      <div style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>the Matterhorn?</div>
    </Text>
    <Text from={T.tall} to={T.photoB + 6} top={250}>
      <Slam delay={T.tall} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
        14,692 ft
      </Slam>
      <Rise delay={T.tall + 4} dist={20} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
        tall
      </Rise>
    </Text>
    {/* the normal route: classic view from Furi */}
    <Photo {...FURI} from={T.photoB} to={T.photoC + 12} zoom={[1.0, 1.1]} origin="50% 25%" />
    {/* hut + ridge line */}
    <Photo {...HUT} from={T.photoC} to={T.down + 12} zoom={[1.0, 1.12]} origin="72% 45%">
      <RidgeLine />
      <Pin at={T.hut} x={2560 * HUT_SC} y={1225 * HUT_SC} text="Hörnli Hut" sub="10,696 ft" />
    </Photo>
    {/* back to the full mountain for the turn and the question */}
    <Photo {...FURI} from={T.down} to={T.end + 8} zoom={[1.1, 1.18]} origin="50% 25%" />
    <Shade where="bottom" />
    <Text from={T.photoB} to={T.photoC} bottom={300}>
      <Rise delay={T.photoB + 4} dist={18} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
        The normal way up
      </Rise>
      <Slam delay={T.ridge} style={{ fontSize: 140, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
        Hörnli Ridge
      </Slam>
    </Text>
    <Text from={T.gain} to={T.hours} bottom={300}>
      <Slam delay={T.gain} style={{ fontSize: 130, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
        3,900 ft
      </Slam>
      <Rise delay={T.gain + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
        of climbing
      </Rise>
    </Text>
    <Text from={T.hours} to={T.down} bottom={300}>
      <Slam delay={T.hours} style={{ fontSize: 130, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
        4–5 hours
      </Slam>
      <Rise delay={T.hours + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
        just to reach the top
      </Rise>
    </Text>
    <Text from={T.down} to={T.ask} bottom={300}>
      <Slam delay={T.down + 4} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
        Then climb
      </Slam>
      <Slam delay={T.down + 10} style={{ fontSize: 120, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
        back down
      </Slam>
    </Text>
    <Text from={T.ask} to={T.end} bottom={300}>
      <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
        Would you?
      </Slam>
      <Rise delay={T.ask + 6} dist={22} style={{ marginTop: 14, fontSize: 64, color: C.gold, textShadow: SH }}>
        Yes or no · comment
      </Rise>
    </Text>
    <Vignette />
    <Grain />
    <EndCard />
  </AbsoluteFill>
);
