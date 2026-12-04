import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp, useShake } from "../brand";
import { Captions, fr } from "./story-kit";
import { MW_WORDS } from "./washington-words";

// "Did you know Mount Washington once had tornado-speed wind?" (calendar slot Fri Dec 4, 2026: mount-washington-wind).
// VOICE video on Bryce's call (STYLE.md, Dec 3): AI voice (Puck) + on-screen text + music, AI label on every platform.
// STORY LOOP: hook (Bryce's line) -> 231 mph vs. the EF5 tornado rating -> big question in the viewer's head ("would anyone
// believe it?") -> stakes (five men in a small wooden building on top; ice on the wind meter at 4 a.m., a man on the roof with a
// club in 150+ mph wind) -> smaller questions (did his crew believe him? No: they timed it themselves) -> 231 -> head fake
// ("Story over? Not yet.") -> re-hook (months later the wind meter was sent away for a test) -> payoff (the test backed them up;
// it spun about 3% slower than before, so the real wind may have been even faster). Story ending: "Follow for more mountain
// stories" (YouTube cut: "Subscribe to Trailbrief ...").
// Hook + script checklist (STYLE.md, Dec 3): place + number in the hook, plain words (Flesch-Kincaid 1.3, every line <= grade 4.4),
// no named people, U.S. units. No 1996 Australia gust and no "world record" (Bryce, Dec 3).
// No photos: the workspace couldn't fetch public-domain images this run, so code-drawn diagrams carry the video (labeled).
// Facts: Mount Washington Observatory (mountwashington.org: "The 86th Anniversary of the Big Wind", "Remembering the Big Wind"),
// NOAA NWS Heritage page, NWS EF scale (weather.gov/oun/efscale). See trailbrief-media/videos/2026-12/2026-12-04-mount-washington-wind.facts.md.

const T = {
  n231: fr(3500),
  torn: fr(6100),
  believe: fr(8600),
  five: fr(10100),
  am4: fr(12700),
  climb: fr(14900),
  knock: fr(17300),
  n150: fr(19000),
  noon: fr(20600),
  n220: fr(22400),
  crew: fr(24300),
  no: fr(25500),
  timed: fr(26000),
  pm1: fr(27700),
  big: fr(29900),
  fake: fr(31800),
  notYet: fr(32800),
  months: fr(33700),
  backed: fr(36400),
  slower: fr(38000),
  pct: fr(39000),
  faster: fr(40700),
  even: fr(42200),
  follow: 1212, // separate "Follow for more mountain stories." / "Subscribe to Trailbrief ..." clip, placed at 40.4 s in the mix
};
export const MW_FRAMES = T.follow + 100; // ~43.7 s

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const inn = (f: number, from: number, n = 8) => interpolate(f, [from, from + n], [0, 1], clamp);
const ICE = "#E8F4FF";
const STORM = "#1d2a44";

// how hard the wind blows on screen (drives the streaks, the building shake and the cups)
const windAt = (f: number) =>
  interpolate(
    f,
    [0, T.n231, T.torn, T.believe, T.five, T.am4, T.knock, T.n150, T.noon, T.n220, T.crew, T.pm1, T.big, T.big + 20, T.fake, T.fake + 6, T.notYet, T.notYet + 4, T.months, T.backed, T.faster, T.even, T.follow],
    [0.55, 0.9, 0.75, 0.6, 0.55, 0.45, 0.55, 0.85, 0.65, 0.9, 0.55, 0.7, 1.0, 0.9, 0.6, 0.08, 0.08, 1.0, 0.35, 0.3, 0.8, 1.0, 0.9],
    clamp,
  );

// ---------- background: storm sky, topo lines, wind streaks ----------
const Sky: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${STORM} 58%, #3a3150 100%)` }} />
    <Topo opacity={0.45} />
  </AbsoluteFill>
);

const Streaks: React.FC = () => {
  const f = useCurrentFrame();
  const w = windAt(f);
  // distance the wind has carried the streaks so far (integrated, so speed changes never make them jump)
  let dist = 0;
  for (let i = 0; i < f; i++) dist += 0.35 + windAt(i) * 1.4;
  const lines = [];
  for (let i = 0; i < 64; i++) {
    const y = random(`y${i}`) * 1920;
    const x = ((random(`x${i}`) * 1700 + dist * (26 + random(`s${i}`) * 34)) % 1700) - 300;
    const len = 60 + w * 280 * (0.5 + random(`l${i}`));
    const op = (0.05 + random(`o${i}`) * 0.16) * (0.4 + w);
    lines.push(<line key={i} x1={x} y1={y} x2={x + len} y2={y - len * 0.06} stroke={C.cream} strokeOpacity={op} strokeWidth={2 + random(`w${i}`) * 3} strokeLinecap="round" />);
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920}>{lines}</svg>
    </AbsoluteFill>
  );
};

// ---------- the summit diagram (not to scale) ----------
const Summit: React.FC<{ from: number; to: number; tag?: boolean }> = ({ from, to, tag }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(inn(f, from, 12), out(f, to, 12));
  const w = windAt(f);
  const jit = (random(`b${f}`) * 2 - 1) * 3.2 * w;
  const rise = interpolate(f, [from, from + 20], [80, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const rot = (f * 34 * (0.4 + w)) % 360;
  return (
    <AbsoluteFill style={{ opacity: o, transform: `translateY(${rise.toFixed(1)}px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6d5c78" />
            <stop offset="1" stopColor="#2c2238" />
          </linearGradient>
        </defs>
        {/* a broad, rounded summit (diagram) */}
        <path d="M -80 1560 C 140 1380 300 1170 420 1060 C 470 1016 500 1000 540 1000 C 590 1000 630 1020 680 1066 C 800 1180 940 1380 1160 1560 L 1160 1920 L -80 1920 Z" fill="url(#mt)" />
        <path d="M 420 1060 C 470 1016 500 1000 540 1000 C 590 1000 630 1020 680 1066 L 650 1080 C 610 1050 580 1040 540 1040 C 500 1040 470 1050 440 1078 Z" fill={ICE} opacity={0.55} />
        {/* small wooden building on top, shaking in the wind */}
        <g transform={`translate(${(540 + jit).toFixed(1)} 1000)`}>
          <rect x={-70} y={-62} width={140} height={62} fill="#8a5a3c" stroke={C.cream} strokeWidth={3} />
          <path d="M -82 -60 L 0 -98 L 82 -60 Z" fill="#6b4430" stroke={C.cream} strokeWidth={3} />
          <rect x={-40} y={-44} width={24} height={20} fill={C.sun} opacity={0.85} />
          <rect x={16} y={-44} width={24} height={20} fill={C.sun} opacity={0.85} />
          {/* wind meter on the roof */}
          <line x1={30} y1={-80} x2={30} y2={-140} stroke={C.cream} strokeWidth={4} />
          <g transform={`translate(30 -140) rotate(${rot.toFixed(1)})`}>
            {[0, 120, 240].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <line x1={0} y1={0} x2={26} y2={0} stroke={C.cream} strokeWidth={3} />
                <circle cx={28} cy={0} r={7} fill={C.gold} />
              </g>
            ))}
          </g>
        </g>
      </svg>
      {tag ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1110, ...UP }}>
          <div style={{ opacity: inn(f, from + 8), display: "inline-block", backgroundColor: C.gold, color: C.plum, fontSize: 52, padding: "6px 24px 0", borderRadius: 10 }}>
            New Hampshire
          </div>
        </div>
      ) : null}
      <div style={{ position: "absolute", right: 74, top: 1212, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.72)" }}>Diagram · not to scale</div>
    </AbsoluteFill>
  );
};

// ---------- text beats ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; top?: number; color?: string; bigAt?: number }> = ({
  from, to, kicker, big, bigSize = 170, sub, subAt, top = 260, color, bigAt,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 52, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH, width: 900 }}>
          {kicker}
        </Rise>
      ) : null}
      {f >= (bigAt ?? from) ? (
        <Slam delay={bigAt ?? from + (kicker ? 4 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 940 }}>
          {big}
        </Slam>
      ) : null}
      {sub ? (
        <Rise delay={subAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 60, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 900 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.n231) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.n231, 5), alignItems: "center", paddingTop: 250 }}>
      <Rise delay={0} dist={14} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
        Did you know
      </Rise>
      <Slam delay={2} style={{ marginTop: 6, fontSize: 158, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 940 }}>
        Mount Washington
      </Slam>
      <Rise delay={fr(1200)} dist={18} style={{ marginTop: 18, fontSize: 92, lineHeight: 1.0, color: C.cream, textShadow: SH, width: 900 }}>
        once had <span style={{ color: C.amber }}>tornado-speed</span> wind?
      </Rise>
    </AbsoluteFill>
  );
};

// 231 mph, then the NWS EF scale (3-second gusts, estimated from damage) with 231 landing past EF5's "over 200"
const EF = [
  ["EF0", "65–85"],
  ["EF1", "86–110"],
  ["EF2", "111–135"],
  ["EF3", "136–165"],
  ["EF4", "166–200"],
  ["EF5", "Over 200"],
] as const;
const Tornado: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.n231;
  const to = T.believe;
  const shake = useShake([from + 26], 10);
  if (f < from || f >= to) return null;
  const n = Math.round(interpolate(f, [from, from + 26], [0, 231], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 210 }}>
      <div style={{ transform: shake, fontSize: 250, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
        {n} <span style={{ fontSize: 120 }}>mph</span>
      </div>
      {f >= T.torn - 2 ? (
        <div style={{ marginTop: 34, width: 820 }}>
          <Rise delay={T.torn - 2} dist={14} style={{ fontSize: 46, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH, marginBottom: 14 }}>
            Tornado ratings · gusts in mph
          </Rise>
          {EF.map(([k, v], i) => {
            const at = T.torn + i * 4;
            const top = i === 5;
            const p = interpolate(f, [at, at + 8], [0, 1], clamp);
            const hl = top ? inn(f, T.torn + 30, 8) : 0;
            return (
              <div key={k} style={{ opacity: p, transform: `translateX(${((1 - p) * 40).toFixed(1)}px)`, display: "flex", alignItems: "center", height: 74, marginBottom: 8, borderRadius: 12, backgroundColor: top ? `rgba(247,197,72,${(0.18 + hl * 0.72).toFixed(2)})` : "rgba(255,241,226,0.1)", padding: "0 28px" }}>
                <div style={{ width: 150, textAlign: "left", fontSize: 54, color: top && hl > 0.5 ? C.plum : C.cream }}>{k}</div>
                <div style={{ flex: 1, textAlign: "left", fontSize: 54, color: top && hl > 0.5 ? C.plum : C.muted }}>{v}</div>
                {top ? <div style={{ opacity: hl, fontSize: 50, color: C.plum }}>← 231</div> : null}
              </div>
            );
          })}
          <Rise delay={T.torn + 30} dist={8} style={{ marginTop: 14, fontFamily: BODY, fontWeight: 500, fontSize: 24, textTransform: "none", color: "rgba(255,241,226,0.75)", lineHeight: 1.35 }}>
            Enhanced Fujita scale, National Weather Service. Tornado winds are estimated from damage.
          </Rise>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- the wind meter (cup anemometer), icing up, then knocked clear ----------
const Meter: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.am4;
  const to = T.noon;
  if (f < from - 6 || f >= to) return null;
  const o = Math.min(inn(f, from - 6, 12), out(f, to, 10));
  const ice = interpolate(f, [from + 6, T.climb], [0, 1], clamp) * (f < T.knock + 4 ? 1 : 0);
  // spin: slows to a stop as ice builds, then spins hard once it's knocked clear
  const spinSpeed = f < T.knock + 4 ? interpolate(f, [from, T.climb], [9, 0], clamp) : interpolate(f, [T.knock + 4, T.n150], [6, 30], clamp);
  let rot = 0;
  for (let i = from; i < f; i++) rot += i < T.knock + 4 ? interpolate(i, [from, T.climb], [9, 0], clamp) : interpolate(i, [T.knock + 4, T.n150], [6, 30], clamp);
  void spinSpeed;
  const cx = 600;
  const cy = 760;
  const ladder = inn(f, T.climb + 4, 14);
  const club = inn(f, fr(16400), 10);
  const swing = interpolate(f, [T.knock, T.knock + 6, T.knock + 12], [0, -55, 10], clamp);
  const chunks = [];
  if (f >= T.knock + 4 && f < T.knock + 40) {
    const t = f - (T.knock + 4);
    for (let i = 0; i < 14; i++) {
      const a = random(`ca${i}`) * Math.PI * 2;
      const v = 9 + random(`cv${i}`) * 14;
      chunks.push(
        <rect key={i} x={cx + Math.cos(a) * v * t + t * t * 0.4 * 6} y={cy + Math.sin(a) * v * t + t * t * 0.9} width={14 + random(`cw${i}`) * 16} height={10 + random(`ch${i}`) * 12} fill={ICE} opacity={Math.max(0, 1 - t / 36)} transform={`rotate(${t * 12 * (i % 2 ? 1 : -1)} ${cx} ${cy})`} />,
      );
    }
  }
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* roof line + pole */}
        <rect x={160} y={1150} width={800} height={26} rx={6} fill="#6b4430" stroke={C.cream} strokeWidth={3} />
        <line x1={cx} y1={1150} x2={cx} y2={cy} stroke={C.cream} strokeWidth={12} />
        {/* ladder */}
        <g opacity={ladder} transform={`translate(0 ${((1 - ladder) * 120).toFixed(1)})`}>
          <line x1={230} y1={1176} x2={262} y2={1500} stroke={C.muted} strokeWidth={9} />
          <line x1={320} y1={1176} x2={352} y2={1500} stroke={C.muted} strokeWidth={9} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={233 + i * 5} y1={1210 + i * 52} x2={323 + i * 5} y2={1210 + i * 52} stroke={C.muted} strokeWidth={8} />
          ))}
        </g>
        {/* cups */}
        <g transform={`translate(${cx} ${cy}) rotate(${(rot % 360).toFixed(1)})`}>
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <line x1={0} y1={0} x2={150} y2={0} stroke={C.cream} strokeWidth={10} />
              <circle cx={160} cy={0} r={38} fill={C.gold} stroke={C.cream} strokeWidth={4} />
              <circle cx={160} cy={-8} r={22} fill="#b8862a" />
              {ice > 0 ? (
                <path d={`M 40 -10 L 70 ${-10 - 18 * ice} L 100 -8 L 125 ${-14 - 30 * ice} L 178 ${-48 - 10 * ice} L ${190 + 10 * ice} 0 L 178 ${48 + 10 * ice} L 125 ${14 + 30 * ice} L 100 10 L 70 ${12 + 16 * ice} L 40 10 Z`} fill={ICE} opacity={0.92 * ice} />
              ) : null}
            </g>
          ))}
          <circle r={26} fill={C.cream} />
          {ice > 0 ? <circle r={26 + 26 * ice} fill={ICE} opacity={0.9 * ice} /> : null}
        </g>
        {chunks}
        {/* the club */}
        <g opacity={club} transform={`translate(380 ${(1000 + (1 - club) * 160).toFixed(1)}) rotate(${(swing - 20).toFixed(1)})`}>
          <rect x={-12} y={-150} width={24} height={170} rx={10} fill="#a67650" stroke={C.cream} strokeWidth={3} />
          <rect x={-22} y={-205} width={44} height={70} rx={20} fill="#a67650" stroke={C.cream} strokeWidth={3} />
        </g>
      </svg>
      {/* labels */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, ...UP, fontSize: 52 }}>
        <span style={{ opacity: inn(f, from + 4), display: "inline-block", backgroundColor: C.gold, color: C.plum, padding: "4px 22px 0", borderRadius: 10 }}>Wind meter</span>
      </div>
      <div style={{ position: "absolute", left: 74, top: 1212, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.72)" }}>Diagram · not to scale</div>
    </AbsoluteFill>
  );
};

// ---------- speed gauge (early afternoon, 220 and up) ----------
const Gauge: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.noon;
  const to = T.crew;
  if (f < from - 4 || f >= to) return null;
  const o = Math.min(inn(f, from - 4, 10), out(f, to, 8));
  const max = 250;
  const v = interpolate(f, [from + 4, T.n220 + 8], [40, 224], { ...clamp, easing: Easing.inOut(Easing.cubic) }) + (f > T.n220 + 8 ? Math.sin(f / 2) * 3 : 0);
  const ang = (val: number) => Math.PI + (val / max) * Math.PI;
  const cx = 540;
  const cy = 1040;
  const R = 360;
  const arc = (a0: number, a1: number) => `M ${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}`;
  const ticks = [0, 50, 100, 150, 200, 250];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <path d={arc(ang(0), ang(max))} stroke="rgba(255,241,226,0.18)" strokeWidth={40} fill="none" strokeLinecap="round" />
        <path d={arc(ang(0), ang(Math.max(1, v)))} stroke={v > 200 ? C.amber : C.gold} strokeWidth={40} fill="none" strokeLinecap="round" />
        {ticks.map((t) => (
          <text key={t} x={cx + (R - 80) * Math.cos(ang(t))} y={cy + (R - 80) * Math.sin(ang(t)) + 14} fill={C.muted} fontFamily={COND} fontWeight={700} fontSize={40} textAnchor="middle">
            {t}
          </text>
        ))}
        <line x1={cx} y1={cy} x2={cx + (R - 30) * Math.cos(ang(v))} y2={cy + (R - 30) * Math.sin(ang(v))} stroke={C.cream} strokeWidth={12} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={28} fill={C.cream} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1090, ...UP, fontSize: 42, color: C.muted, letterSpacing: "0.1em" }}>mph</div>
    </AbsoluteFill>
  );
};

// ---------- stopwatch ----------
const Stopwatch: React.FC<{ from: number; to: number; size?: number; top?: number }> = ({ from, to, size = 300, top = 640 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(inn(f, from, 8), out(f, to, 8));
  const hand = (f - from) * 12;
  const r = size / 2;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(540 ${top + r})`}>
          <rect x={-26} y={-r - 54} width={52} height={36} rx={8} fill={C.cream} />
          <circle r={r} fill="rgba(20,8,26,0.55)" stroke={C.cream} strokeWidth={14} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={0} y1={-r + 22} x2={0} y2={-r + 46} stroke={C.muted} strokeWidth={6} transform={`rotate(${i * 30})`} />
          ))}
          <line x1={0} y1={0} x2={0} y2={-r + 36} stroke={C.gold} strokeWidth={10} strokeLinecap="round" transform={`rotate(${hand % 360})`} />
          <circle r={16} fill={C.gold} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Crew: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.crew;
  const to = T.pm1;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 230 }}>
      <Slam delay={from} style={{ fontSize: 112, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 900, opacity: f >= T.no ? 0.4 : 1 }}>
        Did his crew
        <br />
        believe him?
      </Slam>
      {f >= T.no ? (
        <Slam delay={T.no} from={2.4} style={{ marginTop: 10, fontSize: 230, lineHeight: 0.9, color: C.amber, textShadow: SH }}>
          No.
        </Slam>
      ) : null}
      {f >= T.timed ? (
        <Rise delay={T.timed} dist={16} style={{ marginTop: 360, fontSize: 70, lineHeight: 1.0, color: C.gold, textShadow: SH, width: 900 }}>
          They timed it themselves
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

const Big231: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.pm1;
  const to = T.fake;
  const shake = useShake([T.big + 2], 22);
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to, 5), alignItems: "center", paddingTop: 230 }}>
      <Rise delay={from} dist={16} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH, width: 900 }}>
        April 12, 1934 · just after 1 p.m.
      </Rise>
      {f >= T.big ? (
        <div style={{ transform: shake, marginTop: 420 }}>
          <Slam delay={T.big} from={2.2} style={{ fontSize: 380, lineHeight: 0.88, color: C.gold, textShadow: SH }}>
            231
          </Slam>
          <Rise delay={T.big + 4} dist={12} style={{ fontSize: 110, lineHeight: 0.9, color: C.cream, textShadow: SH }}>
            mph
          </Rise>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Fake: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.fake || f >= T.months) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.months, 5), alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0) 64%)" }} />
      <Slam delay={T.fake} style={{ fontSize: 150, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 940, opacity: f >= T.notYet ? 0.35 : 1 }}>
        Story over?
      </Slam>
      {f >= T.notYet ? (
        <Slam delay={T.notYet} from={2.4} style={{ fontSize: 230, lineHeight: 0.9, color: C.amber, textShadow: SH }}>
          Not yet.
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

// months later: the wind meter goes off the mountain to be tested (U.S. Weather Bureau, Washington, D.C.)
const Trip: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.months;
  const to = T.backed;
  if (f < from || f >= to) return null;
  const p = interpolate(f, [from + 10, to - 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const a = { x: 250, y: 720 };
  const b = { x: 830, y: 1060 };
  const cxp = 760;
  const cyp = 640;
  const q = (t: number) => ({
    x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * cxp + t * t * b.x,
    y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * cyp + t * t * b.y,
  });
  const pts = Array.from({ length: 41 }).map((_, i) => q((i / 40) * p));
  const dot = q(p);
  const rot = f * 14;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to) }}>
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center" }}>
        <Slam delay={from} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
          Months later
        </Slam>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <path d={`M ${a.x} ${a.y} Q ${cxp} ${cyp} ${b.x} ${b.y}`} stroke="rgba(255,241,226,0.25)" strokeWidth={8} fill="none" strokeDasharray="4 22" strokeLinecap="round" />
        <polyline points={pts.map((t) => `${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" ")} stroke={C.gold} strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* start: the mountain */}
        <path d={`M ${a.x - 110} ${a.y + 60} Q ${a.x} ${a.y - 90} ${a.x + 110} ${a.y + 60} Z`} fill="#6d5c78" stroke={C.cream} strokeWidth={4} />
        {/* end: an office building */}
        <g opacity={inn(f, from + 6)}>
          <rect x={b.x - 90} y={b.y - 40} width={180} height={130} fill={C.sub} stroke={C.cream} strokeWidth={4} />
          <path d={`M ${b.x - 110} ${b.y - 40} L ${b.x} ${b.y - 100} L ${b.x + 110} ${b.y - 40} Z`} fill={C.sub} stroke={C.cream} strokeWidth={4} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={b.x - 62 + i * 48} y={b.y - 10} width={28} height={80} fill={C.muted} opacity={0.6} />
          ))}
        </g>
        {/* the wind meter riding along */}
        <g transform={`translate(${dot.x.toFixed(1)} ${(dot.y - 40).toFixed(1)}) rotate(${rot % 360})`}>
          {[0, 120, 240].map((ang) => (
            <g key={ang} transform={`rotate(${ang})`}>
              <line x1={0} y1={0} x2={34} y2={0} stroke={C.cream} strokeWidth={5} />
              <circle cx={38} cy={0} r={11} fill={C.gold} />
            </g>
          ))}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 90, top: 800, width: 320, fontSize: 40, lineHeight: 1.0, color: C.cream, textShadow: SH, textAlign: "center" }}>Mount Washington</div>
      <div style={{ position: "absolute", left: 560, top: 1170, width: 440, opacity: inn(f, from + 10), fontSize: 40, lineHeight: 1.05, color: C.cream, textShadow: SH, textAlign: "center" }}>
        U.S. Weather Bureau
        <br />
        <span style={{ fontSize: 32, color: C.muted }}>Washington, D.C.</span>
      </div>
    </AbsoluteFill>
  );
};

const Backed: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.backed;
  const to = T.slower;
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 11, stiffness: 200, mass: 0.6 } });
  const draw = interpolate(f, [from + 2, from + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 300 }}>
      <svg width={360} height={360} style={{ transform: `scale(${interpolate(s, [0, 1], [0.6, 1]).toFixed(3)})` }}>
        <circle cx={180} cy={180} r={160} fill="rgba(247,197,72,0.16)" stroke={C.gold} strokeWidth={14} />
        <path d="M 100 186 L 158 244 L 266 128" stroke={C.gold} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={300} strokeDashoffset={300 * (1 - draw)} />
      </svg>
      <Rise delay={from + 6} dist={16} style={{ marginTop: 30, fontSize: 104, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 900 }}>
        The test backed
        <br />
        them up
      </Rise>
    </AbsoluteFill>
  );
};

// the test: it spun about 3% slower than in its November 1933 test
const Slower: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.slower;
  const to = T.faster;
  if (f < from || f >= to) return null;
  const g = (at: number) => interpolate(f, [at, at + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const H = 520;
  const Bar: React.FC<{ p: number; v: number; label: string; color: string; num: string }> = ({ p, v, label, color, num }) => (
    <div style={{ width: 330, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ height: 110, display: "flex", alignItems: "flex-end", fontSize: 80, color, textShadow: SH, opacity: p > 0.6 ? 1 : 0 }}>{num}</div>
      <div style={{ height: H, width: 220, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: "100%", height: H * v * p, backgroundColor: color, borderRadius: "14px 14px 0 0", boxShadow: "0 10px 40px rgba(8,2,12,0.5)" }} />
      </div>
      <div style={{ marginTop: 14, fontSize: 44, lineHeight: 1.0, color: C.cream, height: 96 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 220 }}>
      <Rise delay={from} dist={16} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
        How fast the meter spun
      </Rise>
      <div style={{ marginTop: 10, display: "flex", gap: 50, alignItems: "flex-end" }}>
        <Bar p={g(from + 2)} v={1} label="Nov 1933 test" color={C.muted} num="100%" />
        <Bar p={g(from + 10)} v={0.97} label="Test after the storm" color={C.gold} num="~97%" />
      </div>
      {f >= T.pct ? (
        <Slam delay={T.pct} style={{ marginTop: 8, fontSize: 84, lineHeight: 1.0, color: C.amber, textShadow: SH }}>
          About 3% slower
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.faster;
  const to = T.follow;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to, 6), alignItems: "center", paddingTop: 300 }}>
      <Rise delay={from} dist={16} style={{ fontSize: 60, fontWeight: 600, letterSpacing: "0.08em", color: C.cream, textShadow: SH, width: 900, lineHeight: 1.1 }}>
        So the real wind may have been
      </Rise>
      <Slam delay={T.even - 4} from={2.0} style={{ marginTop: 20, fontSize: 190, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 940 }}>
        Even faster
      </Slam>
      <Rise delay={T.even + 4} dist={14} style={{ marginTop: 18, fontSize: 80, color: C.amber, textShadow: SH }}>
        than 231 mph
      </Rise>
    </AbsoluteFill>
  );
};

// End card: follow (Instagram, TikTok, Facebook) or subscribe (YouTube); no permit talk (Bryce, Dec 3)
const FollowCard: React.FC<{ cta: "follow" | "subscribe" }> = ({ cta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.follow - 4) return null;
  const scrim = interpolate(f, [T.follow - 4, T.follow + 8], [0, 0.95], clamp);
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
        <Rise delay={T.follow + 14} dist={10} style={{ marginTop: 34, fontSize: 52, color: C.muted, textTransform: "none", letterSpacing: "0.02em" }}>
          trailbrief.app
        </Rise>
        <Rise delay={T.follow + 18} dist={10} style={{ marginTop: 30, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent. Not affiliated with the Mount Washington Observatory or the National Weather Service.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const WashingtonWindStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Sky />
    <Streaks />
    {/* hook over the summit diagram */}
    <Summit from={0} to={T.n231 + 6} tag />
    <Hook />
    {/* 231 vs. the EF scale */}
    <Tornado />
    <Head from={T.believe} to={T.five} big="Would anyone believe it?" bigSize={150} top={620} color={C.cream} />
    {/* stakes: five men, small wooden building on top */}
    <Summit from={T.five - 4} to={T.am4 + 4} />
    <Head from={T.five} to={T.am4} kicker="April 1934" big="5 men" bigSize={210} sub="in a small wooden building on top" top={250} />
    {/* 4 a.m.: ice, the roof, the club, 150+ mph */}
    <Meter />
    <Head from={T.am4} to={T.climb} kicker="Around 4 a.m." big="Ice!" bigSize={190} color={ICE} top={230} />
    <Head from={T.climb} to={T.n150} kicker="One man climbs" big="On the roof" bigSize={150} top={230} />
    <Head from={T.n150} to={T.noon} kicker="Wind over" big="150 mph" bigSize={190} top={230} color={C.amber} />
    {/* early afternoon: 220 and up */}
    <Gauge />
    <Head from={T.noon} to={T.crew} kicker="Early afternoon" big={"220+ mph"} bigSize={190} top={250} bigAt={T.n220 - 2} />
    {/* did his crew believe him? */}
    <Stopwatch from={T.timed} to={T.pm1 + 4} size={280} top={700} />
    <Crew />
    {/* just after 1 p.m.: 231 */}
    <Stopwatch from={T.pm1} to={T.big + 2} size={420} top={640} />
    <Big231 />
    {/* head fake */}
    <Fake />
    {/* re-hook: months later, a test */}
    <Trip />
    <Backed />
    <Slower />
    {/* payoff */}
    <Payoff />
    <FollowCard cta={cta} />
    <Captions words={MW_WORDS} hideFrom={T.follow} y={1290} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
