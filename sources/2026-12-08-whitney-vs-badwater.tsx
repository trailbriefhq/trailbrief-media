import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { PhotoScene, partial, Pt } from "./story-kit";

// Dec 8, 2026 slot "whitney-vs-badwater": NO-VOICE TEST (AUTOMATION.md L, STYLE.md Dec 3): on-screen text + original
// lofi house music, no voice, no AI label.
// STORY LOOP: big question in the first second ("Can one spot see the top + bottom of the Lower 48?"), stakes (the
// bottom: Badwater; the top: Mount Whitney), small question answered (how far apart up and down: 14,700+ ft),
// a second small question ("Too far apart to see both?"), re-hook (Telescope Peak, 15 miles from Badwater, over
// 2 miles high), payoff at the very end (from its top: Badwater below, and on a clear day the Sierra Nevada where
// Whitney rises). Then the follow card (U.S. story, Bryce Dec 3: follow/subscribe ending, plug in captions only).
// Facts: NPS Badwater Basin, NPS Death Valley natural features, NPS Telescope Peak trail, NPS Sequoia Whitney page and
// quick fact sheet, USGS elevations table. See trailbrief-media/videos/2026-12/2026-12-08-whitney-vs-badwater.facts.md.
// Photos: NPS / Kurt Moses (2016) and NPS / Bill Jones, public domain (trailbrief-media/library).

const s = (sec: number) => Math.round(sec * 30);
export const T = {
  bottom: s(3.4),
  top: s(8.0),
  gap: s(12.4),
  ask: s(17.0),
  tele: s(19.6),
  hike: s(22.6),
  pay: s(25.4),
  yes: s(26.6),
  end: s(31.4),
};
export const WB_FRAMES = s(34.0);

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const inn = (f: number, from: number, n = 10) => interpolate(f, [from, from + n], [0, 1], clamp);

// ---------- headline ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; top?: number; color?: string }> = ({
  from, to, kicker, big, bigSize = 170, sub, subAt, top = 210, color,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 54, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH, width: 920 }}>
          {kicker}
        </Rise>
      ) : null}
      <Slam delay={from + (kicker ? 4 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 980 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={subAt ?? from + 8} dist={20} style={{ marginTop: 14, fontSize: 62, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 920 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- hook: the top (Whitney) over the bottom (Badwater), split screen ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.bottom + 15) return null;
  const fade = interpolate(f, [T.bottom, T.bottom + 15], [1, 0], clamp);
  const z = interpolate(f, [0, T.bottom + 15], [1.04, 1.12], clamp);
  const half = (src: string, top: boolean, grade: string, pos: string) => (
    <div style={{ position: "absolute", left: 0, top: top ? 0 : 960, width: 1080, height: 960, overflow: "hidden" }}>
      <Img src={staticFile(`library/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: grade, transform: `scale(${z.toFixed(4)})`, transformOrigin: top ? "50% 30%" : "50% 60%" }} />
    </div>
  );
  const lab = (text: string, y: number, at: number) => (
    <div style={{ position: "absolute", left: 70, top: y, opacity: inn(f, at, 8) }}>
      <span style={{ display: "inline-block", backgroundColor: C.gold, color: C.plum, fontFamily: COND, fontWeight: 700, fontSize: 52, textTransform: "uppercase", padding: "4px 22px 0", borderRadius: 10 }}>{text}</span>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: fade, backgroundColor: C.plum }}>
      {half("whitney-from-south.jpg", true, "grayscale(1) contrast(1.12) brightness(0.9)", "50% 40%")}
      {half("badwater-sunset-2016.jpg", false, "saturate(1.05) contrast(1.04)", "35% 50%")}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.55) 0%, rgba(20,8,26,0.15) 25%, rgba(20,8,26,0.72) 44%, rgba(20,8,26,0.72) 56%, rgba(20,8,26,0.15) 75%, rgba(20,8,26,0.6) 100%)" }} />
      <div style={{ position: "absolute", left: 0, top: 957, width: 1080, height: 6, backgroundColor: C.gold, opacity: 0.9 }} />
      {lab("Top: Mount Whitney", 250, 10)}
      {lab("Bottom: Badwater", 1250, 16)}
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center" }}>
        <Slam delay={1} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          Can one spot see
        </Slam>
        <Slam delay={6} style={{ fontSize: 124, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 1000 }}>
          the top + bottom
        </Slam>
        <Slam delay={11} style={{ fontSize: 108, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          of the Lower 48?
        </Slam>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 70, top: 1350, maxWidth: 900, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.8)", textShadow: SH }}>
        Photos: NPS / Bill Jones (Mount Whitney) · NPS / Kurt Moses, 2016 (Badwater) · public domain
      </div>
    </AbsoluteFill>
  );
};

// ---------- the profile: west (left) to east (right). Heights to scale; distances not. ----------
const SEA = 1190; // y of sea level
const K = 500 / 14500; // px per foot (Whitney's top ~500 px above sea level; no Whitney number is shown)
const Y = (ft: number) => SEA - ft * K;
const WX = 210; // Mount Whitney
const TX = 640; // Telescope Peak
const BX = 900; // Badwater
const WHIT = 14500; // drawn height only (NPS gives 14,494 and 14,505 ft): never printed
const TELE = 11049; // NPS
const BAD = -282; // NPS
// schematic ground line; only the three labeled points are real heights
const GROUND: [number, number][] = [
  [30, 5200], [120, 9800], [170, 12600], [WX, WHIT], [255, 12200], [320, 7000], [390, 3600], [470, 2600], [540, 5200],
  [600, 9300], [TX, TELE], [690, 7600], [760, 3200], [830, 600], [BX, BAD], [960, 700], [1050, 4200],
];
const PTS: Pt[] = GROUND.map(([x, ft]) => [x, Y(ft)]);
const smooth = (pts: Pt[]) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const mx = (p0[0] + p1[0]) / 2;
    d += ` C${mx.toFixed(1)} ${p0[1].toFixed(1)} ${mx.toFixed(1)} ${p1[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return d;
};
const GROUND_D = smooth(PTS);
const FILL_D = `${GROUND_D} L1050 1480 L30 1480 Z`;

const Dot: React.FC<{ x: number; y: number; at: number; color?: string; r?: number }> = ({ x, y, at, color = C.gold, r = 16 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const k = spring({ frame: f - at, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  return <circle cx={x} cy={y} r={r * k} fill={color} stroke={C.plum} strokeWidth={5} />;
};

const Label: React.FC<{ x: number; y: number; at: number; title: string; sub?: string; align?: "left" | "center" | "right"; size?: number }> = ({ x, y, at, title, sub, align = "center", size = 46 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = inn(f, at, 8);
  const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0%";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, ${((1 - k) * 12).toFixed(1)}px)`, opacity: k, textAlign: align, fontFamily: COND, fontWeight: 700, textTransform: "uppercase", whiteSpace: "nowrap" }}>
      <div style={{ fontSize: size, color: C.cream, textShadow: SH, letterSpacing: "0.03em" }}>{title}</div>
      {sub ? <div style={{ fontSize: size * 0.72, color: C.gold, textShadow: SH, letterSpacing: "0.04em" }}>{sub}</div> : null}
    </div>
  );
};

const Profile: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.gap - 15;
  if (f < from || f >= T.end + 8) return null;
  const o = Math.min(inn(f, from, 15), out(f, T.end + 8, 12));
  const draw = interpolate(f, [T.gap, T.gap + 36], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const dim = f >= T.ask && f < T.tele ? interpolate(f, [T.ask, T.ask + 8], [1, 0.32], clamp) : f >= T.tele ? interpolate(f, [T.tele, T.tele + 10], [0.32, 1], clamp) : 1;
  // the 14,700+ ft measuring arrow (Badwater level up to Whitney's top level), right edge
  const ax = 1000;
  const grow = interpolate(f, [T.gap + 30, T.gap + 66], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const gapOn = f >= T.gap + 24 && f < T.ask + 8;
  const gapO = f < T.ask ? 1 : out(f, T.ask + 8, 8);
  // Telescope Peak highlight
  const teleOn = f >= T.tele;
  const glow = teleOn ? inn(f, T.tele, 14) : 0;
  // 15-mile bracket (Telescope -> Badwater), not to scale
  const brk = interpolate(f, [T.tele + 34, T.tele + 54], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const brkOn = f >= T.tele + 34 && f < T.pay;
  const brkO = f < T.pay - 8 ? 1 : out(f, T.pay, 8);
  // sight lines from Telescope Peak's top
  const tTop: Pt = [TX, Y(TELE) - 4];
  const eastLine: Pt[] = [tTop, [BX, Y(BAD) - 6]];
  const westLine: Pt[] = [tTop, [WX + 8, Y(WHIT) + 2]];
  const e = interpolate(f, [T.pay + 4, T.pay + 28], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const w = interpolate(f, [T.pay + 30, T.pay + 58], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${C.sub} 62%, #5a3140 100%)` }} />
      <Topo opacity={0.45} />
      <AbsoluteFill style={{ opacity: dim }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7a4a5c" />
              <stop offset="100%" stopColor="#3a1f33" />
            </linearGradient>
            <clipPath id="reveal">
              <rect x={0} y={0} width={30 + 1020 * draw} height={1920} />
            </clipPath>
          </defs>
          {/* sea level */}
          <line x1={30} y1={SEA} x2={1050} y2={SEA} stroke="rgba(120,190,230,0.8)" strokeWidth={4} strokeDasharray="14 12" opacity={inn(f, T.gap, 12)} />
          <g clipPath="url(#reveal)">
            <path d={FILL_D} fill="url(#rock)" opacity={0.9} />
            <path d={GROUND_D} fill="none" stroke={C.cream} strokeWidth={6} strokeLinejoin="round" />
          </g>
          {/* Telescope Peak glow */}
          {teleOn ? <path d={partial(PTS.slice(8, 13), 1)} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" opacity={glow} /> : null}
          {/* measuring arrow */}
          {gapOn ? (
            <g opacity={gapO}>
              <line x1={WX} y1={Y(WHIT)} x2={ax} y2={Y(WHIT)} stroke="rgba(247,197,72,0.55)" strokeWidth={3} strokeDasharray="6 10" />
              <line x1={BX} y1={Y(BAD)} x2={ax} y2={Y(BAD)} stroke="rgba(247,197,72,0.55)" strokeWidth={3} strokeDasharray="6 10" />
              <line x1={ax} y1={Y(BAD)} x2={ax} y2={Y(BAD) - (Y(BAD) - Y(WHIT)) * grow} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
              {grow > 0.98 ? <polygon points={`${ax - 20},${Y(WHIT) + 22} ${ax + 20},${Y(WHIT) + 22} ${ax},${Y(WHIT) - 6}`} fill={C.gold} /> : null}
            </g>
          ) : null}
          {/* 15 miles bracket */}
          {brkOn ? (
            <g opacity={brkO}>
              <line x1={TX} y1={SEA + 162} x2={TX + (BX - TX) * brk} y2={SEA + 162} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
              <line x1={TX} y1={SEA + 148} x2={TX} y2={SEA + 176} stroke={C.gold} strokeWidth={6} />
              {brk > 0.98 ? <line x1={BX} y1={SEA + 148} x2={BX} y2={SEA + 176} stroke={C.gold} strokeWidth={6} /> : null}
            </g>
          ) : null}
          {/* sight lines */}
          {f >= T.pay ? (
            <>
              <path d={partial(eastLine, e)} fill="none" stroke={C.gold} strokeWidth={7} strokeDasharray="18 12" strokeLinecap="round" />
              <path d={partial(westLine, w)} fill="none" stroke={C.cream} strokeWidth={7} strokeDasharray="18 12" strokeLinecap="round" />
            </>
          ) : null}
          <Dot x={WX} y={Y(WHIT)} at={T.gap + 18} />
          <Dot x={BX} y={Y(BAD)} at={T.gap + 26} />
          <Dot x={TX} y={Y(TELE)} at={T.tele + 6} color={C.amber} r={18} />
        </svg>
        <Label x={WX} y={SEA + 42} at={T.gap + 18} title="Mount Whitney" sub="the top" />
        <Label x={BX + 10} y={SEA + 42} at={T.gap + 26} title="Badwater" sub="the bottom" />
        <Label x={TX - 20} y={Y(TELE) - 112} at={T.tele + 10} title="Telescope Peak" sub="11,049 ft" />
        {brkOn ? (
          <div style={{ position: "absolute", left: (TX + BX) / 2, top: SEA + 176, transform: "translateX(-50%)", opacity: brk * brkO, fontFamily: COND, fontWeight: 700, fontSize: 52, color: C.gold, textShadow: SH, whiteSpace: "nowrap" }}>
            15 MILES
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 40, top: SEA - 46, fontFamily: COND, fontWeight: 600, fontSize: 30, color: "rgba(160,210,240,0.95)", letterSpacing: "0.08em", opacity: inn(f, T.gap + 6, 10) }}>
          SEA LEVEL
        </div>
        <div style={{ position: "absolute", left: 40, top: 1172 - 560, fontFamily: COND, fontWeight: 700, fontSize: 34, color: "rgba(255,241,226,0.7)", letterSpacing: "0.1em", opacity: inn(f, T.gap + 10, 10) * (f < T.pay ? 1 : out(f, T.pay + 8, 8)) }}>
          ← WEST
        </div>
        <div style={{ position: "absolute", right: 40, top: 1172 - 560, fontFamily: COND, fontWeight: 700, fontSize: 34, color: "rgba(255,241,226,0.7)", letterSpacing: "0.1em", opacity: inn(f, T.gap + 10, 10) * (f < T.pay ? 1 : out(f, T.pay + 8, 8)) }}>
          EAST →
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", right: 40, top: 664, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.7)", opacity: o * (f < T.pay ? 1 : out(f, T.pay + 8, 8)) }}>
        Heights to scale, distances not · Elevations: NPS
      </div>
    </AbsoluteFill>
  );
};

// "Too far apart to see both?"
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.ask || f >= T.tele) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.tele, 5), alignItems: "center", justifyContent: "center", paddingBottom: 420 }}>
      <Slam delay={T.ask} style={{ fontSize: 128, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 960 }}>
        Too far apart
      </Slam>
      <Slam delay={T.ask + 6} style={{ fontSize: 128, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 960 }}>
        to see both?
      </Slam>
    </AbsoluteFill>
  );
};

// "Trail: 12+ miles round trip" (NPS pages give 12.2, 13 and 14 miles: the independent check, Dec 8)
const Hike: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.hike || f >= T.pay) return null;
  const k = spring({ frame: f - T.hike, fps, config: { damping: 13, stiffness: 220, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 492, opacity: out(f, T.pay) }}>
      <div style={{ transform: `scale(${interpolate(k, [0, 1], [1.4, 1]).toFixed(3)})`, opacity: Math.min(1, k * 2), backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "10px 40px 2px", fontFamily: COND, fontWeight: 700, fontSize: 60, textTransform: "uppercase" }}>
        Trail: 12+ miles round trip
      </div>
    </AbsoluteFill>
  );
};

// Payoff: from Telescope Peak's top, on a clear day: Badwater to the east, the Sierra Nevada (where Whitney rises) to the west
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.pay || f >= T.end) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.end), alignItems: "center", paddingTop: 196 }}>
      <Rise delay={T.pay} dist={16} style={{ fontSize: 52, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH, width: 960 }}>
        From its top, on a clear day:
      </Rise>
      <Slam delay={T.pay + 4} style={{ fontSize: 170, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
        Yes. Both.
      </Slam>
      <Rise delay={T.pay + 20} dist={18} style={{ marginTop: 14, fontSize: 52, lineHeight: 1.05, color: C.gold, textShadow: SH, width: 940 }}>
        East: Badwater, 11,000+ ft below
      </Rise>
      <Rise delay={T.pay + 50} dist={18} style={{ marginTop: 8, fontSize: 46, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 940 }}>
        West: the Sierra Nevada, where Whitney rises
      </Rise>
    </AbsoluteFill>
  );
};

// End card: follow (Instagram, TikTok, Facebook) or subscribe (YouTube); Bryce Dec 3: no permit talk at the end
const FollowCard: React.FC<{ cta: "follow" | "subscribe" }> = ({ cta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.end - 4) return null;
  const scrim = interpolate(f, [T.end - 4, T.end + 8], [0, 0.96], clamp);
  const k = spring({ frame: f - (T.end + 10), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <Rise delay={T.end} dist={30}>
          <LogoMark size={240} />
        </Rise>
        <Rise delay={T.end + 4} dist={24} style={{ marginTop: 34, fontSize: 84, color: C.cream, lineHeight: 1.0, width: 900 }}>
          {cta === "subscribe" ? "Subscribe to Trailbrief" : "Follow for more"}
          <br />
          {cta === "subscribe" ? "for more mountain stories" : "mountain stories"}
        </Rise>
        {f >= T.end + 10 ? (
          <div style={{ marginTop: 30, transform: `scale(${interpolate(k, [0, 1], [1.6, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "18px 50px", fontSize: 84, letterSpacing: "0.03em", textTransform: "none" }}>
            {cta === "subscribe" ? "Subscribe" : "@trailbrief"}
          </div>
        ) : null}
        <Rise delay={T.end + 14} dist={10} style={{ marginTop: 34, fontSize: 52, color: C.muted, textTransform: "none", letterSpacing: "0.02em" }}>
          trailbrief.app
        </Rise>
        <Rise delay={T.end + 18} dist={10} style={{ marginTop: 30, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent. Not affiliated with the National Park Service.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const WhitneyBadwaterStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Profile />
    <Hook />
    {/* the bottom */}
    <PhotoScene src="badwater-sunset-2016.jpg" from={T.bottom} to={T.top + 8} framed color zoom={[1.0, 1.08]} focus="35% 50%" tag="Lowest in North America"
      credit="“Badwater Basin at Sunset” · NPS / Kurt Moses, 2016 · public domain" />
    <Head from={T.bottom + 4} to={T.top} kicker="The bottom:" big="Badwater" bigSize={170} sub="282 ft below sea level" subAt={T.bottom + 24} />
    {/* the top */}
    <PhotoScene src="whitney-from-south.jpg" from={T.top - 6} to={T.gap + 8} framed zoom={[1.0, 1.07]} origin="50% 40%"
      credit="“Mount Whitney, from the south.” · NPS / Bill Jones · date not given · public domain" />
    <Head from={T.top} to={T.gap} kicker="The top:" big="Mount Whitney" bigSize={124} sub="Highest in the Lower 48" subAt={T.top + 20} />
    {/* the gap */}
    <Head from={T.gap + 6} to={T.ask} kicker="Bottom to top:" big="14,700+ ft" bigSize={190} sub="almost 3 miles up!" subAt={T.gap + 60} />
    <Ask />
    {/* Telescope Peak */}
    <Head from={T.tele} to={T.pay} kicker="15 miles from Badwater:" big="Telescope Peak" bigSize={140} sub="over 2 miles high" subAt={T.tele + 22} />
    <Hike />
    {/* payoff */}
    <Payoff />
    <FollowCard cta={cta} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
