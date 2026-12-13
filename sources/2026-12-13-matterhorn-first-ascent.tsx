import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { Captions, PhotoScene, Pt, fr, partial, pointAt } from "./story-kit";
import { MH_WORDS } from "./matterhorn-first-words";

// "Seven men made the first climb of the Matterhorn. Then a rope snapped." (calendar slot Sun Dec 13, 2026: matterhorn-first-ascent)
// STORY LOOP: hook "Seven men made the first climb of the Matterhorn. Then a rope snapped." (no death-count hook: playbook rule,
// Bryce Nov 28); the big question "why did the rope snap?" stays open to the last line. Stakes: Whymper had failed at least
// seven times -> an Italian team on the other side -> small question "Who got there first?" answered (Whymper's team; the Italians
// turned back) -> head fake "So they all went home happy? No." -> the slip, the pull, "Whymper and a guide held on. But the rope
// snapped." -> four fell nearly 4,000 ft -> re-hook "And the rope that snapped?" -> payoff: their spare rope, the weakest one they
// had; Whymper wrote it should not have been used that way. Ending: "Follow for more mountain stories" (YouTube: subscribe).
// Facts: Edward Whymper, Scrambles amongst the Alps (1871), chapters XV, XXI, XXII; The Ascent of the Matterhorn (1880), App. F.
// See trailbrief-media/videos/2026-12/2026-12-13-matterhorn-first-ascent.facts.md.
// Photos: "Matterhorn august 2009.JPG" Simplon2010 (public domain, from Furi); "Sunrise Matterhorn.jpg" Devil Dancer (CC BY 3.0,
// from Zermatt); Whymper's engraving "The Matterhorn from near the summit of the Theodule Pass" (1871 book, public domain).
// Diagrams are code-drawn and labeled "not to scale". No AI images, no faces.

// Times are raw ms of the take-3 edit before the new hook; the new hook (3ee68a10) is 410 ms longer, so R adds 410.
const R = (ms: number) => fr(ms + 410); // raw ms -> frames in the final voice edit (matterhorn-first-words.ts)
const T = {
  snapHook: fr(3700), // "a rope snapped" in the new hook
  edward: R(4500),
  thisTime: R(7320),
  italian: R(8020),
  who: R(10220),
  wteam: R(11320),
  yelled: R(12520),
  rocks: R(13420),
  turned: R(15320),
  happy: R(17220),
  no: R(18920),
  down: R(19620),
  slipped: R(20720),
  nineteen: R(21820),
  knocked: R(24820),
  twoMore: R(26420),
  held: R(28020),
  but: R(29920),
  snap: R(30320),
  four: R(31430),
  feet: R(32530),
  andRope: R(34330),
  spare: R(36030),
  weakest: R(37330),
  wrote: R(38530),
  follow: R(41660) + 3,
};
export const MH_FIRST_FRAMES = T.follow + 66; // "Follow for more mountain stories" (1.3 s after the speed-up) + hold
export const MH_FIRST_FRAMES_YT = T.follow + 96; // "Subscribe to Trailbrief for more mountain stories" (2.3 s) + hold

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const fadeIO = (f: number, from: number, to: number, n = 15) => Math.min(interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const CREDIT: React.CSSProperties = { position: "absolute", left: 70, top: 1236, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.66)" };

// ---------- headline block ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; top?: number; color?: string; scrim?: boolean }> = ({
  from, to, kicker, big, bigSize = 130, sub, subAt, top = 230, color, scrim = false,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {scrim ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.35) 30%, rgba(20,8,26,0) 45%)" }} /> : null}
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH, width: 900 }}>
          {kicker}
        </Rise>
      ) : null}
      <Slam delay={from + (kicker ? 3 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 900 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={subAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 54, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 880 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- 0: hook over the whole mountain ----------
const Person: React.FC<{ x: number; y: number; dim: number; s?: number }> = ({ x, y, dim, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - 0.6 * dim}>
    <circle cx={0} cy={-46} r={15} fill={dim > 0.5 ? C.muted : C.gold} />
    <path d="M-20 0 L-20 -16 Q-20 -30 0 -30 Q20 -30 20 -16 L20 0 Z" fill={dim > 0.5 ? C.muted : C.gold} />
  </g>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= T.edward) return null;
  // 7 men joined by one line; it breaks between the 4th and 5th icon (the rope broke between the 4th man and the guide who held)
  const snap = f >= T.snapHook;
  const sp = spring({ frame: f - T.snapHook, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const gap = snap ? 26 * sp : 0;
  const xs = [0, 1, 2, 3, 4, 5, 6].map((i) => 70 + i * 127 + (i <= 3 ? -gap : gap));
  const flash = snap ? interpolate(f, [T.snapHook, T.snapHook + 10], [1, 0], clamp) : 0;
  const ropeY = 112;
  const mid = (xs[3] + xs[4]) / 2;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.edward), alignItems: "center", paddingTop: 700 }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0) 28%, rgba(20,8,26,0.6) 40%, rgba(20,8,26,0.6) 68%, rgba(20,8,26,0) 80%)" }} />
      <Slam delay={0} from={1.3} style={{ fontSize: 150, lineHeight: 0.88, color: C.gold, textShadow: SH, width: 960 }}>
        7 men
      </Slam>
      <Slam delay={4} from={1.3} style={{ fontSize: 76, lineHeight: 1, color: C.cream, textShadow: SH, width: 960 }}>
        first to the top
      </Slam>
      <svg width={900} height={150} style={{ position: "relative", marginTop: 10, overflow: "visible" }}>
        {snap ? (
          <>
            <path d={`M${xs[0]} ${ropeY} L${xs[3] + 18} ${ropeY}`} stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
            <path d={`M${xs[4] - 18} ${ropeY} L${xs[6]} ${ropeY}`} stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
            <circle cx={mid} cy={ropeY} r={16 + 50 * (1 - flash)} fill="none" stroke={C.sun} strokeWidth={8} opacity={flash} />
          </>
        ) : (
          <path d={`M${xs[0]} ${ropeY} L${xs[6]} ${ropeY}`} stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
        )}
        {xs.map((x, i) => (
          <Person key={i} x={x} y={142} dim={0} s={1.75} />
        ))}
      </svg>
      {snap ? (
        <Slam delay={T.snapHook - 4} from={1.4} style={{ marginTop: 12, fontSize: 110, lineHeight: 0.9, color: C.amber, textShadow: SH, width: 960 }}>
          Then a rope snapped
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- diagram: two sides of the mountain ----------
const PEAK: Pt[] = [[60, 1270], [230, 1060], [330, 960], [420, 810], [490, 680], [540, 590], [566, 548], [600, 560], [640, 640], [700, 770], [790, 920], [880, 1070], [1020, 1270]];
const SWISS: Pt[] = [[930, 1180], [860, 1060], [780, 925], [700, 785], [640, 660], [596, 580], [570, 556]];
const ITALY: Pt[] = [[150, 1180], [250, 1060], [340, 955], [425, 815], [490, 700], [536, 610], [560, 562]];
const Dot: React.FC<{ p: Pt; color: string; at: number }> = ({ p, color, at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
  return <div style={{ position: "absolute", left: p[0] - 22, top: p[1] - 22, width: 44, height: 44, borderRadius: 22, backgroundColor: color, border: `7px solid ${C.plum}`, boxShadow: `0 0 0 5px ${color}55, 0 6px 16px rgba(8,2,12,0.6)`, transform: `scale(${s.toFixed(3)})` }} />;
};
const Chip: React.FC<{ x: number; y: number; at: number; text: string; sub?: string; color?: string; align?: "l" | "r" | "c"; size?: number; until?: number }> = ({ x, y, at, text, sub, color = C.cream, align = "l", size = 44, until = Infinity }) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  const o = Math.min(interpolate(f, [at, at + 8], [0, 1], clamp), until === Infinity ? 1 : out(f, until));
  const pos: React.CSSProperties = align === "l" ? { left: x } : align === "r" ? { right: 1080 - x } : { left: x - 400, width: 800, textAlign: "center" };
  return (
    <div style={{ position: "absolute", top: y, ...pos, opacity: o, textAlign: align === "r" ? "right" : align === "c" ? "center" : "left" }}>
      <div style={{ display: "inline-block", backgroundColor: "rgba(20,8,26,0.8)", borderRadius: 12, padding: "6px 16px 2px", fontFamily: COND, fontWeight: 700, textTransform: "uppercase", fontSize: size, lineHeight: 1.02, color, textShadow: SH }}>
        {text}
        {sub ? <div style={{ fontSize: size * 0.7, color: C.cream, fontWeight: 600 }}>{sub}</div> : null}
      </div>
    </div>
  );
};
const Rocks: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  // stones tumble down the cliffs under the summit (not at the Italians, who were on another ridge far below)
  const rocks = [0, 7, 13, 20, 26].map((d, i) => {
    const t = interpolate(f, [at + d, at + d + 30], [0, 1], clamp);
    if (t <= 0 || t >= 1) return null;
    const x = 590 + i * 22 + t * (40 + i * 18);
    const y = 610 + t * t * 520;
    return <path key={i} d="M-14 -6 L-4 -15 L12 -10 L15 5 L2 14 L-12 9 Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 540 + i * 50).toFixed(0)}) scale(${(1.1 - i * 0.08).toFixed(2)})`} fill={C.muted} stroke={C.plum} strokeWidth={3} opacity={interpolate(t, [0.8, 1], [1, 0], clamp)} />;
  });
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{rocks}</svg>;
};
const Sides: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const z = interpolate(f, [from, to], [1.0, 1.05], clamp);
  const up = interpolate(f, [T.thisTime + 6, T.wteam + 4], [0.17, 1], clamp);
  const itUp = interpolate(f, [T.italian, T.who + 20], [0.17, 0.62], clamp);
  const itDown = interpolate(f, [T.turned + 4, T.turned + 30], [0, 0.42], clamp);
  const gold = pointAt(SWISS, up);
  const red = pointAt(ITALY, itUp - itDown);
  const flag = interpolate(f, [T.wteam + 4, T.wteam + 14], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fadeIO(f, from, to) }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.35} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 45%" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="mhface" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8a6a86" />
              <stop offset="1" stopColor="#4a2c4a" />
            </linearGradient>
          </defs>
          <path d={`M${PEAK.map((p) => p.join(" ")).join(" L")} Z`} fill="url(#mhface)" stroke="rgba(255,241,226,0.55)" strokeWidth={3} strokeLinejoin="round" />
          <path d="M566 548 L590 700 L575 860 L610 1040 L600 1270" fill="none" stroke="rgba(255,241,226,0.18)" strokeWidth={3} />
          <path d={partial(SWISS, up)} fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 16" />
          <path d={partial(ITALY, itUp)} fill="none" stroke={C.amber} strokeWidth={8} strokeLinecap="round" strokeDasharray="2 16" opacity={0.85} />
          {flag > 0 ? (
            <g transform={`translate(568 548) scale(${flag.toFixed(3)})`}>
              <path d="M0 0 L0 -86" stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
              <path d="M0 -86 L54 -72 L0 -56 Z" fill={C.gold} />
            </g>
          ) : null}
        </svg>
        <Rocks at={T.rocks} />
        <Dot p={gold} color={C.gold} at={T.thisTime + 4} />
        <Dot p={red} color={C.amber} at={T.italian} />
        <Chip x={1010} y={1290 - 190} at={T.thisTime + 4} text="Whymper's team" sub="Swiss side · from Zermatt" color={C.gold} align="r" size={42} />
        <Chip x={70} y={1290 - 190} at={T.italian + 4} text="Italian team" sub="Italian side" color={C.amber} align="l" size={42} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.85) 0%, rgba(20,8,26,0) 22%, rgba(20,8,26,0) 74%, rgba(20,8,26,0.7) 100%)" }} />
      <div style={CREDIT}>Diagram, not to scale</div>
    </AbsoluteFill>
  );
};

// Head fake: question, then the answer stamped on
const Fake: React.FC<{ from: number; ansAt: number; to: number; q: string; a: string }> = ({ from, ansAt, to, q, a }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to, 5), alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
      <AbsoluteFill style={{ backgroundColor: "rgba(20,8,26,0.5)" }} />
      <Slam delay={from} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 920, opacity: f >= ansAt ? 0.4 : 1 }}>
        {q}
      </Slam>
      {f >= ansAt ? (
        <Slam delay={ansAt} from={2.4} style={{ marginTop: 10, fontSize: 230, lineHeight: 0.9, color: C.amber, textShadow: SH }}>
          {a}
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- the rope, going down (order from Whymper's account: guide first, the man who slipped second ...) ----------
const SLOPE_A: Pt = [930, 560];
const SLOPE_B: Pt = [150, 1150];
const lerpPt = (t: number): Pt => [SLOPE_A[0] + (SLOPE_B[0] - SLOPE_A[0]) * t, SLOPE_A[1] + (SLOPE_B[1] - SLOPE_A[1]) * t];
// index 0 = last man on the rope (top), 6 = the guide in front (lowest)
const ROPE_T = [0.06, 0.2, 0.34, 0.5, 0.64, 0.78, 0.92];
const Climber: React.FC<{ p: Pt; color: string; rot?: number; ring?: number }> = ({ p, color, rot = 0, ring = 0 }) => (
  <g transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${rot.toFixed(1)})`}>
    {ring > 0 ? <circle cx={0} cy={-26} r={46} fill="none" stroke={C.gold} strokeWidth={6} opacity={ring} /> : null}
    <circle cx={0} cy={-50} r={14} fill={color} />
    <path d="M-17 -4 L-17 -18 Q-17 -32 0 -32 Q17 -32 17 -18 L17 -4 Z" fill={color} />
  </g>
);
const RopeScene: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const z = interpolate(f, [from, to], [1.0, 1.04], clamp);
  const shake = (at: number) => (f >= at && f < at + 10 ? Math.sin((f - at) * 2.4) * (10 - (f - at)) * 0.9 : 0);
  const fall = interpolate(f, [T.four - 2, T.four + 34], [0, 1], { ...clamp, easing: (t) => t * t });
  const pull = interpolate(f, [T.twoMore, T.twoMore + 10], [0, 1], clamp);
  const knock = interpolate(f, [T.knocked, T.knocked + 8], [0, 1], clamp);
  const ringO = interpolate(f, [T.held, T.held + 8], [0, 1], clamp) * out(f, T.four + 30, 10);
  const snapped = f >= T.snap;
  const flash = snapped ? interpolate(f, [T.snap, T.snap + 10], [1, 0], clamp) : 0;
  const pts: Pt[] = ROPE_T.map((t, i) => {
    let p = lerpPt(t);
    if (i === 5) p = [p[0] + shake(T.slipped), p[1] + interpolate(f, [T.slipped, T.slipped + 6], [0, 14], clamp)];
    if (i === 6) p = [p[0] - 10 * knock, p[1] + 18 * knock];
    if (i === 3 || i === 4) p = [p[0] - 12 * pull, p[1] + 16 * pull];
    if (i >= 3) p = [p[0] - fall * 260, p[1] + fall * 1100];
    return p;
  });
  const falling = (i: number) =>
    (i === 5 && f >= T.slipped) || (i === 6 && f >= T.knocked) || ((i === 3 || i === 4) && f >= T.twoMore);
  const col = (i: number) => (falling(i) ? C.amber : i === 1 ? C.gold : C.cream);
  const ropeD = (a: Pt, b: Pt) => {
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2 + 26;
    return `M${a[0].toFixed(1)} ${(a[1] - 20).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${(b[1] - 20).toFixed(1)}`;
  };
  const brk = pointAt([pts[2], [pts[3][0] + fall * 260, pts[3][1] - fall * 1100]], 0.5); // break point before the fall
  const s = spring({ frame: f - T.snap, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const ftCount = Math.round(interpolate(f, [T.feet, T.feet + 16], [0, 4000], clamp) / 10) * 10;
  return (
    <AbsoluteFill style={{ opacity: fadeIO(f, from, to) }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.3} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 45%" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M${SLOPE_A[0] + 120} ${SLOPE_A[1] - 90} L${SLOPE_B[0] - 150} ${SLOPE_B[1] + 113} L-200 1920 L1280 1920 L1280 ${SLOPE_A[1] - 90} Z`} fill="#4a2c4a" />
          <path d={`M${SLOPE_A[0] + 120} ${SLOPE_A[1] - 90} L${SLOPE_B[0] - 150} ${SLOPE_B[1] + 113}`} stroke="rgba(255,241,226,0.45)" strokeWidth={4} />
          {pts.slice(1).map((b, k) => {
            const a = pts[k];
            // segment k joins man k and man k+1; the rope broke between man 2 (the guide who held) and man 3
            if (k === 2 && snapped) {
              const off = 16 * s;
              return (
                <g key={k}>
                  <path d={`M${a[0]} ${a[1] - 20} L${brk[0] + off} ${brk[1] - 20 - off}`} stroke={C.cream} strokeWidth={5} strokeLinecap="round" />
                  <path d={`M${(brk[0] - off - fall * 260).toFixed(1)} ${(brk[1] - 20 + off + fall * 1100).toFixed(1)} L${b[0]} ${b[1] - 20}`} stroke={C.amber} strokeWidth={5} strokeLinecap="round" />
                </g>
              );
            }
            return <path key={k} d={ropeD(a, b)} fill="none" stroke={k >= 3 && f >= T.twoMore ? C.amber : C.cream} strokeWidth={5} strokeLinecap="round" opacity={0.9} />;
          })}
          {flash > 0 ? <circle cx={brk[0]} cy={brk[1] - 20} r={30 + 90 * (1 - flash)} fill="none" stroke={C.sun} strokeWidth={10} opacity={flash} /> : null}
          {pts.map((p, i) => (
            <Climber key={i} p={p} color={col(i)} rot={i >= 3 ? fall * 70 + (i === 6 ? knock * 40 : 0) : 0} ring={i === 1 || i === 2 ? ringO : 0} />
          ))}
        </svg>
        <Chip x={pts[6][0] - 60} y={pts[6][1] + 10} at={T.down + 10} until={T.four} text="Guide" align="l" size={40} />
        <Chip x={pts[5][0] + 40} y={pts[5][1] - 40} at={T.nineteen} until={T.four} text="19" sub="first summer in the Alps" color={C.amber} align="l" size={46} />
        <Chip x={pts[2][0] + 46} y={pts[2][1] - 70} at={T.down + 14} until={T.andRope} text="Guide" align="l" size={40} />
        <Chip x={pts[1][0] + 46} y={pts[1][1] - 70} at={T.down + 18} until={T.andRope} text="Whymper" color={C.gold} align="l" size={40} />
        {f >= T.snap ? (
          <div style={{ position: "absolute", left: brk[0] - 260, top: brk[1] - 200, width: 260, ...UP, fontSize: 96, color: C.amber, textShadow: SH, transform: `rotate(-8deg) scale(${interpolate(s, [0, 1], [2.2, 1]).toFixed(3)})`, opacity: interpolate(f - T.snap, [0, 3], [0, 1], clamp) * out(f, T.four + 20) }}>
            Snap
          </div>
        ) : null}
        {f >= T.feet ? (
          <div style={{ position: "absolute", left: 110, top: 600, ...UP, textAlign: "left", opacity: interpolate(f, [T.feet, T.feet + 6], [0, 1], clamp) }}>
            <div style={{ display: "inline-block", backgroundColor: "rgba(20,8,26,0.82)", borderRadius: 20, padding: "10px 32px 4px" }}>
              <div style={{ fontSize: 40, color: C.muted, fontWeight: 600 }}>Nearly</div>
              <div style={{ fontSize: 150, lineHeight: 0.9, color: C.amber }}>{ftCount.toLocaleString("en-US")} ft</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.85) 0%, rgba(20,8,26,0) 22%, rgba(20,8,26,0) 74%, rgba(20,8,26,0.7) 100%)" }} />
      <div style={CREDIT}>Diagram, not to scale · order on the rope from Whymper's account</div>
    </AbsoluteFill>
  );
};

// ---------- re-hook + payoff: their three ropes ----------
const Strand: React.FC<{ y: number; w: number; color: string; at: number }> = ({ y, w, color, at }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + 14], [0, 1], clamp);
  const x1 = 110 + 860 * t;
  return (
    <g>
      <path d={`M110 ${y} L${x1.toFixed(1)} ${y}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M110 ${y} L${x1.toFixed(1)} ${y}`} stroke="rgba(20,8,26,0.45)" strokeWidth={w} strokeDasharray={`${(w * 0.35).toFixed(1)} ${(w * 0.6).toFixed(1)}`} />
    </g>
  );
};
const Ropes: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const hi = interpolate(f, [T.spare, T.spare + 8], [0, 1], clamp);
  const dimOthers = 1 - 0.6 * hi;
  const dimAll = interpolate(f, [T.wrote, T.wrote + 10], [1, 0.3], clamp);
  const s = spring({ frame: f - T.weakest, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const Lab: React.FC<{ y: number; text: string; color: string; o: number }> = ({ y, text, color, o }) => (
    <div style={{ position: "absolute", left: 110, top: y - 92, ...UP, textAlign: "left", fontSize: 54, color, textShadow: SH, opacity: o }}>{text}</div>
  );
  return (
    <AbsoluteFill style={{ opacity: fadeIO(f, from, to) }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.3} />
      <AbsoluteFill style={{ opacity: dimAll }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={dimOthers}>
            <Strand y={640} w={30} color={C.cream} at={from + 4} />
            <Strand y={860} w={36} color={C.cream} at={from + 8} />
          </g>
          <Strand y={1080} w={16} color={hi > 0 ? C.amber : C.cream} at={from + 12} />
          {f >= T.weakest ? (
            <g transform={`translate(620 1080) scale(${interpolate(s, [0, 1], [1.6, 1]).toFixed(3)})`}>
              <path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke={C.sun} strokeWidth={9} strokeLinecap="round" />
            </g>
          ) : null}
        </svg>
        <Lab y={640} text="Rope 1" color={C.cream} o={dimOthers} />
        <Lab y={860} text="Rope 2" color={C.cream} o={dimOthers} />
        <Lab y={1080} text="Spare rope" color={hi > 0 ? C.amber : C.cream} o={1} />
        {f >= T.weakest ? (
          <Rise delay={T.weakest} dist={16} style={{ position: "absolute", left: 110, top: 1112, ...UP, textAlign: "left", fontSize: 46, color: C.sun, textShadow: SH }}>
            The weakest · this one broke
          </Rise>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.85) 0%, rgba(20,8,26,0) 22%, rgba(20,8,26,0) 74%, rgba(20,8,26,0.7) 100%)" }} />
      <div style={CREDIT}>Diagram, not to scale · ropes as Whymper describes them (1871)</div>
    </AbsoluteFill>
  );
};
const Quote: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.wrote || f >= T.follow) return null;
  return (
    <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 380, opacity: out(f, T.follow, 6) }}>
      <Rise delay={T.wrote} dist={30} style={{ width: 900, backgroundColor: "rgba(20,8,26,0.9)", border: `3px solid ${C.gold}`, borderRadius: 26, padding: "22px 36px 18px" }}>
        <div style={{ fontSize: 42, fontWeight: 600, color: C.muted, letterSpacing: "0.08em" }}>Whymper's book, 1871</div>
        <div style={{ marginTop: 6, fontSize: 96, lineHeight: 0.98, color: C.gold }}>It should not have been used that way</div>
      </Rise>
    </AbsoluteFill>
  );
};

// End card: follow the page (story rule, Bryce Dec 1 / Dec 3); the reminder link lives in the caption
const FollowCard: React.FC<{ cta: "follow" | "subscribe" }> = ({ cta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.follow - 4) return null;
  const scrim = interpolate(f, [T.follow - 4, T.follow + 8], [0, 0.96], clamp);
  const s = spring({ frame: f - (T.follow + 10), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <Rise delay={T.follow} dist={30}>
          <LogoMark size={240} />
        </Rise>
        <Rise delay={T.follow + 4} dist={24} style={{ marginTop: 34, fontSize: 84, color: C.cream, lineHeight: 1.0, width: 900 }}>
          {cta === "subscribe" ? "Subscribe to Trailbrief" : "Follow for more"}
          <br />
          {cta === "subscribe" ? "for more mountain stories" : "mountain stories"}
        </Rise>
        {f >= T.follow + 10 ? (
          <div style={{ marginTop: 30, transform: `scale(${interpolate(s, [0, 1], [1.6, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "18px 50px", fontSize: 84, letterSpacing: "0.03em", textTransform: "none" }}>
            {cta === "subscribe" ? "Subscribe" : "@trailbrief"}
          </div>
        ) : null}
        <Rise delay={T.follow + 14} dist={10} style={{ marginTop: 34, fontFamily: BODY, fontWeight: 600, fontSize: 40, textTransform: "none", color: C.gold }}>
          trailbrief.app
        </Rise>
        <Rise delay={T.follow + 18} dist={10} style={{ marginTop: 20, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent planning service. Not affiliated with any park, agency or tourism office.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const FURI = "Photo: Matterhorn from Furi, 2009 · Simplon2010, Wikimedia Commons (public domain)";
const SUNRISE = "Photo: Matterhorn from Zermatt, 2009 · Devil Dancer, Wikimedia Commons (CC BY 3.0), cropped";
const ENGRAVING = "Engraving from Edward Whymper, Scrambles amongst the Alps (1871) · public domain · “The Matterhorn from near the summit of the Theodule Pass”";

export const MatterhornFirstStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    {/* 0: hook over the whole mountain; the text sits below the summit (Bryce, Dec 9) */}
    <PhotoScene src="mh-furi-2009.jpg" from={0} to={T.edward + 8} color zoom={[1.0, 1.06]} focus="53% 50%" origin="53% 27%" credit={FURI} />
    <Hook />
    {/* stakes: Whymper had failed at least seven times (his own book) */}
    <PhotoScene src="matterhorn-from-theodule-pass-whymper.jpg" from={T.edward - 6} to={T.thisTime + 8} framed zoom={[1.0, 1.05]} origin="52% 30%" credit={ENGRAVING} tag="The Matterhorn" sub="from Whymper's 1871 book" subAt={T.edward + 8} />
    <Head from={T.edward} to={T.thisTime} kicker="Edward Whymper" big="Failed 7+ times" bigSize={140} top={200} />
    {/* two teams, two sides */}
    <Sides from={T.thisTime - 6} to={T.happy + 8} />
    <Head from={T.thisTime} to={T.who} kicker="July 1865 · one on each side" big="Two teams" bigSize={130} top={210} color={C.cream} />
    <Head from={T.who} to={T.wteam} big="Who got there first?" bigSize={110} top={210} color={C.cream} />
    <Head from={T.wteam} to={T.yelled} big="Whymper's team" bigSize={120} sub="July 14, 1865 · 1:40 p.m." subAt={T.wteam + 6} top={200} />
    <Head from={T.yelled} to={T.turned} kicker="To make the Italians hear" big="Yelled + threw rocks" bigSize={110} top={210} color={C.cream} />
    <Head from={T.turned} to={T.happy} big="Italians turned back" bigSize={100} sub="(their leader made it 3 days later)" subAt={T.turned + 12} top={200} color={C.amber} />
    {/* head fake */}
    <PhotoScene src="mh-sunrise-zermatt-2009.jpg" from={T.happy - 6} to={T.down + 8} color zoom={[1.0, 1.06]} focus="50% 40%" origin="70% 45%" credit={SUNRISE} />
    <Fake from={T.happy} ansAt={T.no} to={T.down} q="So they all went home happy?" a="No." />
    {/* the slip, the pull, the snap, the fall */}
    <RopeScene from={T.down - 6} to={T.andRope + 8} />
    <Head from={T.down} to={T.slipped} kicker="On the way down" big="7 men, roped together" bigSize={110} top={210} color={C.cream} />
    <Head from={T.slipped} to={T.knocked} big="One climber slipped" bigSize={110} top={210} color={C.amber} />
    <Head from={T.knocked} to={T.twoMore} big="He knocked over the guide" bigSize={104} top={210} color={C.amber} />
    <Head from={T.twoMore} to={T.held} big="Two more pulled off" bigSize={110} top={210} color={C.amber} />
    <Head from={T.held} to={T.snap} big="Whymper + a guide held on" bigSize={104} top={210} />
    <Head from={T.four} to={T.andRope} big="Four men fell" bigSize={130} top={210} color={C.amber} />
    {/* re-hook + payoff */}
    <Ropes from={T.andRope - 6} to={T.follow + 6} />
    <Head from={T.andRope} to={T.spare} big="And the rope that snapped?" bigSize={104} top={210} color={C.cream} />
    <Head from={T.spare} to={T.wrote} kicker="Their spare rope" big="The weakest one" bigSize={120} top={210} color={C.amber} />
    <Quote />
    <FollowCard cta={cta} />
    <Captions words={MH_WORDS} hideFrom={T.follow} y={1290} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
