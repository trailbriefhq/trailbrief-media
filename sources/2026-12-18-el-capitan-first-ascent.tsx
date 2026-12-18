// "El Capitan's first climb had a deadline: Thanksgiving" (slot 2026-12-18, slug el-capitan-first-ascent). Made by the scheduled run Dec 18, 2026.
// Register in tools/videos/src/Root.tsx as "ElCap" (yt false) and "ElCapYT" (yt true).
// Words: sources/2026-12-18-elcap-words.ts and 2026-12-18-elcap-words-yt.ts -> copy to src/stories/elcap-words.ts and elcap-words-yt.ts.
// No photos: the cloud run couldn't fetch any (USGS/NPS image hosts blocked), so code-drawn diagrams carry the video (Bryce, Nov 25 + Dec 4).
// Every drawing is labeled "Drawing, not to scale"; the route line is illustrative only (no official source places it on the wall).
// STORY LOOP: big question = the climb had a deadline (Thanksgiving): would they make it? Stakes = ~3,000 ft of smooth rock nobody had climbed.
// Smaller questions answered on the way (why so slow: traffic jam -> off the wall all summer). Head fake: the last 90 ft leans out with
// no cracks: "Was it over? No." Re-hook: 28 bolts, 14 hours, through the night. Payoff: 6 a.m., over the top, 40+ days, 2+ weeks early.
// Then the standard CTA (Dec 16): Instagram/TikTok/Facebook "Comment YOSEMITE ...", YouTube "trailbrief.app/free".
// Facts: Harding's own account (American Alpine Journal, 1959) + NPS (see videos/2026-12/2026-12-18-el-capitan-first-ascent.facts.md).
import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, SH } from "./cards";
import { Captions, fr, partial, pointAt, Pt } from "./story-kit";
import { ELCAP_WORDS } from "./elcap-words";
import { ELCAP_WORDS_YT } from "./elcap-words-yt";

const ms = (i: number) => ELCAP_WORDS[i][1];
const T = {
  first: fr(ms(1)),
  face: fr(ms(6)),
  deadline: fr(ms(9)),
  thanks: fr(ms(10)),
  would: fr(ms(11)),
  about: fr(ms(15)),
  smooth: fr(ms(19)),
  noone: fr(ms(22)),
  their: fr(ms(27)),
  crowd: fr(ms(32)),
  jam: fr(ms(36)),
  so: fr(ms(38)),
  stay: fr(ms(44)),
  nov: fr(ms(48)),
  y1958: fr(ms(50)),
  last: fr(ms(54)),
  ninety: fr(ms(55)),
  it: fr(ms(57)),
  leaned: fr(ms(58)),
  cracks: fr(ms(62)),
  was: fr(ms(65)),
  no: fr(ms(68)),
  took: fr(ms(69)),
  bolts: fr(ms(71)),
  fourteen: fr(ms(74)),
  hours: fr(ms(75)),
  at: fr(ms(76)),
  six: fr(ms(77)),
  warren: fr(ms(81)),
  top: fr(ms(86)),
  more: fr(ms(87)),
  forty: fr(ms(89)),
  and2: fr(ms(93)),
  two: fr(ms(95)),
  early: fr(ms(97)),
  cta: fr(ms(98)),
  free: fr(ms(105)),
};
const IG_END = fr(ELCAP_WORDS[ELCAP_WORDS.length - 1][2]);
const YT_CTA = fr(ELCAP_WORDS_YT[98][1]);
const YT_END = fr(ELCAP_WORDS_YT[ELCAP_WORDS_YT.length - 1][2]);
export const ELCAP_FRAMES = IG_END + 30;
export const ELCAP_YT_FRAMES = YT_END + 30;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const N = 14; // ~0.5 s crossfades
const fade = (f: number, from: number, to: number, n = N) =>
  Math.min(from <= 0 ? 1 : interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);
const RED = "#FF6B5B";
const ROCK_L = "#B9A9A3"; // sunlit granite (left face)
const ROCK_R = "#7D6C72"; // shaded granite (right face)

const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number }> = ({ at, text, color = RED, rot = -9, size = 150 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 9], [2.2, 0.94, 1], clamp);
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        color,
        border: `10px solid ${color}`,
        borderRadius: 20,
        padding: "16px 40px 4px",
        transform: `rotate(${rot}deg) scale(${s.toFixed(3)})`,
        opacity: interpolate(f, [at, at + 4], [0, 1], clamp),
        backgroundColor: "rgba(20,8,26,0.6)",
      }}
    >
      {text}
    </div>
  );
};

const Pill: React.FC<{ at: number; children: React.ReactNode; size?: number; dark?: boolean }> = ({ at, children, size = 60, dark = false }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        backgroundColor: dark ? "rgba(20,8,26,0.88)" : C.gold,
        color: dark ? C.cream : C.plum,
        borderRadius: 14,
        padding: "12px 28px 4px",
        transform: `scale(${pop(f, at).toFixed(3)})`,
        boxShadow: "0 10px 30px rgba(8,2,12,0.5)",
      }}
    >
      {children}
    </div>
  );
};

const Note: React.FC<{ text: string; top?: number }> = ({ text, top = 1412 }) => (
  <div style={{ position: "absolute", left: 70, top, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.75)" }}>{text}</div>
);

// ---------- The wall, front view (drawing, not to scale) ----------
// Illustrative route line up the wall (no official source places the route; drawn only to show progress).
const ROUTE: Pt[] = [
  [548, 1262], [552, 1180], [538, 1100], [556, 1010], [546, 930], [560, 850], [552, 770], [562, 690], [556, 620], [560, 566],
];
const WALL = "M 20 1290 L 110 990 C 140 830 185 705 255 645 C 335 592 445 566 560 560 C 680 556 800 584 880 648 C 945 700 985 820 1015 1000 L 1060 1290 Z";
const RIGHT_FACE = "M 560 560 C 680 556 800 584 880 648 C 945 700 985 820 1015 1000 L 1060 1290 L 548 1290 C 560 1100 545 900 562 760 C 568 680 556 610 560 560 Z";

const Streaks: React.FC = () => (
  <g opacity={0.35}>
    {Array.from({ length: 26 }).map((_, i) => {
      const x = 130 + random(`sx${i}`) * 860;
      const y0 = 600 + random(`sy${i}`) * 300;
      const len = 180 + random(`sl${i}`) * 420;
      return <line key={i} x1={x} y1={y0} x2={x + (random(`sd${i}`) - 0.5) * 30} y2={Math.min(1280, y0 + len)} stroke="#3A2A3A" strokeWidth={2 + random(`sw${i}`) * 5} strokeLinecap="round" />;
    })}
  </g>
);

const Trees: React.FC<{ y?: number }> = ({ y = 1290 }) => (
  <g>
    {Array.from({ length: 30 }).map((_, i) => {
      const x = -20 + i * 38 + random(`tx${i}`) * 20;
      const h = 70 + random(`th${i}`) * 70;
      return <path key={i} d={`M ${x} ${y} L ${x + 22} ${y - h} L ${x + 44} ${y} Z`} fill="#1E2A22" stroke="#121A15" strokeWidth={3} />;
    })}
    <rect x={0} y={y - 2} width={1080} height={1920 - y + 2} fill="#1A1420" />
    <rect x={0} y={y + 70} width={1080} height={1920 - y} fill="#140E1A" />
  </g>
);

const FrontWall: React.FC<{ climber: number; climberOpacity: number; routeOpacity: number; ruler: number; dim: number }> = ({ climber, climberOpacity, routeOpacity, ruler, dim }) => {
  const f = useCurrentFrame();
  const [cx, cy] = pointAt(ROUTE, climber);
  const bob = Math.sin(f * 0.25) * 2;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.plum} />
          <stop offset="0.55" stopColor="#5A3550" />
          <stop offset="1" stopColor={C.amber} />
        </linearGradient>
        <linearGradient id="rockL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D2C4BC" />
          <stop offset="1" stopColor={ROCK_L} />
        </linearGradient>
        <linearGradient id="rockR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#968690" />
          <stop offset="1" stopColor={ROCK_R} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sky)" />
      <path d={WALL} fill="url(#rockL)" stroke="#2A1D2A" strokeWidth={6} strokeLinejoin="round" />
      <path d={RIGHT_FACE} fill="url(#rockR)" />
      <Streaks />
      <path d={WALL} fill="none" stroke="#2A1D2A" strokeWidth={6} strokeLinejoin="round" />
      {/* illustrative route line */}
      <g opacity={routeOpacity}>
        <path d={partial(ROUTE, 1)} fill="none" stroke="rgba(20,8,26,0.55)" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <path d={partial(ROUTE, 1)} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* the climbers (one dot) */}
      <g opacity={climberOpacity} transform={`translate(${cx.toFixed(1)} ${(cy + bob).toFixed(1)})`}>
        <circle r={22} fill={RED} stroke={C.cream} strokeWidth={6} />
      </g>
      {/* height ruler */}
      {ruler > 0 ? (
        <g>
          <line x1={960} y1={1290} x2={960} y2={1290 - (1290 - 560) * ruler} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
          <line x1={935} y1={1290} x2={985} y2={1290} stroke={C.gold} strokeWidth={8} />
          {ruler >= 1 ? <line x1={935} y1={560} x2={985} y2={560} stroke={C.gold} strokeWidth={8} /> : null}
        </g>
      ) : null}
      <Trees />
      <rect x={0} y={0} width={1080} height={1920} fill="#14081A" opacity={dim} />
    </svg>
  );
};

// ---------- Traffic jam at the base (drawing) ----------
const CARS = ["#E9A23B", "#9CC3D8", "#FF6B5B", "#FFF1E2", "#7FB685", "#F7C548", "#C58FD6", "#9CC3D8", "#FF6B5B", "#E9A23B"];
const Jam: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const y = 1150;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={0} y={y - 10} width={1080} height={120} fill="#2C2530" />
      <line x1={0} y1={y + 50} x2={1080} y2={y + 50} stroke={C.gold} strokeWidth={5} strokeDasharray="40 30" opacity={0.7} />
      {CARS.map((col, i) => {
        const lane = i % 2;
        const slot = Math.floor(i / 2);
        const arrive = at + i * 5;
        const tx = lane === 0 ? 40 + slot * 205 : 1040 - slot * 205 - 150;
        const fromX = lane === 0 ? -260 : 1300;
        const x = interpolate(f, [arrive, arrive + 16], [fromX, tx], { ...clamp });
        const cy = lane === 0 ? y + 2 : y + 58;
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${cy})`}>
            <rect x={0} y={0} width={150} height={44} rx={12} fill={col} stroke="#14081A" strokeWidth={5} />
            <rect x={30} y={-22} width={86} height={28} rx={8} fill={col} stroke="#14081A" strokeWidth={5} />
            <circle cx={34} cy={46} r={12} fill="#14081A" />
            <circle cx={116} cy={46} r={12} fill="#14081A" />
          </g>
        );
      })}
      {/* people watching (tiny, faceless) */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 60 + i * 72 + random(`px${i}`) * 20;
        const o = interpolate(f, [at + i * 2, at + i * 2 + 8], [0, 1], clamp);
        return (
          <g key={i} opacity={o} transform={`translate(${x} ${y - 40})`}>
            <circle cx={0} cy={-26} r={11} fill={C.cream} />
            <rect x={-11} y={-14} width={22} height={34} rx={8} fill={C.cream} />
          </g>
        );
      })}
    </svg>
  );
};

// ---------- The top of the wall, side view (drawing): ledge, the last 90 ft leaning out, the top ----------
const LEDGE: Pt = [600, 1040];
const LIP: Pt = [440, 700];
const BOLT_PATH: Pt[] = [
  [590, 1010], [570, 940], [548, 870], [522, 800], [494, 740], [468, 705],
];
const SideTop: React.FC<{ yt: boolean }> = () => {
  const f = useCurrentFrame();
  const sky = interpolateColors(f, [T.nov, T.took, T.hours + 10, T.at, T.top], ["#4A2840", "#3A2140", "#120A24", "#3A2140", "#E9A23B"]);
  const stars = interpolate(f, [T.took, T.hours, T.at, T.at + 20], [0, 1, 1, 0], clamp);
  const nBolts = Math.floor(interpolate(f, [T.bolts, T.hours + 8], [0, 28], clamp));
  const prog = interpolate(f, [T.bolts, T.at], [0, 1], clamp);
  const [bx, by] = pointAt(BOLT_PATH, prog);
  const over = interpolate(f, [T.top - 18, T.top], [0, 1], clamp);
  const cx = f >= T.top - 18 ? interpolate(over, [0, 1], [LIP[0] + 28, 560]) : bx - 20;
  const cy = f >= T.top - 18 ? interpolate(over, [0, 1], [LIP[1] + 10, 632]) : by;
  const bracket = interpolate(f, [T.ninety - 4, T.ninety + 8], [0, 1], clamp);
  const sunUp = interpolate(f, [T.at, T.top + 20], [0, 1], clamp);
  const flash = f >= T.cracks ? interpolate(f, [T.cracks, T.cracks + 10, T.was], [0, 1, 1], clamp) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={0} y={0} width={1080} height={1920} fill={sky} />
      {/* sun at dawn */}
      <circle cx={190} cy={interpolate(sunUp, [0, 1], [1320, 900])} r={110} fill={C.sun} opacity={sunUp * 0.85} />
      {/* stars */}
      <g opacity={stars}>
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={i} cx={30 + random(`stx${i}`) * 520} cy={200 + random(`sty${i}`) * 1000} r={2 + random(`str${i}`) * 3} fill={C.cream} />
        ))}
      </g>
      {/* rock mass: face rises from below to the ledge, then the last part leans out over the drop, then the flat top */}
      <path
        d={`M 1080 1920 L 640 1920 L 620 1300 L 610 1100 L ${LEDGE[0]} ${LEDGE[1]} L 640 1040 L ${LIP[0] + 12} ${LIP[1] + 10} L ${LIP[0]} ${LIP[1]} L 470 640 L 1080 620 Z`}
        fill="#8E7E86"
        stroke="#2A1D2A"
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {/* ledge shelf */}
      <path d={`M ${LEDGE[0] - 40} ${LEDGE[1]} L 650 ${LEDGE[1]} L 650 ${LEDGE[1] + 16} L ${LEDGE[0] - 30} ${LEDGE[1] + 16} Z`} fill="#6E5E66" stroke="#2A1D2A" strokeWidth={5} />
      {/* overhang face highlight: smooth, no cracks */}
      <path d={`M ${LEDGE[0] - 8} ${LEDGE[1] - 4} L ${LIP[0] + 6} ${LIP[1] + 14}`} stroke={flash > 0 ? C.gold : "#B9A9A3"} strokeWidth={flash > 0 ? 10 : 6} opacity={0.5 + 0.5 * flash} strokeLinecap="round" />
      {/* bolts */}
      {Array.from({ length: nBolts }).map((_, i) => {
        const [x, y] = pointAt(BOLT_PATH, (i + 0.5) / 28);
        return <circle key={i} cx={x - 6} cy={y} r={7} fill={C.gold} stroke="#14081A" strokeWidth={3} />;
      })}
      {/* 90 ft bracket */}
      {bracket > 0 ? (
        <g opacity={bracket}>
          <line x1={360} y1={LEDGE[1]} x2={360} y2={LEDGE[1] - (LEDGE[1] - LIP[1]) * bracket} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
          <line x1={335} y1={LEDGE[1]} x2={385} y2={LEDGE[1]} stroke={C.gold} strokeWidth={8} />
          {bracket >= 1 ? <line x1={335} y1={LIP[1]} x2={385} y2={LIP[1]} stroke={C.gold} strokeWidth={8} /> : null}
        </g>
      ) : null}
      {/* climber dot */}
      <circle cx={cx} cy={cy} r={20} fill={RED} stroke={C.cream} strokeWidth={6} />
      {/* rope from the ledge */}
      <path d={`M ${LEDGE[0] + 10} ${LEDGE[1]} Q ${(LEDGE[0] + cx) / 2 - 30} ${(LEDGE[1] + cy) / 2} ${cx} ${cy}`} fill="none" stroke={C.cream} strokeWidth={3} opacity={0.8} />
    </svg>
  );
};

const Calendar: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  // November 1958 began on a Saturday.
  const cells: (number | null)[] = [null, null, null, null, null, null, ...Array.from({ length: 30 }, (_, i) => i + 1)];
  const op = interpolate(f, [at, at + 10], [0, 1], clamp);
  const ring12 = interpolate(f, [T.two - 30, T.two - 20], [0, 1], clamp);
  const ring27 = interpolate(f, [T.two - 12, T.two - 2], [0, 1], clamp);
  return (
    <div style={{ opacity: op, width: 840, backgroundColor: C.cream, borderRadius: 24, padding: "20px 24px 26px", boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
      <div style={{ ...UP, fontSize: 54, color: C.plum, marginBottom: 8 }}>November 1958</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <div key={i} style={{ ...UP, fontSize: 30, color: C.sub }}>{d}</div>
        ))}
        {cells.map((d, i) => {
          const is12 = d === 12;
          const is27 = d === 27;
          return (
            <div key={i} style={{ position: "relative", height: 64, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 700, fontSize: 40, color: d ? C.plum : "transparent" }}>
              {d ?? "."}
              {is12 && ring12 > 0 ? <div style={{ position: "absolute", inset: 2, borderRadius: 999, border: `6px solid ${RED}`, transform: `scale(${ring12.toFixed(3)})` }} /> : null}
              {is27 && ring27 > 0 ? <div style={{ position: "absolute", inset: 2, borderRadius: 999, border: `6px solid ${C.amber}`, transform: `scale(${ring27.toFixed(3)})` }} /> : null}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: BODY, fontWeight: 700, fontSize: 28 }}>
        <span style={{ color: RED, opacity: ring12 }}>Nov 12: on top</span>
        <span style={{ color: "#B5701A", opacity: ring27 }}>Nov 27: Thanksgiving</span>
      </div>
    </div>
  );
};

// ---------- The standard CTA card (Dec 16): keyword + the free kit, then the not-affiliated line ----------
const CtaCard: React.FC<{ yt: boolean }> = ({ yt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = yt ? YT_CTA : T.cta;
  if (f < at - 4) return null;
  const scrim = interpolate(f, [at - 4, at + 6], [0, 0.96], clamp);
  const s = spring({ frame: f - (at + 2), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 120 }}>
        <Rise delay={at} dist={24}>
          <LogoMark size={170} />
        </Rise>
        {yt ? (
          <>
            <Rise delay={at + 4} dist={14} style={{ marginTop: 30, fontSize: 58, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
              Free 2027 Permit Cheat Sheet
            </Rise>
            <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.4, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 80, letterSpacing: "0.02em", textTransform: "none" }}>
              trailbrief.app/free
            </div>
          </>
        ) : (
          <>
            <Rise delay={at + 2} dist={14} style={{ marginTop: 26, fontSize: 64, color: C.cream, letterSpacing: "0.06em" }}>
              Comment
            </Rise>
            <div style={{ marginTop: 10, transform: `scale(${interpolate(s, [0, 1], [1.5, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 28, padding: "12px 56px", fontSize: 150, lineHeight: 1, letterSpacing: "0.04em" }}>
              YOSEMITE
            </div>
            <Rise delay={T.free} dist={14} style={{ marginTop: 26, fontSize: 58, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
              Get the free 2027 Permit Cheat Sheet
            </Rise>
            <Rise delay={T.free + 4} dist={10} style={{ marginTop: 14, fontFamily: BODY, fontWeight: 600, fontSize: 38, textTransform: "none", color: C.gold }}>
              or trailbrief.app/free
            </Rise>
          </>
        )}
        <Rise delay={at + 10} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 27, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent planning service. You apply yourself. Not affiliated with NPS or Recreation.gov.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ElCapStoryYT: React.FC = () => <ElCapStory yt />;

export const ElCapStory: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const f = useCurrentFrame();
  const ctaAt = yt ? YT_CTA : T.cta;
  // front-view wall: hook -> summer (frames 0 .. T.nov+8)
  const W1 = [0, T.nov + 8];
  const S1 = [0, T.would + 4];
  const S2 = [T.would - 4, T.their + 4];
  const S3 = [T.their - 6, T.so + 6];
  const S4 = [T.so - 6, T.nov + 8];
  // side view of the top: Nov 1958 -> on top
  const W2 = [T.nov - 8, T.more + 10];
  const S5 = [T.nov - 6, T.was + 4];
  const S6 = [T.was - 4, T.took + 4];
  const S7 = [T.took - 4, T.at + 4];
  const S8 = [T.at - 4, T.more + 6];
  const S9 = [T.more - 6, ctaAt + 8];

  const climber = interpolate(f, [0, T.would, T.their, T.so], [0, 0.04, 0.16, 0.22], clamp);
  const climberOpacity = interpolate(f, [T.stay, T.stay + 12], [1, 0], clamp);
  const routeOpacity = interpolate(f, [T.first, T.first + 12, T.stay, T.stay + 12], [0, 1, 1, 0.35], clamp);
  const ruler = interpolate(f, [T.about, T.about + 20], [0, 1], clamp) * interpolate(f, [T.their - 6, T.their + 4], [1, 0], clamp);
  const dim = interpolate(f, [T.their - 6, T.their + 6, T.so - 6, T.so + 6], [0.15, 0.45, 0.45, 0.5], clamp);
  const zoom = interpolate(f, [0, T.nov], [1.0, 1.07], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* ---------- Front view of the wall (S1-S4) ---------- */}
      {f < W1[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, W1[0], W1[1]), transform: `scale(${zoom.toFixed(4)})`, transformOrigin: "50% 62%" }}>
          <FrontWall climber={climber} climberOpacity={climberOpacity} routeOpacity={routeOpacity} ruler={ruler} dim={dim} />
          {f >= T.their - 6 && f < T.so + 6 ? (
            <AbsoluteFill style={{ opacity: fade(f, T.their - 6, T.so + 6) }}>
              <Jam at={T.crowd - 10} />
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : null}
      {f < W1[1] ? <Note text="Drawing, not to scale · route line for illustration" /> : null}

      {/* S1 hook */}
      {f < S1[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S1[0], S1[1]), alignItems: "center", paddingTop: 272 }}>
          <div style={{ fontSize: 96, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>First climb up</div>
          <div style={{ fontSize: 112, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>El Capitan's face</div>
          <div style={{ marginTop: 232 }}>
            <Stamp at={T.deadline} text="Deadline" size={130} rot={-7} />
          </div>
          <div style={{ marginTop: 34 }}>
            <Pill at={T.thanks} size={92}>Thanksgiving</Pill>
          </div>
          <div style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center", opacity: interpolate(f, [8, 18], [0, 1], clamp) }}>
            <Pill at={10} size={44} dark>El Capitan · Yosemite</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S2 would they make it? about 3,000 ft, never climbed */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S2[0], S2[1]), alignItems: "center", paddingTop: 210 }}>
          {f < T.about ? (
            <Slam delay={T.would} style={{ fontSize: 140, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
              Would they
              <br />
              make it?
            </Slam>
          ) : (
            <>
              <Rise delay={T.about} dist={16} style={{ fontSize: 66, letterSpacing: "0.08em", color: C.muted, textShadow: SH }}>
                About
              </Rise>
              <Slam delay={T.about + 2} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
                3,000 ft
              </Slam>
              <Rise delay={T.smooth} dist={14} style={{ marginTop: 4, fontSize: 70, color: C.cream, textShadow: SH }}>
                of smooth rock
              </Rise>
              <div style={{ marginTop: 200 }}>
                <Stamp at={T.noone} text="Never climbed" size={104} rot={-6} />
              </div>
            </>
          )}
        </AbsoluteFill>
      ) : null}

      {/* S3 traffic jam */}
      {f >= S3[0] && f < S3[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S3[0], S3[1]), alignItems: "center", paddingTop: 220 }}>
          <Rise delay={T.their} dist={16} style={{ fontSize: 92, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
            Their climb
          </Rise>
          <Rise delay={T.their + 6} dist={16} style={{ fontSize: 92, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>
            drew a crowd
          </Rise>
          <div style={{ marginTop: 290 }}>
            <Stamp at={T.jam} text="Traffic jam" size={130} rot={-6} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S4 off the wall all summer */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S4[0], S4[1]), alignItems: "center", paddingTop: 220 }}>
          <Rise delay={T.so} dist={16} style={{ fontSize: 92, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
            All summer:
          </Rise>
          <Rise delay={T.so + 6} dist={16} style={{ fontSize: 104, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>
            Stay off the wall
          </Rise>
          <div style={{ marginTop: 250 }}>
            <Pill at={T.stay} size={56} dark>Memorial Day → Labor Day</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ---------- Side view of the top (S5-S8) ---------- */}
      {f >= W2[0] && f < W2[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, W2[0], W2[1]) }}>
          <SideTop yt={yt} />
          <Note text="Drawing, not to scale" />
        </AbsoluteFill>
      ) : null}

      {/* S5 Nov 1958: last 90 ft, leans out, no cracks */}
      {f >= S5[0] && f < S5[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S5[0], S5[1]), alignItems: "center", paddingTop: 210 }}>
          <Slam delay={T.nov} style={{ fontSize: 110, lineHeight: 0.92, color: C.cream, textShadow: SH }}>
            November 1958
          </Slam>
          <div style={{ position: "absolute", left: 80, top: 790 }}>
            <Pill at={T.ninety} size={64}>Last 90 ft</Pill>
          </div>
          <div style={{ position: "absolute", left: 650, top: 760, textAlign: "left" }}>
            <Pill at={T.leaned} size={52} dark>Leans out</Pill>
          </div>
          <div style={{ position: "absolute", left: 650, top: 850, textAlign: "left" }}>
            <Pill at={T.cracks} size={52} dark>No cracks</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S6 head fake: was it over? NO */}
      {f >= S6[0] && f < S6[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S6[0], S6[1]), alignItems: "center", paddingTop: 210 }}>
          <Slam delay={T.was} style={{ fontSize: 130, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
            Was it over?
          </Slam>
          <div style={{ position: "absolute", top: 820, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.no} text="No." size={200} rot={-8} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S7 28 bolts, 14 hours */}
      {f >= S7[0] && f < S7[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S7[0], S7[1]), alignItems: "center", paddingTop: 200 }}>
          <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}>
            <div>
              <div style={{ fontSize: 190, lineHeight: 0.9, color: C.gold, textShadow: SH, fontVariantNumeric: "tabular-nums", opacity: interpolate(f, [T.bolts - 4, T.bolts], [0, 1], clamp) }}>
                {Math.floor(interpolate(f, [T.bolts, T.hours + 8], [0, 28], clamp))}
              </div>
              <div style={{ fontSize: 66, color: C.cream, textShadow: SH, opacity: interpolate(f, [T.bolts - 4, T.bolts], [0, 1], clamp) }}>bolts</div>
            </div>
            <div style={{ opacity: interpolate(f, [T.fourteen - 4, T.fourteen], [0, 1], clamp) }}>
              <div style={{ fontSize: 190, lineHeight: 0.9, color: C.gold, textShadow: SH, fontVariantNumeric: "tabular-nums" }}>
                {Math.floor(interpolate(f, [T.fourteen, T.hours + 14], [0, 14], clamp))}
              </div>
              <div style={{ fontSize: 66, color: C.cream, textShadow: SH }}>hours</div>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S8 payoff: 6 a.m., over the top */}
      {f >= S8[0] && f < S8[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S8[0], S8[1]), alignItems: "center", paddingTop: 200 }}>
          <Slam delay={T.six} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
            6 a.m.
          </Slam>
          <Rise delay={T.six + 8} dist={14} style={{ fontSize: 60, color: C.cream, textShadow: SH, letterSpacing: "0.06em" }}>
            Nov 12, 1958
          </Rise>
          <div style={{ position: "absolute", left: 620, top: 520, textAlign: "left" }}>
            <Pill at={T.warren} size={46} dark>Warren Harding</Pill>
          </div>
          <div style={{ position: "absolute", top: 500, left: 80, textAlign: "left" }}>
            {f >= T.top ? <Stamp at={T.top} text="On top!" size={84} rot={-5} color={C.gold} /> : null}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S9 40+ days of climbing, 2+ weeks early */}
      {f >= S9[0] && f < S9[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S9[0], S9[1]), alignItems: "center", paddingTop: 200, backgroundColor: `rgba(42,22,51,${interpolate(f, [S9[0], S9[0] + 10], [0, 0.94], clamp).toFixed(3)})` }}>
          <Slam delay={T.forty} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
            40+ days
          </Slam>
          <Rise delay={T.forty + 8} dist={14} style={{ fontSize: 64, color: C.cream, textShadow: SH }}>
            of climbing
          </Rise>
          <div style={{ marginTop: 34 }}>
            <Calendar at={T.and2 - 6} />
          </div>
          <div style={{ marginTop: 26 }}>
            <Pill at={T.early} size={64}>2+ weeks early</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      <CtaCard yt={yt} />
      <Captions words={yt ? ELCAP_WORDS_YT : ELCAP_WORDS} hideFrom={ctaAt} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
