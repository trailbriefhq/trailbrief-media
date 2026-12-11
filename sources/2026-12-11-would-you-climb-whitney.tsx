import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { Cam, TerrainShot } from "./TerrainShot";
import { fr } from "./story-kit";

// "Would you climb this?" #2: Mount Whitney in one day (Fri Dec 11, 2026, 9 AM ET). Series recipe: AUTOMATION.md section M.
// Facts (read Dec 11, 2026): Recreation.gov permit 445860 "The 22-mile round-trip hike", "Expect to hike 12 to 14 hours to the
// summit and back"; Inyo NF Mt. Whitney Trail page "climbs over 6,000 feet" (Rec.gov/Inyo say "over 6,200"; NPS figures give ~6,145, so we say 6,000+), "Permit is required to day hike anywhere within the Whitney
// Zone", "reserved online through the lottery", day use "Valid for one day only, midnight to midnight"; Inyo NF Mount Whitney page
// "Quota season when number of people per day is limited to 100 per day for day use" (May 1 - November 1); NPS Sequoia whitney.htm
// "the tallest mountain in the 'lower 48' states". See trailbrief-media/videos/2026-12/2026-12-11-would-you-climb-whitney.facts.md.
// Photos: Bryce's own (Aug 2023 Whitney trip) + NPS public domain from trailbrief-media/library. 3D: USGS 3DEP, colors simulated.
// No trail line: no official trail geometry could be fetched in this run (rule M5: accurate or left out).

const T = {
  tall: fr(2600), // "It's the tallest mountain in the lower 48."
  trail: fr(5100), // "The trail is about 22 miles, there and back."
  n22: fr(5900),
  climb: fr(8000), // "You climb over 6,000 feet."
  n6000: fr(8600),
  expect: fr(10100), // "Expect 12 to 14 hours."
  q: fr(12300), // "So, can you just show up and go?"
  no: fr(14400), // "No."
  permit: fr(15000), // "Even day hikers need a permit."
  may: fr(17270), // "From May 1st to November 1st,"
  n100: fr(19070), // "only 100 day hikers a day."
  lottery: fr(20970), // "And those spots start with a lottery."
  day: fr(23190), // "Each day permit is good for one day only."
  oneDay: fr(24790),
  ask: fr(26390), // "So, would you?"
  yes: fr(27890), // "Yes or no?"
  end: fr(28700),
};
export const WHITNEY_WYCT_FRAMES = T.end + 45; // 1.5 s end card (rule M4)

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

const Tint: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${C.amber} 120%)`, mixBlendMode: "color", opacity: 0.42 }} />
);

// A photo cover-fit to height 1920, panned by `x` (px at that scale) and slowly zoomed about `origin`.
const Photo: React.FC<{ src: string; w: number; h: number; x: number; from: number; to: number; zoom: [number, number]; origin: string; bw?: boolean }> = ({ src, w, h, x, from, to, zoom, origin, bw = true }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = 1920 / h;
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: from === 0 ? Math.min(1, op + (f < 12 ? 1 : 0)) : op }}>
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.plum }}>
        <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: 1920, transform: `scale(${z.toFixed(4)})`, transformOrigin: origin }}>
          <Img src={staticFile(`library/${src}`)} style={{ width: "100%", height: "100%", filter: bw ? "grayscale(1) contrast(1.12) brightness(0.9)" : "saturate(0.95) brightness(0.92)" }} />
        </div>
      </AbsoluteFill>
      {bw ? <Tint /> : null}
    </AbsoluteFill>
  );
};

// A small photo as a print over a blurred copy of itself (for photos under ~1400 px).
const Framed: React.FC<{ src: string; from: number; to: number; credit: string; width: number; top: number; zoom: [number, number]; bw?: boolean }> = ({ src, from, to, credit, width, top, zoom, bw = false }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  const z = interpolate(f, [from, to], zoom, clamp);
  const file = staticFile(`library/${src}`);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ backgroundColor: C.plum, overflow: "hidden" }}>
        <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.5)", transform: "scale(1.2)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: (1080 - width) / 2, top, width, padding: "12px 12px 0", backgroundColor: C.cream, boxShadow: "0 30px 80px rgba(8,2,12,0.6)", transform: "rotate(-1.5deg)" }}>
        <div style={{ overflow: "hidden" }}>
          <Img src={file} style={{ width: "100%", display: "block", transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 40%", filter: bw ? "grayscale(1) contrast(1.1)" : undefined }} />
        </div>
        <div style={{ padding: "8px 4px 10px", fontFamily: BODY, fontWeight: 500, fontSize: 19, lineHeight: 1.3, color: C.sub }}>{credit}</div>
      </div>
    </AbsoluteFill>
  );
};

// Credits drawn above the shades and vignette so they stay readable (bottom-left, small).
const Credit: React.FC<{ from: number; to: number; text: string }> = ({ from, to, text }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 10], [0, 1], clamp), interpolate(f, [to - 10, to], [1, 0], clamp));
  return (
    <div style={{ position: "absolute", left: 70, bottom: 120, maxWidth: 860, opacity: from === 0 ? 1 : op, fontFamily: BODY, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: "rgba(255,241,226,0.95)", textShadow: "0 2px 8px rgba(20,8,26,1), 0 0 2px rgba(20,8,26,1)" }}>
      {text}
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
          : "linear-gradient(0deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.4) 28%, rgba(20,8,26,0) 45%)",
    }}
  />
);

// Fades a 3D scene in over 12 frames (crossfade from the shot underneath).
const FadeIn: React.FC<{ n?: number; children: React.ReactNode }> = ({ n = 12, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(f, [0, n], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

// Tag pinned to Whitney's top in the 3D shot (frame is local to the shot).
const PeakTag: React.FC<{ x: number; y: number; visible: boolean; at: number; until: number; text: string; sub?: string }> = ({ x, y, visible, at, until, text, sub }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!visible || f < at || f >= until) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  const left = Math.max(260, Math.min(800, x));
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: s }}>
        <line x1={x} y1={y - 8} x2={left} y2={y - 120} stroke={C.gold} strokeWidth={4} />
        <circle cx={x} cy={y} r={9} fill={C.cream} stroke={C.gold} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left, top: y - 120, transform: `translate(-50%, -100%) scale(${s.toFixed(3)})`, transformOrigin: "50% 100%", ...UP, whiteSpace: "nowrap", backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 16, padding: "8px 24px" }}>
        <div style={{ fontSize: 54, color: C.gold }}>{text}</div>
        {sub ? <div style={{ fontSize: 34, color: C.cream, fontWeight: 600 }}>{sub}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

// "One day only": a dial that sweeps once from midnight back to midnight.
const DayDial: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  const p = interpolate(f, [from + 8, T.oneDay + 24], [0, 1], clamp);
  const R = 250, cx = 540, cy = 1060, L = 2 * Math.PI * R;
  const a = -Math.PI / 2 + p * 2 * Math.PI;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.5} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="rgba(255,241,226,0.04)" stroke="rgba(255,241,226,0.25)" strokeWidth={22} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.gold} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${(p * L).toFixed(1)} ${L.toFixed(1)}`} transform={`rotate(-90 ${cx} ${cy})`} />
        {Array.from({ length: 24 }, (_, i) => {
          const t = (i / 24) * 2 * Math.PI - Math.PI / 2;
          const r1 = R - 48, r2 = R - (i % 6 === 0 ? 86 : 64);
          return <line key={i} x1={cx + r1 * Math.cos(t)} y1={cy + r1 * Math.sin(t)} x2={cx + r2 * Math.cos(t)} y2={cy + r2 * Math.sin(t)} stroke="rgba(255,241,226,0.55)" strokeWidth={i % 6 === 0 ? 6 : 3} />;
        })}
        <line x1={cx} y1={cy} x2={cx + (R - 70) * Math.cos(a)} y2={cy + (R - 70) * Math.sin(a)} stroke={C.cream} strokeWidth={10} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={16} fill={C.gold} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: cy - R - 112, ...UP, fontSize: 48, color: C.cream, letterSpacing: "0.1em" }}>Midnight</div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.end - 4) return null;
  const scrim = interpolate(f, [T.end - 4, T.end + 6], [0, 0.96], clamp);
  const s = spring({ frame: f - (T.end + 4), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 200 }}>
        <Rise delay={T.end - 2} dist={24}>
          <LogoMark size={210} />
        </Rise>
        {f >= T.end + 4 ? (
          <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.5, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 84, letterSpacing: "0.02em", textTransform: "none" }}>
            trailbrief.app
          </div>
        ) : null}
        <Rise delay={T.end + 6} dist={10} style={{ marginTop: 22, fontSize: 52, color: C.cream, letterSpacing: "0.04em" }}>
          Free lottery reminders
        </Rise>
        <Rise delay={T.end + 8} dist={10} style={{ marginTop: 34, fontFamily: BODY, fontWeight: 500, fontSize: 27, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent planning service. You apply yourself. Not affiliated with Recreation.gov, USFS or NPS.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const P = {
  CREST: { src: "trailbrief/whitney-east-crest.jpg", w: 768, h: 1024, credit: "Photo: the Mt. Whitney crest from the east, 2023 · Trailbrief" },
  MUIR30: { src: "whitney-from-mt-muir-1930.jpg", w: 2107, h: 1307, credit: "Photo: Mt. Whitney from near Mt. Muir, 1930 · NPS (public domain)" },
  OWENS63: { src: "whitney-owens-valley-1963.jpg", w: 1358, h: 1350, credit: "Photo: Mount Whitney from Whitney Portal Road, 1963 · NPS / Richard McLaren (public domain)" },
};
const SOUTH_CREDIT = "Photo: “Mount Whitney, from the south.” · NPS / Bill Jones (public domain)";
const HUT_CREDIT = "Photo: Whitney's summit hut, 2023 · Trailbrief";
const TERRAIN_CREDIT = "Terrain: USGS 3DEP elevation data · colors simulated";

const base = {
  name: "whitney",
  heightFile: "whitney-height-1024.f32",
  exag: 1.3,
  fov: 36,
  fog: ["#e9c3a0", 14, 46] as [string, number, number],
  sky: ["#2c3f6b", "#8b8fb0", "#efc7a2"] as [string, string, string],
};
const v = (a: number, b: number, c: number) => [a, b, c] as [number, number, number];
const cam = (pos: [number, number, number], look: [number, number, number]): Cam => ({ pos, look });
// The tested Whitney camera moves (Dec 3 badwater-to-whitney): A push-in from the east, H low and rising toward the top, F pull back.
const shotA = { from: cam(v(13, 0.9, 3.2), v(-1.0, -0.9, 0)), to: cam(v(8, 0.35, 2.2), v(-1.0, -0.45, 0)), arc: 1.2 };
const shotH = { from: cam(v(11, -1.4, -1.2), v(-1.0, -1.5, 0)), to: cam(v(6.8, 0.5, 1.2), v(-0.6, -0.35, 0)), arc: 0.4 };
const shotF = { from: cam(v(8, 0.35, 2.2), v(-1.0, -0.45, 0)), to: cam(v(12.5, 1.5, 4.6), v(-1.0, -1.0, 0)), arc: 0.4 };

export const WhitneyWYCT: React.FC = () => {
  const { CREST, MUIR30, OWENS63 } = P;
  const A0 = T.tall - 6, A1 = T.trail + 8; // 3D: push in, tag the top
  const H0 = T.trail - 4, H1 = T.expect + 8; // 3D: the long climb
  const F0 = T.may - 4, F1 = T.day + 8; // 3D: pull back
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {/* 0: hook on the whole mountain (Bryce's photo, color) with the text over the sky */}
      <Photo {...CREST} bw={false} x={180} from={0} to={A0 + 14} zoom={[1.0, 1.08]} origin="50% 66%" />
      {/* 1: tallest in the lower 48 (3D push-in, tag on the top) */}
      <Sequence from={A0} durationInFrames={A1 - A0} layout="none">
        <FadeIn>
          <TerrainShot {...base} {...shotA} credit="" frames={A1 - A0}
            onSummit={(s) => <PeakTag x={s.x} y={s.y} visible={s.visible} at={14} until={A1 - A0} text="Mount Whitney" />} />
        </FadeIn>
      </Sequence>
      {/* 2: 22 miles, 6,000+ ft (3D, low and rising toward the top) */}
      <Sequence from={H0} durationInFrames={H1 - H0} layout="none">
        <FadeIn>
          <TerrainShot {...base} {...shotH} credit="" frames={H1 - H0} />
        </FadeIn>
      </Sequence>
      {/* 3: 12 to 14 hours: the high country near the top, 1930 */}
      <Photo {...MUIR30} x={560} from={T.expect} to={T.q + 8} zoom={[1.14, 1.2]} origin="40% 15%" />
      {/* 4: can you just show up and go? No. (the road to the trailhead, 1963) */}
      <Photo {...OWENS63} x={330} from={T.q} to={T.permit + 8} zoom={[1.05, 1.11]} origin="50% 10%" />
      {/* 5: permit + lottery: the whole mountain from the south */}
      <Framed src="whitney-from-south.jpg" from={T.permit} to={F0 + 14} credit={SOUTH_CREDIT} width={840} top={600} zoom={[1.0, 1.06]} bw />
      {/* 6: May 1 to Nov 1 (quota season), 100 day hikers a day; lottery first (3D pull back) */}
      <Sequence from={F0} durationInFrames={F1 - F0} layout="none">
        <FadeIn>
          <TerrainShot {...base} {...shotF} credit="" frames={F1 - F0} />
        </FadeIn>
      </Sequence>
      {/* 7: one day only, midnight to midnight */}
      <DayDial from={T.day} to={T.ask + 8} />
      {/* 8: the question, on the top (Bryce's photo of the summit hut) */}
      <Framed src="trailbrief/whitney-summit-hut.jpg" from={T.ask} to={T.end + 8} credit={HUT_CREDIT} width={900} top={300} zoom={[1.0, 1.05]} />
      <Shade where="top" />
      <Shade where="bottom" />

      <Text from={0} to={T.tall} top={250}>
        <div style={{ fontSize: 104, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
        <div style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>Mount Whitney</div>
        <div style={{ fontSize: 104, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>in one day?</div>
      </Text>
      <Text from={T.tall} to={T.trail} top={250}>
        <Slam delay={T.tall + 4} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Tallest
        </Slam>
        <Rise delay={T.tall + 10} dist={18} style={{ marginTop: 10, fontSize: 70, color: C.cream, textShadow: SH }}>
          in the lower 48
        </Rise>
      </Text>
      <Text from={T.n22 - 4} to={T.climb} top={250}>
        <Slam delay={T.n22 - 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          ~22 miles
        </Slam>
        <Rise delay={T.n22 + 4} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          round trip
        </Rise>
      </Text>
      <Text from={T.n6000 - 4} to={T.expect} top={250}>
        <Slam delay={T.n6000 - 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          6,000+ ft
        </Slam>
        <Rise delay={T.n6000 + 4} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          of climbing
        </Rise>
      </Text>
      <Text from={T.expect} to={T.q} top={250}>
        <Slam delay={T.expect + 6} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          12–14 hours
        </Slam>
        <Rise delay={T.expect + 12} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          to the top and back
        </Rise>
      </Text>
      <Text from={T.q} to={T.permit} top={250}>
        <Rise delay={T.q} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          Just show up
        </Rise>
        <Rise delay={T.q + 4} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          and go?
        </Rise>
      </Text>
      <Text from={T.no} to={T.permit} top={520}>
        <Slam delay={T.no} style={{ fontSize: 230, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          No.
        </Slam>
      </Text>
      <Text from={T.permit} to={T.may} top={250}>
        <Slam delay={T.permit} style={{ fontSize: 130, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Permit needed
        </Slam>
        <Rise delay={T.permit + 6} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          even for day hikers
        </Rise>
      </Text>
      <Text from={T.lottery} to={T.day} top={250}>
        <Slam delay={T.lottery + 4} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Lottery first
        </Slam>
        <Rise delay={T.lottery + 10} dist={18} style={{ marginTop: 10, fontSize: 52, color: C.cream, textShadow: SH, textTransform: "none", fontWeight: 600, width: 900, lineHeight: 1.15 }}>
          Leftover dates open later · Recreation.gov
        </Rise>
      </Text>
      <Text from={T.may + 2} to={T.lottery} top={250}>
        <Rise delay={T.may + 2} dist={18} style={{ fontSize: 60, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Daily limit
        </Rise>
        <Slam delay={T.n100 - 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          100 a day
        </Slam>
        <Rise delay={T.n100 + 4} dist={18} style={{ marginTop: 12, fontSize: 52, color: C.cream, textShadow: SH, width: 940, lineHeight: 1.05 }}>
          day hikers · quota season
        </Rise>
      </Text>
      <Text from={T.day} to={T.ask} top={260}>
        <Rise delay={T.day + 4} dist={18} style={{ fontSize: 60, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Each day permit is good for
        </Rise>
        <Slam delay={T.oneDay - 4} style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          One day only
        </Slam>
      </Text>
      <Text from={T.oneDay + 6} to={T.ask} bottom={300}>
        <Rise delay={T.oneDay + 6} dist={18} style={{ fontSize: 58, color: C.cream, textShadow: SH }}>
          midnight to midnight
        </Rise>
      </Text>
      <Text from={T.ask} to={T.end} bottom={330}>
        <Slam delay={T.ask} style={{ fontSize: 160, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.yes - 6} dist={22} style={{ marginTop: 14, fontSize: 70, color: C.gold, textShadow: SH }}>
          Yes or no · comment
        </Rise>
      </Text>
      <Vignette />
      <Grain />
      <Credit from={0} to={A0 + 8} text={CREST.credit} />
      <Credit from={A0 + 8} to={T.expect + 4} text={TERRAIN_CREDIT} />
      <Credit from={T.expect + 4} to={T.q + 4} text={MUIR30.credit} />
      <Credit from={T.q + 4} to={T.permit + 4} text={OWENS63.credit} />
      <Credit from={F0 + 8} to={T.day + 4} text={TERRAIN_CREDIT} />
      <EndCard />
    </AbsoluteFill>
  );
};
