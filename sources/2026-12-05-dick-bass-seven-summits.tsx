import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { Captions, PhotoScene, Pt, fr, partial } from "./story-kit";
import { BASS_WORDS } from "./bass-words";
import { CANADA, GRAT, LAND, LAND_LIGHT, MAP_H, MAP_W, PEAKS, SPHERE } from "./world-map-data";

// "Was Dick Bass really the first to climb the Seven Summits?" (calendar slot Sat Dec 5, 2026: dick-bass-seven-summits)
// STORY LOOP: the hook's question stays open to the last line; Everest turns him back (1983), head fake "Did he give up? No. He kept trying.",
// April 30, 1985 at 55 he reaches the top and finishes all seven; second head fake "Case closed? Not quite." (people didn't agree
// on the seventh peak: Kosciuszko 7,310 ft vs. Carstensz Pyramid 16,024 ft); re-hook "Who climbed that list first?" (a climber from
// Canada, 1986); payoff "On his list, yes. On the other, the Canadian was."
// Facts: American Alpine Journal 1995 "The Seven Summits" (both lists, heights), AAJ 2025 In Memoriam David Breashears,
// Sports Illustrated "Faces in the Crowd" May 27, 1985, Himalayan Database records (1983, 1985). See
// trailbrief-media/videos/2026-12/2026-12-05-dick-bass-seven-summits.facts.md.
// Map: Natural Earth 1:50m (public domain), Natural Earth projection, pre-projected in world-map-data.ts. Diagrams are code-drawn.

export const BASS_FRAMES = 1320; // 44.0 s: narration ends 39.6 s, then "Follow for more mountain stories" / YouTube "Subscribe..." clip

const T = {
  pins: fr(1900),
  tallest: fr(2800),
  y83: fr(4900),
  snow: fr(6000),
  giveUp: fr(9100),
  no: fr(9900),
  kept: fr(10500),
  apr: fr(11600),
  top: fr(14600),
  age: fr(15400),
  oldest: fr(16500),
  all7: fr(18500),
  caseClosed: fr(20600),
  notQuite: fr(21500),
  agree: fr(22100),
  aus: fr(24500),
  ft7: fr(26400),
  other: fr(28700),
  ng: fr(29800),
  ft16: fr(30800),
  twice: fr(32700),
  who: fr(34400),
  canada: fr(35900),
  y86: fr(37100),
  so: fr(38400),
  yes: fr(40600),
  no2: fr(41900),
  follow: 1200, // separate ending clip placed at 40.0 s in the mix
};

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ---------- world map with a slow camera ----------
type Cam = { cx: number; cy: number; s: number };
type Pin = {
  k: string;
  label?: string;
  sub?: string;
  at: number; // pin pops in
  labelAt?: number;
  side?: "r" | "l";
  dy?: number;
  check?: number; // gold check mark from this frame
  q?: number; // amber "?" from this frame
};

const MapScene: React.FC<{ from: number; to: number; camA: Cam; camB: Cam; centerY?: number; pins: Pin[]; canadaAt?: number; labelSize?: number; note?: string; detail?: boolean }> = ({
  from, to, camA, camB, centerY = 940, pins, canadaAt, labelSize = 30, note, detail = false,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const opacity = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  const t = ease(interpolate(f, [from, to], [0, 1], clamp));
  const cam = { cx: camA.cx + (camB.cx - camA.cx) * t, cy: camA.cy + (camB.cy - camA.cy) * t, s: camA.s + (camB.s - camA.s) * t };
  const sx = (x: number) => 540 + (x - cam.cx) * cam.s;
  const sy = (y: number) => centerY + (y - cam.cy) * cam.s;
  const canada = canadaAt === undefined ? 0 : interpolate(f, [canadaAt, canadaAt + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(540 ${centerY}) scale(${cam.s.toFixed(4)}) translate(${(-cam.cx).toFixed(2)} ${(-cam.cy).toFixed(2)})`}>
          <path d={SPHERE} fill="#341d3f" stroke="rgba(255,241,226,0.18)" strokeWidth={2 / cam.s} />
          <path d={GRAT} fill="none" stroke="rgba(255,241,226,0.07)" strokeWidth={1.2 / cam.s} />
          <path d={detail ? LAND : LAND_LIGHT} fill="#5b3a59" stroke="rgba(255,241,226,0.35)" strokeWidth={1.1 / cam.s} strokeLinejoin="round" />
          {canada > 0 ? <path d={CANADA} fill={C.gold} opacity={0.85 * canada} stroke={C.sun} strokeWidth={1.5 / cam.s} /> : null}
        </g>
      </svg>
      {pins.map((p) => {
        const [px, py] = PEAKS[p.k];
        const x = sx(px);
        const y = sy(py);
        if (f < p.at) return null;
        const s = spring({ frame: f - p.at, fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
        const lab = interpolate(f, [p.labelAt ?? p.at, (p.labelAt ?? p.at) + 8], [0, 1], clamp);
        const checked = p.check !== undefined && f >= p.check;
        const qd = p.q !== undefined && f >= p.q;
        const pinColor = qd ? C.amber : C.gold;
        return (
          <React.Fragment key={p.k}>
            <div style={{ position: "absolute", left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 16, backgroundColor: pinColor, border: `5px solid ${C.plum}`, boxShadow: "0 0 0 3px rgba(247,197,72,0.35), 0 6px 16px rgba(8,2,12,0.6)", transform: `scale(${s.toFixed(3)})` }} />
            {checked ? (
              <div style={{ position: "absolute", left: x - 24, top: y - 70, width: 48, height: 48, borderRadius: 24, backgroundColor: C.cream, color: C.plum, ...UP, fontSize: 40, lineHeight: "50px", transform: `scale(${spring({ frame: f - (p.check as number), fps, config: { damping: 10, stiffness: 260, mass: 0.5 } }).toFixed(3)})` }}>
                ✓
              </div>
            ) : null}
            {qd ? (
              <div style={{ position: "absolute", left: x - 30, top: y - 86, width: 60, height: 60, borderRadius: 30, backgroundColor: C.amber, color: C.plum, ...UP, fontSize: 52, lineHeight: "62px", transform: `scale(${spring({ frame: f - (p.q as number), fps, config: { damping: 9, stiffness: 260, mass: 0.5 } }).toFixed(3)})` }}>
                ?
              </div>
            ) : null}
            {p.label && lab > 0 ? (
              <div
                style={{
                  position: "absolute",
                  top: y - labelSize * 0.62 + (p.dy ?? 0),
                  ...(p.side === "l" ? { right: 1080 - x + 26 } : { left: x + 26 }),
                  opacity: lab,
                  fontFamily: COND,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  fontSize: labelSize,
                  lineHeight: 1.05,
                  color: C.cream,
                  textShadow: SH,
                  textAlign: p.side === "l" ? "right" : "left",
                  whiteSpace: "nowrap",
                }}
              >
                {p.label}
                {p.sub ? <div style={{ fontSize: labelSize * 0.78, color: C.gold, fontWeight: 600 }}>{p.sub}</div> : null}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 70, top: 1236, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.6)" }}>
        Map: Natural Earth (public domain){note ? ` · ${note}` : ""}
      </div>
    </AbsoluteFill>
  );
};

const WIDE: Cam = { cx: 1030, cy: 560, s: 0.5 };
const WIDE2: Cam = { cx: 1030, cy: 560, s: 0.53 };
const SEVEN = ["denali", "aconcagua", "vinson", "kilimanjaro", "elbrus", "everest", "kosciuszko"];
const LABELS: Record<string, Partial<Pin>> = {
  denali: { label: "Denali (McKinley)", side: "r" },
  aconcagua: { label: "Aconcagua", side: "r" },
  vinson: { label: "Vinson", side: "r" },
  kilimanjaro: { label: "Kilimanjaro", side: "r", dy: 4 },
  elbrus: { label: "Elbrus", side: "l", dy: -6 },
  everest: { label: "Everest", side: "r", dy: -8 },
  kosciuszko: { label: "Kosciuszko", side: "l", dy: 30 },
};

// ---------- headline block ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; sub2?: string; sub2At?: number; top?: number; color?: string }> = ({
  from, to, kicker, big, bigSize = 150, sub, subAt, sub2, sub2At, top = 290, color,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH, width: 900 }}>
          {kicker}
        </Rise>
      ) : null}
      <Slam delay={from + (kicker ? 3 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 900 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={subAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 58, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 880 }}>
          {sub}
        </Rise>
      ) : null}
      {sub2 ? (
        <Rise delay={sub2At ?? from + 12} dist={18} style={{ marginTop: 12, fontSize: 46, lineHeight: 1.1, color: C.muted, textShadow: SH, width: 860 }}>
          {sub2}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// Hook: the question is on screen from frame 0 (cover frame) and stays open until the payoff
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.tallest) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.tallest), alignItems: "center", paddingTop: 270 }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.75) 0%, rgba(20,8,26,0) 40%)" }} />
      <Slam delay={0} from={1.3} style={{ fontSize: 116, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 900 }}>
        Was Dick Bass
      </Slam>
      <Slam delay={3} from={1.3} style={{ marginTop: 6, fontSize: 90, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 900 }}>
        really first to climb
      </Slam>
      <Slam delay={6} from={1.3} style={{ marginTop: 6, fontSize: 104, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 900 }}>
        the Seven Summits?
      </Slam>
    </AbsoluteFill>
  );
};

// Falling snow over the 1983 photo (code-drawn)
const Snow: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 10, to], [1, 0], clamp));
  const flakes = Array.from({ length: 140 }, (_, i) => {
    const sp = 4 + random(`sp${i}`) * 9;
    const x0 = random(`x${i}`) * 1180 - 50;
    const y = ((random(`y${i}`) * 2100 + (f - from) * sp) % 2100) - 90;
    const x = x0 + Math.sin((f + i * 7) / 14) * 14 - (f - from) * sp * 0.35;
    const r = 2 + random(`r${i}`) * 5;
    return <circle key={i} cx={((x % 1180) + 1180) % 1180} cy={y} r={r} fill="#fff" opacity={0.35 + random(`o${i}`) * 0.5} />;
  });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920}>{flakes}</svg>
    </AbsoluteFill>
  );
};

// Head fake: question, then the answer stamped on
const Fake: React.FC<{ from: number; ansAt: number; to: number; q: string; a: string; then?: string; thenAt?: number }> = ({ from, ansAt, to, q, a, then, thenAt }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to, 5), alignItems: "center", justifyContent: "center", paddingBottom: 280 }}>
      <AbsoluteFill style={{ backgroundColor: "rgba(20,8,26,0.7)" }} />
      <Slam delay={from} style={{ fontSize: 124, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 940, opacity: f >= ansAt ? 0.4 : 1 }}>
        {q}
      </Slam>
      {f >= ansAt ? (
        <Slam delay={ansAt} from={2.4} style={{ marginTop: 10, fontSize: 210, lineHeight: 0.9, color: C.amber, textShadow: SH }}>
          {a}
        </Slam>
      ) : null}
      {then && thenAt !== undefined && f >= thenAt ? (
        <Rise delay={thenAt} dist={20} style={{ marginTop: 6, fontSize: 100, color: C.gold, textShadow: SH }}>
          {then}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Everest climb diagram (not to scale) ----------
const squash = (p: Pt): Pt => [p[0], Math.round(1240 - (1240 - p[1]) * 0.78)];
const PEAK: Pt[] = ([[40, 1240], [210, 1010], [300, 1060], [430, 870], [500, 905], [575, 700], [660, 820], [720, 790], [860, 1000], [930, 960], [1040, 1240]] as Pt[]).map(squash);
const ROUTE: Pt[] = ([[250, 1205], [330, 1150], [300, 1090], [400, 1040], [380, 975], [470, 930], [505, 860], [548, 780], [575, 712]] as Pt[]).map(squash);
const SUMMIT = squash([575, 700]);
const Climb: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const o = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  const draw = ease(interpolate(f, [T.apr, T.top], [0, 1], clamp));
  const flag = spring({ frame: f - (T.top - 2), fps, config: { damping: 10, stiffness: 220, mass: 0.6 } });
  const z = interpolate(f, [from, to], [1.0, 1.04], clamp);
  const dim = interpolate(f, [T.age - 4, T.age + 6], [1, 0.3], clamp);
  const d = PEAK.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ") + " Z";
  const snow = ([[575, 700], [660, 820], [620, 812], [590, 850], [560, 800], [530, 838], [500, 905]] as Pt[]).map(squash).map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ") + " Z";
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.5} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 65%", opacity: dim }}>
        <svg width={1080} height={1920}>
          <defs>
            <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8a6a86" />
              <stop offset="1" stopColor="#3a2142" />
            </linearGradient>
          </defs>
          <path d={d} fill="url(#rock)" stroke="rgba(255,241,226,0.45)" strokeWidth={3} strokeLinejoin="round" />
          <path d={snow} fill={C.cream} opacity={0.9} />
          <path d={partial(ROUTE, 1)} fill="none" stroke="rgba(255,241,226,0.28)" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
          {draw > 0 ? <path d={partial(ROUTE, draw)} fill="none" stroke={C.gold} strokeWidth={9} strokeDasharray="2 18" strokeLinecap="round" /> : null}
          <circle cx={ROUTE[0][0]} cy={ROUTE[0][1]} r={12} fill={C.gold} />
          {flag > 0.01 ? (
            <g transform={`translate(${SUMMIT[0]} ${SUMMIT[1]}) scale(${flag.toFixed(3)})`}>
              <rect x={-3} y={-120} width={6} height={120} fill={C.cream} />
              <path d="M3 -120 L80 -98 L3 -76 Z" fill={C.gold} />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 70, top: 1236, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.6)" }}>Diagram of Everest · not to scale</div>
    </AbsoluteFill>
  );
};

// ---------- heights to scale: Kosciuszko 7,310 ft vs. Carstensz Pyramid 16,024 ft (AAJ 1995) ----------
const Compare: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const o = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  const base = 1200;
  const max = 470;
  const hK = (7310 / 16024) * max;
  const gK = spring({ frame: f - from, fps, config: { damping: 16, stiffness: 120 } });
  const gC = spring({ frame: f - (from + 8), fps, config: { damping: 16, stiffness: 100 } });
  const tri = (cx: number, h: number, w: number) => `M${cx - w / 2} ${base} L${cx} ${base - h} L${cx + w / 2} ${base} Z`;
  const Lab: React.FC<{ x: number; y: number; big: string; name: string; place: string; color: string }> = ({ x, y, big, name, place, color }) => (
    <div style={{ position: "absolute", left: x - 230, width: 460, top: y, ...UP }}>
      <div style={{ fontSize: 76, lineHeight: 0.95, color, textShadow: SH }}>{big}</div>
      <div style={{ fontSize: 34, lineHeight: 1.05, color: C.cream, textShadow: SH }}>{name}</div>
      <div style={{ fontSize: 28, lineHeight: 1.05, color: C.muted, fontWeight: 600, textShadow: SH }}>{place}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.4} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <line x1={80} x2={1000} y1={base} y2={base} stroke="rgba(255,241,226,0.5)" strokeWidth={3} />
        <path d={tri(300, hK * gK, 330)} fill="#7a5878" stroke={C.cream} strokeWidth={3} strokeLinejoin="round" />
        <path d={tri(740, max * gC, 420)} fill={C.gold} stroke={C.sun} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <Lab x={300} y={base - hK - 168} big="7,310 ft" name="Mt. Kosciuszko" place="Australia · Bass's list" color={C.cream} />
      <Lab x={740} y={base - max - 168} big="16,024 ft" name="Carstensz Pyramid" place="New Guinea · other list" color={C.gold} />
      <div style={{ position: "absolute", left: 70, top: 1236, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.6)" }}>
        Heights to scale (American Alpine Journal, 1995) · shapes are not
      </div>
    </AbsoluteFill>
  );
};

// ---------- payoff: the two lists ----------
const Lists: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.so - 6 || f >= T.follow) return null;
  const o = Math.min(interpolate(f, [T.so - 6, T.so + 8], [0, 1], clamp), out(f, T.follow, 6));
  const Card: React.FC<{ at: number; stampAt: number; title: string; seventh: string; first: string; stamp: string; stampColor: string; top: number }> = ({ at, stampAt, title, seventh, first, stamp, stampColor, top }) => {
    if (f < at) return null;
    const s = spring({ frame: f - stampAt, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
    return (
      <Rise delay={at} dist={30} style={{ position: "absolute", left: 80, top, width: 920 }}>
        <div style={{ position: "relative", backgroundColor: "rgba(255,241,226,0.08)", border: "3px solid rgba(255,241,226,0.3)", borderRadius: 26, padding: "26px 34px 22px" }}>
          <div style={{ ...UP, textAlign: "left", fontSize: 60, lineHeight: 1, color: C.cream }}>{title}</div>
          <div style={{ ...UP, textAlign: "left", fontSize: 36, fontWeight: 600, color: C.muted, marginTop: 6 }}>{seventh}</div>
          <div style={{ ...UP, textAlign: "left", fontSize: 44, color: C.gold, marginTop: 10 }}>{first}</div>
          {f >= stampAt ? (
            <div style={{ position: "absolute", right: 30, top: 30, ...UP, fontSize: 120, lineHeight: 1, color: stampColor, textShadow: SH, transform: `rotate(-8deg) scale(${interpolate(s, [0, 1], [2.2, 1]).toFixed(3)})`, opacity: interpolate(f - stampAt, [0, 3], [0, 1], clamp) }}>
              {stamp}
            </div>
          ) : null}
        </div>
      </Rise>
    );
  };
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.35} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 290 }}>
        <Slam delay={T.so} style={{ fontSize: 110, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 900 }}>
          So was Bass first?
        </Slam>
      </AbsoluteFill>
      <Card at={T.so + 6} stampAt={T.yes} title="Bass's list" seventh="7th peak: Mt. Kosciuszko" first="First: Dick Bass, 1985" stamp="Yes" stampColor={C.gold} top={560} />
      <Card at={T.so + 12} stampAt={T.no2} title="The other list" seventh="7th peak: Carstensz Pyramid" first="First: a climber from Canada, 1986" stamp="No" stampColor={C.amber} top={880} />
    </AbsoluteFill>
  );
};

// End card: follow the page (off-niche story rule, Bryce Dec 1 / Dec 3); no site plug, the reminder link lives in the caption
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
          Independent. Not affiliated with the American Alpine Club or any park or agency.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const sevenPins = (at: number, labelAt: number | undefined, extra: (k: string, i: number) => Partial<Pin> = () => ({})): Pin[] =>
  SEVEN.map((k, i) => ({ k, at: at + i * 3, labelAt, ...LABELS[k], ...extra(k, i) }));

export const BassStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    {/* hook + "tallest on every continent": the seven pins pop as "Seven Summits" is said */}
    <MapScene from={0} to={T.y83 + 8} camA={WIDE} camB={WIDE2} centerY={985} pins={sevenPins(T.pins, T.tallest + 4)} />
    <Hook />
    <Head from={T.tallest} to={T.y83} kicker="The Seven Summits" big="The highest peak on every continent" bigSize={96} />
    {/* 1983: Everest turns him back */}
    <PhotoScene src="everest-perkins-1973.jpg" from={T.y83 - 6} to={T.apr + 8} color zoom={[1.0, 1.1]} focus="50% 30%" origin="50% 25%" tag="Everest" sub="Photo: 1973" subAt={T.y83 + 14}
      credit="Photo: Mount Everest · Dexter Perkins, 1973 (CC0)" />
    <Snow from={T.snow - 4} to={T.giveUp + 4} />
    <Head from={T.y83} to={T.giveUp} kicker="1983" big="Turned back" bigSize={160} sub="deep snow + bad weather" subAt={T.snow} />
    <Fake from={T.giveUp} ansAt={T.no} to={T.apr} q="Did he give up?" a="No." then="He kept trying." thenAt={T.kept} />
    {/* 1985: the climb to the top */}
    <Climb from={T.apr - 6} to={T.all7 + 8} />
    <Head from={T.apr} to={T.age} kicker="April 30, 1985" big="He reached the top" bigSize={130} />
    <Head from={T.age} to={T.all7} kicker="He was" big="55" bigSize={300} sub="the oldest man to climb Everest" subAt={T.oldest} sub2="back then (1985)" sub2At={T.oldest + 12} top={250} />
    {/* all seven: check marks */}
    <MapScene from={T.all7 - 6} to={T.aus + 8} camA={WIDE2} camB={WIDE} pins={sevenPins(T.all7 - 6, T.all7 - 6, (k, i) => ({ at: T.all7 - 6, check: T.all7 + 4 + i * 3, q: k === "kosciuszko" ? T.agree + 10 : undefined }))} />
    <Head from={T.all7} to={T.caseClosed} big="First to climb all 7" bigSize={130} />
    <Fake from={T.caseClosed} ansAt={T.notQuite} to={T.agree} q="Case closed?" a="Not quite." />
    <Head from={T.agree} to={T.aus} kicker="People didn't agree" big="on one of the 7" bigSize={130} />
    {/* Bass's seventh: Kosciuszko */}
    <PhotoScene src="kosciuszko-bittinger-2014.jpg" from={T.aus - 6} to={T.other + 8} color framed zoom={[1.0, 1.06]} tag="Mt. Kosciuszko" sub="Australia · 7,310 ft" subAt={T.ft7}
      credit="Photo: Mount Kosciuszko in the distance · Steve Bittinger, 2014 (CC BY 2.0)" />
    <Head from={T.aus} to={T.other} kicker="Bass's list" big="A peak in Australia" bigSize={104} top={270} />
    {/* the other list: New Guinea */}
    <MapScene
      from={T.other - 6}
      to={T.twice + 8}
      camA={{ cx: 1750, cy: 660, s: 1.8 }}
      camB={{ cx: 1750, cy: 650, s: 2.05 }}
      centerY={930}
      labelSize={44}
      detail
      note="Heights: American Alpine Journal, 1995"
      pins={[
        { k: "kosciuszko", at: T.other - 6, label: "Mt. Kosciuszko", sub: "Australia · 7,310 ft", side: "r" },
        { k: "carstensz", at: T.ng, label: "Carstensz Pyramid", sub: "New Guinea · 16,024 ft", side: "r", labelAt: T.ng + 2 },
      ]}
    />
    <Head from={T.other} to={T.twice} kicker="The other list uses" big="A peak on New Guinea" bigSize={104} top={270} />
    {/* heights to scale */}
    <Compare from={T.twice - 6} to={T.who + 8} />
    <Head from={T.twice} to={T.who} big="More than 2× as tall" bigSize={100} top={250} />
    {/* re-hook: who did that list first? */}
    <MapScene from={T.who - 6} to={T.so + 8} camA={{ cx: 560, cy: 230, s: 1.25 }} camB={{ cx: 560, cy: 220, s: 1.45 }} centerY={960} pins={[]} canadaAt={T.canada} />
    <Head from={T.who} to={T.canada} big="Who climbed that list first?" bigSize={112} top={290} />
    <Head from={T.canada} to={T.so} kicker="A climber from" big="Canada" bigSize={170} sub="1986" subAt={T.y86} top={290} />
    {/* payoff */}
    <Lists />
    <FollowCard cta={cta} />
    <Captions words={BASS_WORDS} hideFrom={T.follow} y={1290} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);

export const BASS_MAP_SIZE = [MAP_W, MAP_H];
