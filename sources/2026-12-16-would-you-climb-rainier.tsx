import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

// "Would you climb this?" #3: Mount Rainier (Wed Dec 16, 2026, 9 AM ET). Series recipe: AUTOMATION.md section M.
// Facts (read Dec 16, 2026): NPS Mount Rainier home page "Ascending to 14,410 feet above sea level", "the most glaciated peak in
// the contiguous U.S.A."; NPS climbing page "this 14,410 foot active volcano", "Reaching the summit via any route requires a
// vertical elevation gain of more than 9,000 feet", "Technical glacier-travel rope skills are also required", "You must have a
// permit to be on a glacier or above normal climbing high camps (~10,000 feet)", "Each person in your party must pay $82",
// "Each year thousands of people successfully climb"; NPS climbing fee FAQs ($82 per person per climb, 2026); USGS FAQ (most
// glacier ice in the conterminous U.S.). See trailbrief-media/videos/2026-12/2026-12-16-would-you-climb-rainier.facts.md.
// No photos: none could be fetched in this cloud run (every image host is blocked), so a code-drawn diagram carries the video
// (simplified shape, labeled "Diagram"). No route line (rule M5: a real route can't be placed on a diagram).

const T = {
  volcano: fr(2300), // "It's a volcano,"
  n14k: fr(3500), // "14,410 feet tall."
  ice: fr(6500), // "No peak in the lower 48 has more glacier ice."
  climb: fr(9600), // "To reach the top, you climb over 9,000 feet."
  n9k: fr(11200),
  rope: fr(12800), // "You need rope skills to cross the ice."
  q: fr(15200), // "So, can you just show up and climb?"
  no: fr(17600), // "No."
  permit: fr(18000), // "To step on a glacier, you need a climbing permit."
  fee: fr(20720), // "In 2026, each climber pays 82 dollars a climb." (re-recorded and spliced in; see the words file)
  n82: fr(23510),
  thousands: fr(25400), // "Thousands make it to the top every year."
  ask: fr(27600), // "So, would you?"
  yes: fr(29500), // "Yes, or no?"
  end: fr(30500),
};
export const RAINIER_WYCT_FRAMES = T.end + 45; // 1.5 s end card (rule M4)

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const fadeWin = (f: number, a: number, b: number, n = 12) => Math.min(interpolate(f, [a, a + n], [0, 1], clamp), interpolate(f, [b - n, b], [1, 0], clamp));
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };

// Diagram geometry (1080x1920). Heights: summit 14,410 ft at y=650, 0.0531 px per ft (shape simplified, not a survey).
const SUMMIT: [number, number] = [600, 650];
const yAt = (ft: number) => 650 + (14410 - ft) * 0.0531;
const CONE = "M -80 1450 C 150 1370, 330 1060, 450 830 C 505 724, 550 656, 600 650 C 650 656, 695 724, 750 830 C 870 1060, 1050 1370, 1160 1450 Z";
// Ice: one summit cap whose lower edge is lobed and uneven (glaciers reaching down the valleys), with a few rock ribs between them.
type P2 = [number, number];
const smooth = (pts: P2[]) => {
  // Catmull-Rom through the points, as cubic Bezier segments.
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1: P2 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};
const EDGE: P2[] = [
  [880, 900], [800, 945], [772, 1010], [742, 968], [712, 1050], [688, 985], [654, 1000], [630, 1120], [600, 1010],
  [566, 1030], [540, 960], [512, 1070], [482, 1000], [452, 975], [424, 1035], [396, 950], [320, 900],
];
const ICE_CAP = `M 880 600 L 880 900${smooth(EDGE)} L 320 600 Z`;
const RIBS = [
  "M 548 820 C 540 880, 530 930, 524 985 L 548 975 C 552 920, 556 870, 548 820 Z",
  "M 676 840 C 682 900, 690 940, 700 990 L 676 986 C 672 930, 670 880, 676 840 Z",
  "M 452 900 C 446 930, 440 960, 436 995 L 458 985 C 460 955, 458 925, 452 900 Z",
  "M 742 900 C 748 925, 756 950, 760 985 L 744 980 C 742 955, 740 925, 742 900 Z",
];
const ICE_ALL = [ICE_CAP];

// Slow camera over the diagram: [frame, scale, originX, originY].
const CAM: [number, number, number, number][] = [
  [0, 1.0, 600, 900],
  [T.ice - 6, 1.05, 600, 900],
  [T.ice + 14, 1.22, 600, 820],
  [T.climb - 4, 1.26, 600, 820],
  [T.climb + 16, 1.0, 600, 900],
  [T.q, 1.03, 600, 900],
  [T.permit + 14, 1.06, 600, 950],
  [T.thousands - 4, 1.08, 600, 950],
  [T.thousands + 16, 1.22, 600, 380],
  [T.ask - 4, 1.25, 600, 380],
  [T.ask + 16, 1.0, 600, 1150],
  [T.end, 1.02, 600, 1150],
];
const camAt = (f: number) => {
  const ks = CAM.map((k) => k[0]);
  return {
    s: interpolate(f, ks, CAM.map((k) => k[1]), ease),
    ox: interpolate(f, ks, CAM.map((k) => k[2]), ease),
    oy: interpolate(f, ks, CAM.map((k) => k[3]), ease),
  };
};

const Mountain: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { s, ox, oy } = camAt(f);
  const rise = spring({ frame: f, fps, config: { damping: 18, stiffness: 90, mass: 0.9 } });
  const iceGlow = interpolate(f, [T.ice, T.ice + 10, T.climb - 6, T.climb + 6], [0, 1, 1, 0], clamp);
  const iceGlow2 = interpolate(f, [T.permit, T.permit + 10, T.fee - 4, T.fee + 8], [0, 1, 1, 0], clamp);
  const dim = interpolate(f, [T.no - 2, T.no + 4, T.permit + 2, T.permit + 10], [0, 0.55, 0.55, 0], clamp);
  // Summit tag (height)
  const tagOp = fadeWin(f, T.n14k - 4, T.ice + 4, 8);
  const count = Math.round(interpolate(f, [T.n14k - 4, T.n14k + 26], [0, 14410], { ...clamp, easing: Easing.out(Easing.cubic) }));
  // 9,000+ ft bracket
  const brOp = fadeWin(f, T.n9k - 8, T.rope + 6, 8);
  const brP = interpolate(f, [T.n9k - 8, T.n9k + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const yLow = yAt(14410 - 9000);
  // ~10,000 ft permit line
  const lineOp = fadeWin(f, T.permit + 4, T.thousands + 2, 10);
  const lineP = interpolate(f, [T.permit + 4, T.permit + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const y10 = yAt(10000);
  // Summit flag
  const flag = spring({ frame: f - (T.thousands + 6), fps, config: { damping: 11, stiffness: 180, mass: 0.6 } });
  const flagOp = f >= T.thousands + 6 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #1c0f24 0%, ${C.plum} 45%, ${C.sub} 100%)` }}>
      <Topo opacity={0.45} />
      <AbsoluteFill style={{ transform: `scale(${s.toFixed(4)})`, transformOrigin: `${ox.toFixed(1)}px ${oy.toFixed(1)}px` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <clipPath id="cone">
              <path d={CONE} />
            </clipPath>
            <linearGradient id="rock" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6b4a63" />
              <stop offset="0.55" stopColor="#4a2840" />
              <stop offset="1" stopColor="#2f1a35" />
            </linearGradient>
            <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.6" stopColor="#e3ecf4" />
              <stop offset="1" stopColor="#b9cbe0" />
            </linearGradient>
          </defs>
          <g transform={`translate(0 ${((1 - rise) * 420).toFixed(1)})`}>
            {/* foothills */}
            <path d="M -40 1500 C 160 1380, 300 1400, 420 1440 C 560 1360, 760 1380, 1120 1460 L 1120 1920 L -40 1920 Z" fill="#1f1029" />
            <path d={CONE} fill="url(#rock)" />
            <g clipPath="url(#cone)">
              <path d="M 600 600 L 1120 1440 L 1120 600 Z" fill="rgba(10,4,16,0.28)" />
              {ICE_ALL.map((d, i) => (
                <path key={`g${i}`} d={d} fill="none" stroke={C.gold} strokeWidth={14} strokeLinejoin="round" opacity={Math.max(iceGlow, iceGlow2)} />
              ))}
              {ICE_ALL.map((d, i) => (
                <path key={`i${i}`} d={d} fill="url(#ice)" />
              ))}
              {RIBS.map((d, i) => (
                <path key={`r${i}`} d={d} fill="#5a3a55" />
              ))}
              <path d="M 600 600 L 1120 1440 L 1120 600 Z" fill="rgba(60,40,90,0.16)" />
            </g>
            <path d="M -40 1560 C 200 1470, 420 1500, 600 1540 C 780 1480, 940 1500, 1120 1560 L 1120 1920 L -40 1920 Z" fill="#160a1d" />
            {/* height tag */}
            <g opacity={tagOp}>
              <line x1={180} x2={1000} y1={SUMMIT[1] - 2} y2={SUMMIT[1] - 2} stroke={C.cream} strokeWidth={3} strokeDasharray="14 12" opacity={0.7} />
              <circle cx={SUMMIT[0]} cy={SUMMIT[1] - 2} r={10} fill={C.cream} stroke={C.gold} strokeWidth={4} />
            </g>
            {/* 9,000+ ft bracket on the right */}
            <g opacity={brOp}>
              <line x1={900} x2={900} y1={yLow} y2={yLow - (yLow - SUMMIT[1]) * brP} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
              <line x1={870} x2={930} y1={yLow} y2={yLow} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
              <line x1={870} x2={930} y1={SUMMIT[1]} y2={SUMMIT[1]} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={brP > 0.97 ? 1 : 0} />
              <polygon points={`900,${SUMMIT[1] - 6} 884,${SUMMIT[1] + 24} 916,${SUMMIT[1] + 24}`} fill={C.gold} opacity={brP > 0.97 ? 1 : 0} />
            </g>
            {/* ~10,000 ft line (permit) */}
            <g opacity={lineOp}>
              <line x1={90} x2={90 + 900 * lineP} y1={y10} y2={y10} stroke={C.gold} strokeWidth={6} strokeDasharray="22 14" />
            </g>
            {/* summit flag */}
            <g opacity={flagOp} transform={`translate(${SUMMIT[0]} ${SUMMIT[1] - 4}) scale(${flag.toFixed(3)})`}>
              <line x1={0} y1={0} x2={0} y2={-120} stroke={C.cream} strokeWidth={7} strokeLinecap="round" />
              <path d="M 3 -118 L 82 -96 L 3 -72 Z" fill={C.gold} />
            </g>
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#0e0613", opacity: dim }} />
      {/* labels drawn outside the camera so they stay sharp and inside the safe zone */}
      {tagOp > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, opacity: tagOp, display: "flex", justifyContent: "center" }}>
          <div style={{ ...UP, transform: "translateY(-100%)", backgroundColor: "rgba(20,8,26,0.88)", borderRadius: 16, padding: "6px 26px", fontSize: 64, color: C.gold }}>
            {count.toLocaleString("en-US")} ft
          </div>
        </div>
      ) : null}
      {brOp > 0 ? (
        <div style={{ position: "absolute", right: 170, top: (SUMMIT[1] + yLow) / 2 - 60, opacity: brOp * (brP > 0.6 ? 1 : 0), ...UP, textAlign: "right", backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 14, padding: "6px 20px" }}>
          <div style={{ fontSize: 60, color: C.gold, lineHeight: 1 }}>9,000+ ft</div>
          <div style={{ fontSize: 34, color: C.cream, fontWeight: 600 }}>of climbing</div>
        </div>
      ) : null}
      {lineOp > 0 ? (
        <div style={{ position: "absolute", left: 90, top: (() => { const { s: cs, oy: coy } = camAt(f); return coy + (y10 - coy) * cs - 78; })(), opacity: lineOp * lineP, ...UP, textAlign: "left", fontSize: 42, color: C.gold, backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 12, padding: "4px 16px" }}>
          ~10,000 ft · high camps
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// "You need rope skills to cross the ice": a roped team of three (simple icons) walking across glacier ice past cracks.
const Climber: React.FC<{ x: number; y: number; step: number }> = ({ x, y, step }) => {
  const sw = Math.sin(step) * 12;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      <line x1={-4} y1={-40} x2={-8 - sw} y2={8} stroke={C.plum} strokeWidth={14} strokeLinecap="round" />
      <line x1={4} y1={-40} x2={8 + sw} y2={8} stroke={C.plum} strokeWidth={14} strokeLinecap="round" />
      <rect x={-22} y={-112} width={44} height={78} rx={18} fill={C.plum} />
      <rect x={-30} y={-108} width={18} height={56} rx={8} fill={C.amber} />
      <circle cx={0} cy={-136} r={21} fill={C.plum} />
      <line x1={22} y1={-100} x2={40} y2={-20} stroke={C.sub} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const RopeScene: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = fadeWin(f, from, to, 12);
  const lf = f - from;
  const xs = [0, 1, 2].map((i) => interpolate(lf, [0, to - from], [300 - i * 230, 860 - i * 230]));
  const yOf = (x: number) => 1180 + Math.sin(x / 140) * 18;
  const pts = xs.map((x) => [x, yOf(x) - 70] as [number, number]);
  const rope = (a: [number, number], b: [number, number]) => `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${((a[0] + b[0]) / 2).toFixed(1)} ${(Math.max(a[1], b[1]) + 46).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  const z = interpolate(f, [from, to], [1.0, 1.06], clamp);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, #1c0f24 0%, ${C.plum} 40%, #6f6a8c 100%)` }} />
      <Topo opacity={0.35} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 70%" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="ice2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4f8fb" />
              <stop offset="1" stopColor="#b6c7da" />
            </linearGradient>
          </defs>
          <path d="M -60 980 C 200 940, 420 1000, 620 960 C 800 925, 960 950, 1140 930 L 1140 1920 L -60 1920 Z" fill="url(#ice2)" />
          {/* cracks in the ice below the team */}
          <path d="M -40 1330 L 120 1300 L 240 1345 L 380 1310 L 520 1352 L 660 1318 L 800 1360 L 940 1322 L 1120 1350 L 1120 1386 L 940 1350 L 800 1392 L 660 1352 L 520 1388 L 380 1344 L 240 1378 L 120 1334 L -40 1364 Z" fill="#2c3552" />
          <path d="M 80 1500 L 220 1476 L 330 1512 L 450 1484 L 450 1500 L 330 1530 L 220 1494 L 80 1518 Z" fill="#3a4766" />
          <path d="M 640 1560 L 760 1532 L 880 1566 L 1000 1540 L 1000 1556 L 880 1584 L 760 1550 L 640 1576 Z" fill="#3a4766" />
          {/* rope */}
          <path d={rope(pts[2], pts[1])} fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          <path d={rope(pts[1], pts[0])} fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          {xs.map((x, i) => (
            <Climber key={i} x={x} y={yOf(x)} step={lf / 3.2 + i * 1.7} />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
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

const Credit: React.FC<{ from: number; to: number; text: string }> = ({ from, to, text }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <div style={{ position: "absolute", left: 70, bottom: 120, maxWidth: 860, opacity: from === 0 ? 1 : fadeWin(f, from, to, 10), fontFamily: BODY, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: "rgba(255,241,226,0.95)", textShadow: "0 2px 8px rgba(20,8,26,1), 0 0 2px rgba(20,8,26,1)" }}>
      {text}
    </div>
  );
};

const YesNo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.yes - 8 || f >= T.end) return null;
  const a = spring({ frame: f - (T.yes - 8), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const b = spring({ frame: f - (T.yes - 2), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const pill: React.CSSProperties = { ...UP, fontSize: 96, borderRadius: 999, padding: "10px 64px", lineHeight: 1 };
  return (
    <AbsoluteFill style={{ opacity: fadeOutAt(f, T.end), flexDirection: "row", alignItems: "flex-start", justifyContent: "center", gap: 48, paddingTop: 1180 }}>
      <div style={{ ...pill, backgroundColor: C.gold, color: C.plum, transform: `scale(${a.toFixed(3)})` }}>Yes</div>
      <div style={{ ...pill, backgroundColor: C.cream, color: C.plum, transform: `scale(${b.toFixed(3)})` }}>No</div>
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
          Independent planning service. You apply yourself. Not affiliated with Recreation.gov or NPS.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const DIAGRAM = "Diagram (shape simplified) · Facts: National Park Service";

export const RainierWYCT: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Mountain />
      <RopeScene from={T.rope - 6} to={T.q + 8} />
      <Vignette />

      {/* 0: hook */}
      <Text from={0} to={T.volcano} top={300}>
        <div style={{ fontSize: 96, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 900 }}>Would you climb</div>
        <div style={{ fontSize: 138, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 900 }}>Mount Rainier?</div>
      </Text>
      <Text from={6} to={T.volcano} bottom={430}>
        <Rise delay={8} dist={14} style={{ fontSize: 44, color: C.cream, letterSpacing: "0.14em", textShadow: SH }}>
          Washington, USA
        </Rise>
      </Text>
      {/* 1: a volcano, 14,410 ft */}
      <Text from={T.volcano} to={T.ice} top={250}>
        <Slam delay={T.volcano + 2} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          A volcano
        </Slam>
      </Text>
      {/* 2: most glacier ice in the lower 48 */}
      <Text from={T.ice} to={T.climb} top={250}>
        <Slam delay={T.ice + 2} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Most glacier ice
        </Slam>
        <Rise delay={T.ice + 10} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          of any peak in the lower 48
        </Rise>
      </Text>
      {/* 3: 9,000+ ft of climbing */}
      <Text from={T.climb} to={T.rope} top={250}>
        <Rise delay={T.climb} dist={18} style={{ fontSize: 72, fontWeight: 600, letterSpacing: "0.08em", color: C.cream, textShadow: SH }}>
          To reach the top
        </Rise>
        <Slam delay={T.n9k - 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          9,000+ ft
        </Slam>
      </Text>
      {/* 4: rope skills */}
      <Text from={T.rope} to={T.q} top={250}>
        <Slam delay={T.rope + 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Rope skills
        </Slam>
        <Rise delay={T.rope + 10} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          to cross the ice
        </Rise>
      </Text>
      {/* 5: head fake */}
      <Text from={T.q} to={T.permit} top={250}>
        <Rise delay={T.q} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          Just show up
        </Rise>
        <Rise delay={T.q + 4} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          and climb?
        </Rise>
      </Text>
      <Text from={T.no} to={T.permit + 2} top={600}>
        <Slam delay={T.no} style={{ fontSize: 230, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          No.
        </Slam>
      </Text>
      {/* 6: permit */}
      <Text from={T.permit + 2} to={T.fee} top={250}>
        <Slam delay={T.permit + 2} style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Climbing permit
        </Slam>
        <Rise delay={T.permit + 8} dist={18} style={{ marginTop: 12, fontSize: 56, color: C.cream, textShadow: SH, width: 940, lineHeight: 1.05 }}>
          on any glacier or above ~10,000 ft
        </Rise>
      </Text>
      {/* 7: fee */}
      <Text from={T.fee} to={T.thousands} top={250}>
        <Rise delay={T.fee} dist={18} style={{ fontSize: 64, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          In 2026, each climber pays
        </Rise>
        <Slam delay={T.n82 - 4} style={{ fontSize: 200, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          $82
        </Slam>
        <Rise delay={T.n82 + 4} dist={18} style={{ marginTop: 6, fontSize: 52, color: C.cream, textShadow: SH }}>
          per climb
        </Rise>
      </Text>
      {/* 8: thousands make it */}
      <Text from={T.thousands} to={T.ask} top={250}>
        <Slam delay={T.thousands + 2} style={{ fontSize: 160, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Thousands
        </Slam>
        <Rise delay={T.thousands + 8} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          reach the top every year
        </Rise>
      </Text>
      {/* 9: the question */}
      <Text from={T.ask} to={T.end} top={240}>
        <Slam delay={T.ask + 2} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.ask + 10} dist={18} style={{ marginTop: 14, fontSize: 60, color: C.gold, textShadow: SH }}>
          Tell us in the comments
        </Rise>
      </Text>
      <YesNo />
      <Grain />
      <Credit from={0} to={T.end} text={DIAGRAM} />
      <EndCard />
    </AbsoluteFill>
  );
};
