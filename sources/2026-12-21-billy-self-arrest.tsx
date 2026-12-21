// "Billy slipped on steep snow" (Dec 21, 2026; Bryce: character experiment, mountain-safety video on self-arrest; hook = slip, not avalanche).
// Billy is a made-up, faceless figure drawn in code (same design as the Dec 16 "Don't be Billy" video). Simplified drawing, not a how-to.
// Facts: Mount Washington Avalanche Center (partnership incl. the USDA Forest Service) incident reports and "Proving Ground" page; see
// trailbrief-media/videos/2026-12/2026-12-21-billy-self-arrest.facts.md.
// Story loop: Billy slips -> grabs for axe -> it's on his pack (lesson 1) -> rewind, axe in hand, he stops (head fake:
// "so the axe always saves you? No.") -> icy snow, the pick can't bite -> payoff: best self-arrest is not falling + training.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Captions, fr } from "./story-kit";
import { SELFARREST_WORDS as W } from "./selfarrest-words";

const at = (i: number) => fr(W[i][1]);
const T = {
  speed: at(6), grab: at(10), strapped: at(16), lesson: at(21), again: at(35), axeHand: at(39), slips: at(43),
  brake: at(44), pick: at(51), stops: at(57), so: at(59), no: at(65), icy: at(66), rangers: at(73), best: at(81),
  dont: at(84), crampons: at(86), steps: at(91), training: at(92), practice: at(96), follow: at(106),
  end: fr(W[W.length - 1][2]) + 6,
};
export const SELFARREST_FRAMES = T.end + 48;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const SH = "0 4px 18px rgba(20,8,26,0.9)";
const RED = "#FF6B5B";
const GREEN = "#7BC67E";
const fadeIn = (f: number, a: number, n = 6) => interpolate(f, [a, a + n], [0, 1], clamp);
const fadeOut = (f: number, b: number, n = 6) => interpolate(f, [b - n, b], [1, 0], clamp);
const win = (f: number, a: number, b: number, n = 6) => Math.min(fadeIn(f, a, n), fadeOut(f, b, n));

// Slope: a straight snow line from (-80, 780) down to (1160, 1680): about 36 degrees.
const S0: [number, number] = [-80, 780];
const S1: [number, number] = [1160, 1680];
const ANG = (Math.atan2(S1[1] - S0[1], S1[0] - S0[0]) * 180) / Math.PI; // ~36
const onSlope = (p: number): [number, number] => [S0[0] + (S1[0] - S0[0]) * p, S0[1] + (S1[1] - S0[1]) * p];

const Slope: React.FC<{ icy?: number; runout?: number }> = ({ icy = 0, runout = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D9E2F0" />
        </linearGradient>
        <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFEAF7" />
          <stop offset="1" stopColor="#7FB6D6" />
        </linearGradient>
      </defs>
      {/* far ridges */}
      <path d="M0 700 L180 470 L300 560 L470 360 L640 540 L790 420 L1080 640 L1080 900 L0 900 Z" fill={C.sub} opacity={0.7} />
      <path d="M0 760 L160 620 L360 700 L560 560 L760 690 L1080 560 L1080 900 L0 900 Z" fill="#5A3450" opacity={0.6} />
      {runout > 0 ? (
        <>
          {/* practice slope with a flat, open runout at the bottom */}
          <path d={`M -80 780 L 640 1300 Q 720 1350 820 1352 L 1160 1352 L 1160 1920 L -80 1920 Z`} fill="url(#snow)" />
          <path d="M 700 1352 L 1160 1352 L 1160 1420 L 700 1420 Z" fill={GREEN} opacity={runout * 0.55} /><rect x={700} y={1340} width={440} height={24} rx={12} fill={GREEN} opacity={runout * 0.95} />
        </>
      ) : (
        <>
          <path d={`M ${S0[0]} ${S0[1]} L ${S1[0]} ${S1[1]} L 1160 1920 L -80 1920 Z`} fill="url(#snow)" />
          <path d={`M ${S0[0]} ${S0[1]} L ${S1[0]} ${S1[1]} L 1160 1920 L -80 1920 Z`} fill="url(#ice)" opacity={icy} />
          {icy > 0
            ? [0.15, 0.4, 0.62, 0.85].map((p, i) => {
                const [x, y] = onSlope(p);
                const sh = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.12 + i));
                return <line key={i} x1={x - 40} y1={y + 60} x2={x + 60} y2={y + 133} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={icy * sh} />;
              })
            : null}
        </>
      )}
    </svg>
  );
};

// The ice axe: shaft + head. Drawn pointing "up" from its spike at (0,0); length 120.
const Axe: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-120} stroke={C.plum} strokeWidth={12} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-120} stroke="#9AA7B8" strokeWidth={6} strokeLinecap="round" />
    <path d="M -34 -128 L 30 -124 L 44 -112 L 26 -116 L -34 -114 Z" fill="#C7D0DC" stroke={C.plum} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// Billy, faceless. pose: walk (upright, optional axe in hand), lie (on back along the slope), arrest (front down, axe under chest).
const Billy: React.FC<{ x: number; y: number; pose: "walk" | "lie" | "arrest"; s?: number; axeOnPack?: boolean; axeInHand?: boolean; reach?: number; wob?: number }> = ({
  x,
  y,
  pose,
  s = 1.3,
  axeOnPack = false,
  axeInHand = false,
  reach = 0,
  wob = 0,
}) => {
  const f = useCurrentFrame();
  const line = C.plum;
  const walk = pose === "walk";
  const ph = walk ? Math.sin(f * 0.35) : 0;
  const rot = pose === "walk" ? 0 : ANG - 90 + Math.sin(f * 0.9) * wob; // lying along the slope, head uphill
  const flip = pose === "arrest" ? -1 : 1; // front toward the snow
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s}) translate(0 ${walk ? -300 : -70})`}>
        {/* legs */}
        <line x1={-12} y1={200} x2={-12 + ph * 22} y2={290} stroke={line} strokeWidth={30} strokeLinecap="round" />
        <line x1={12} y1={200} x2={12 - ph * 22} y2={290} stroke={line} strokeWidth={30} strokeLinecap="round" />
        <line x1={-12} y1={200} x2={-12 + ph * 22} y2={290} stroke={C.cream} strokeWidth={20} strokeLinecap="round" />
        <line x1={12} y1={200} x2={12 - ph * 22} y2={290} stroke={C.cream} strokeWidth={20} strokeLinecap="round" />
        <ellipse cx={-6 + ph * 22} cy={296} rx={22} ry={11} fill={C.sub} stroke={line} strokeWidth={5} />
        <ellipse cx={18 - ph * 22} cy={296} rx={22} ry={11} fill={C.sub} stroke={line} strokeWidth={5} />
        {/* backpack (+ axe strapped on it) */}
        {axeOnPack ? <Axe x={-38} y={210} rot={0} s={1.05} /> : null}
        <rect x={-62} y={92} width={50} height={104} rx={16} fill={C.amber} stroke={line} strokeWidth={6} />
        <rect x={-58} y={80} width={40} height={22} rx={8} fill={C.sub} stroke={line} strokeWidth={5} />
        {axeOnPack ? <rect x={-66} y={140} width={58} height={12} rx={5} fill={C.sub} stroke={line} strokeWidth={3} /> : null}
        {/* body */}
        <rect x={-30} y={86} width={62} height={124} rx={26} fill={C.gold} stroke={line} strokeWidth={6} />
        {/* arm (reaches back toward the pack when reach > 0) */}
        {(() => {
          const ex = 34 - ph * 12 - reach * 90;
          const ey = 182 - reach * 70;
          return (
            <>
              <line x1={20} y1={110} x2={ex} y2={ey} stroke={line} strokeWidth={24} strokeLinecap="round" />
              <line x1={20} y1={110} x2={ex} y2={ey} stroke={C.gold} strokeWidth={14} strokeLinecap="round" />
              {axeInHand && pose === "walk" ? <Axe x={ex + 6} y={ey + 60} rot={0} /> : null}
              {pose === "arrest" ? <Axe x={56} y={150} rot={-100} s={1.1} /> : null}
            </>
          );
        })()}
        {/* head: plain, faceless, with cap */}
        <circle cx={2} cy={46} r={36} fill={C.cream} stroke={line} strokeWidth={6} />
        <path d="M -34 40 Q 2 -6 38 40 Z" fill={C.amber} stroke={line} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 30 38 L 62 42" stroke={line} strokeWidth={8} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// Speed lines trailing up-slope behind a sliding Billy
const SpeedLines: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  const ux = Math.cos((ANG * Math.PI) / 180), uy = Math.sin((ANG * Math.PI) / 180);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {[0, 1, 2, 3].map((i) => {
        const off = (i - 1.5) * 36;
        const len = (120 + ((f * 13 + i * 40) % 80)) * k;
        const bx = x - ux * 90 - uy * off, by = y - uy * 90 + ux * off - 40;
        return <line key={i} x1={bx} y1={by} x2={bx - ux * len} y2={by - uy * len} stroke={C.sub} strokeWidth={8} strokeLinecap="round" opacity={0.55 * k} />;
      })}
    </svg>
  );
};

// Snow spray / sparks at a point
const Spray: React.FC<{ x: number; y: number; k: number; spark?: boolean }> = ({ x, y, k, spark }) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (-150 + i * 14 + Math.sin(f * 0.7 + i) * 8) * (Math.PI / 180);
        const r = (30 + ((f * 9 + i * 23) % 60)) * k;
        return spark ? (
          <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke="#FFE7A8" strokeWidth={5} strokeLinecap="round" opacity={k} />
        ) : (
          <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={9 * k} fill="#FFFFFF" stroke="#C9D3E2" strokeWidth={2} opacity={k} />
        );
      })}
    </svg>
  );
};

const Head: React.FC<{ from: number; to: number; big: string; sub?: string; color?: string; top?: number; size?: number }> = ({ from, to, big, sub, color = C.cream, top = 250, size = 120 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: top, opacity: fadeOut(f, to, 4) }}>
      <Slam delay={from} style={{ fontSize: size, lineHeight: 0.92, color, textShadow: SH, width: 980 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={from + 6} dist={14} style={{ marginTop: 14, fontSize: 56, color: C.cream, textShadow: SH, width: 960, lineHeight: 1.05 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

const Tag: React.FC<{ from: number; to: number; text: string; top?: number }> = ({ from, to, text, top = 140 }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: top, opacity: win(f, from, to, 5) }}>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.cream, backgroundColor: "rgba(20,8,26,0.75)", borderRadius: 999, padding: "8px 24px" }}>{text}</div>
    </AbsoluteFill>
  );
};

// Zoom inset: the axe strapped on the pack, red X
const PackInset: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.strapped || f >= T.lesson) return null;
  const s = spring({ frame: f - T.strapped, fps, config: { damping: 12, stiffness: 200, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 560, opacity: fadeOut(f, T.lesson, 5) }}>
      <div style={{ width: 420, height: 420, borderRadius: 999, border: `8px solid ${RED}`, backgroundColor: "#2A1633", overflow: "hidden", position: "relative", transform: `scale(${s.toFixed(3)})` }}>
        <svg width={420} height={420} viewBox="-120 30 240 240">
          <Axe x={-38} y={210} rot={0} s={1.05} />
          <rect x={-62} y={92} width={50} height={104} rx={16} fill={C.amber} stroke={C.plum} strokeWidth={6} />
          <rect x={-66} y={140} width={58} height={12} rx={5} fill={C.sub} stroke={C.plum} strokeWidth={3} />
          <rect x={-30} y={86} width={62} height={124} rx={26} fill={C.gold} stroke={C.plum} strokeWidth={6} />
          <line x1={-90} y1={60} x2={90} y2={240} stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={interpolate(f, [T.strapped + 8, T.strapped + 12], [0, 1], clamp)} />
          <line x1={90} y1={60} x2={-90} y2={240} stroke={RED} strokeWidth={14} strokeLinecap="round" opacity={interpolate(f, [T.strapped + 10, T.strapped + 14], [0, 1], clamp)} />
        </svg>
      </div>
      <div style={{ ...UP, marginTop: 18, fontSize: 54, color: RED, textShadow: SH }}>Strapped to his pack</div>
    </AbsoluteFill>
  );
};

const Rewind: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.again || f >= T.axeHand) return null;
  const k = win(f, T.again, T.axeHand, 4);
  return (
    <AbsoluteFill style={{ opacity: k }}>
      <AbsoluteFill style={{ backgroundColor: "rgba(20,8,26,0.35)" }} />
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, width: 1080, top: ((f * 37 + i * 290) % 1920), height: 10, backgroundColor: "rgba(255,241,226,0.35)" }} />
      ))}
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 260 }}>
        <div style={{ fontSize: 120, color: C.gold, textShadow: SH }}>◀◀ Rewind</div>
        <div style={{ fontSize: 60, color: C.cream, textShadow: SH, marginTop: 10 }}>Let's try that again</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.crampons - 4 || f >= T.training) return null;
  const items: [number, string][] = [
    [T.crampons, "Crampons"],
    [T.crampons + Math.round((T.steps - T.crampons) * 0.45), "Axe in hand"],
    [T.steps - 4, "Careful steps"],
  ];
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 640, opacity: fadeOut(f, T.training, 5) }}>
      <div style={{ backgroundColor: "rgba(20,8,26,0.82)", borderRadius: 34, padding: "30px 50px", border: `3px solid ${C.gold}55` }}>
        {items.map(([a, label]) => {
          const s = spring({ frame: f - a, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
          return (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 28, padding: "14px 0", opacity: f >= a ? 1 : 0.25 }}>
              <div style={{ width: 86, height: 86, borderRadius: 20, border: `6px solid ${GREEN}`, display: "flex", alignItems: "center", justifyContent: "center", ...UP, fontSize: 70, color: GREEN, lineHeight: 1 }}>
                <span style={{ transform: `scale(${(f >= a ? s : 0).toFixed(3)})` }}>✓</span>
              </div>
              <div style={{ ...UP, fontSize: 84, color: C.cream, textAlign: "left" }}>{label}</div>
            </div>
          );
        })}
      </div>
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
        <Rise delay={T.end + 6} dist={10} style={{ marginTop: 22, fontSize: 50, color: C.cream, letterSpacing: "0.04em" }}>
          Free 2027 Permit Cheat Sheet
        </Rise>
        <Rise delay={T.end + 8} dist={10} style={{ marginTop: 34, fontFamily: BODY, fontWeight: 500, fontSize: 26, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 860 }}>
          Billy is made up. General safety info, not instruction: get trained in person. Source: Mount Washington Avalanche Center (a partnership that includes the U.S. Forest Service). Not affiliated.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BillySelfArrest: React.FC = () => {
  const f = useCurrentFrame();
  // ---- Billy's position/pose per scene ----
  let billy: React.ReactNode = null;
  let lines: React.ReactNode = null;
  let spray: React.ReactNode = null;
  const icy = interpolate(f, [T.icy - 6, T.icy + 6], [0, 1], clamp) * (f < T.best ? 1 : 0);
  if (f < T.lesson) {
    // S1: sliding on his back, speeding up; reaches for the axe on his pack
    const p = interpolate(f, [0, T.lesson], [0.12, 0.62], { ...clamp, easing: (t) => t * t * 0.6 + t * 0.4 });
    const [x, y] = onSlope(p);
    const reach = interpolate(f, [T.grab, T.grab + 8, T.strapped + 10, T.strapped + 18], [0, 1, 1, 0.3], clamp);
    billy = <Billy x={x} y={y} pose="lie" axeOnPack reach={reach} wob={2} />;
    lines = <SpeedLines x={x} y={y} k={interpolate(f, [0, T.speed + 10], [0.4, 1], clamp)} />;
  } else if (f < T.again) {
    // S2: lesson 1: Billy walking up with the axe in hand
    const [x, y] = onSlope(interpolate(f, [T.lesson, T.again], [0.42, 0.34], clamp));
    billy = <Billy x={x} y={y + 6} pose="walk" axeInHand />;
  } else if (f < T.axeHand) {
    // rewind: Billy slides back up-slope
    const [x, y] = onSlope(interpolate(f, [T.again, T.axeHand], [0.62, 0.22], clamp));
    billy = <Billy x={x} y={y} pose="lie" />;
  } else if (f < T.slips) {
    const [x, y] = onSlope(interpolate(f, [T.axeHand, T.slips], [0.22, 0.26], clamp));
    billy = <Billy x={x} y={y + 6} pose="walk" axeInHand />;
  } else if (f < T.so) {
    // slips, then brakes with the axe and stops
    const p = interpolate(f, [T.slips, T.brake, T.pick, T.stops], [0.26, 0.34, 0.43, 0.46], { ...clamp, easing: (t) => 1 - (1 - t) * (1 - t) });
    const [x, y] = onSlope(p);
    const arrest = f >= T.brake;
    billy = <Billy x={x} y={y} pose={arrest ? "arrest" : "lie"} wob={f < T.stops ? 1.5 : 0} />;
    lines = <SpeedLines x={x} y={y} k={interpolate(f, [T.slips, T.brake, T.stops], [0.8, 0.8, 0], clamp)} />;
    const ux = Math.cos((ANG * Math.PI) / 180), uy = Math.sin((ANG * Math.PI) / 180);
    spray = <Spray x={x + ux * 30} y={y + uy * 30 - 6} k={interpolate(f, [T.brake + 4, T.pick, T.stops, T.stops + 6], [0.4, 1, 0.6, 0], clamp)} />;
  } else if (f < T.best) {
    // head fake: on icy snow the pick skates; he keeps sliding
    const p = interpolate(f, [T.so, T.icy, T.best], [0.46, 0.46, 0.86], { ...clamp, easing: (t) => t * t });
    const [x, y] = onSlope(p);
    billy = <Billy x={x} y={y} pose={f >= T.icy ? "arrest" : "arrest"} wob={f >= T.icy ? 3 : 0} />;
    lines = <SpeedLines x={x} y={y} k={interpolate(f, [T.icy, T.icy + 20], [0, 1], clamp)} />;
    const ux = Math.cos((ANG * Math.PI) / 180), uy = Math.sin((ANG * Math.PI) / 180);
    spray = <Spray x={x + ux * 30} y={y + uy * 30 - 6} k={interpolate(f, [T.icy + 4, T.icy + 10], [0, 0.9], clamp)} spark />;
  } else if (f < T.training) {
    // best self-arrest: don't fall: Billy walking carefully, axe in hand
    const [x, y] = onSlope(interpolate(f, [T.best, T.training], [0.3, 0.36], clamp));
    billy = <Billy x={x} y={y + 6} pose="walk" axeInHand />;
  } else if (f < T.follow) {
    // practice slope with a safe runout
    const p = interpolate(f, [T.practice, T.follow], [0.2, 0.5], clamp);
    const [x, y] = onSlope(p);
    billy = <Billy x={x} y={y} pose="arrest" s={1.05} />;
  } else {
    const [x, y] = onSlope(0.34);
    billy = <Billy x={x} y={y + 6} pose="walk" axeInHand />;
  }
  const runout = f >= T.training && f < T.follow ? interpolate(f, [T.practice, T.practice + 10], [0, 1], clamp) : 0;
  const shake = f >= T.slips && f < T.stops ? Math.sin(f * 2.1) * 5 : f >= T.icy && f < T.best ? Math.sin(f * 2.3) * 4 : 0;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${C.sub} 55%, #6B3D5C 100%)` }}>
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
        <Slope icy={icy} runout={f >= T.training && f < T.follow ? Math.max(runout, 0.001) : 0} />
        {lines}
        {billy}
        {spray}
      </AbsoluteFill>
      <Rewind />
      <PackInset />

      {/* Headlines */}
      <Head from={0} to={T.grab} big="Billy just slipped" sub="on steep snow… and he's speeding up" />
      <Head from={T.grab} to={T.strapped} big="He grabs for" sub="his ice axe…" />
      <Head from={T.lesson} to={T.again} big="Lesson 1" sub="Axe in your hand before it gets steep and icy" color={C.gold} size={150} />
      <Head from={T.axeHand} to={T.brake} big="Axe in hand" sub="Billy slips…" />
      <Head from={T.brake} to={T.stops} big="Axe = brake" sub="The pick bites into the snow" color={C.gold} />
      <Head from={T.stops} to={T.so} big="He stops ✓" color={GREEN} size={150} />
      <Head from={T.so} to={T.no} big="So the axe" sub="always saves you?" />
      <Head from={T.no} to={T.icy} big="No." color={RED} size={240} />
      <Head from={T.icy} to={T.rangers} big="Icy snow" sub="The pick can't bite" color="#9FD3F0" />
      <Head from={T.rangers} to={T.best} big="Unlikely to work" sub="Self-arrest on icy slopes · Mount Washington Avalanche Center" color={RED} size={130} />
      <Head from={T.best} to={T.crampons} big="Best self-arrest?" sub="Don't fall." color={C.gold} />
      <Head from={T.crampons} to={T.training} big="Don't fall" color={C.gold} top={330} />
      <Head from={T.training} to={T.follow} big="Get proper training" sub="Practice on a slope with a safe place to stop" color={C.gold} size={104} />
      <Head from={T.follow} to={T.end} big="Follow" sub="so Billy learns the next lesson" color={C.gold} size={150} />
      <Checklist />
      <Tag from={T.practice + 6} to={T.follow} text="Flat, open runout: a safe place to stop" top={1520} />

      <Tag from={0} to={T.lesson} text="Billy is made up · simplified drawing, not a how-to" top={150} />
      <Vignette />
      <Grain />
      <Captions words={W} hideFrom={T.end - 6} y={1395} />
      <EndCard />
    </AbsoluteFill>
  );
};
