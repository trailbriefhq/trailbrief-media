import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { Captions, PhotoScene, fr } from "./story-kit";
import { TerrainShot } from "./TerrainShot";
import { DENALI_WORDS } from "./denali-words";
import { AKV, NA } from "./denali-map-data";

// "Denali or Mount McKinley?" (calendar slot Sat Dec 12, 2026: denali-name)
// STORY LOOP: the hook's question ("which name is it?") stays open to the last line. Native name "the tall one" -> 1896 a man looking
// for gold names it for William McKinley (running for president, never set foot in Alaska) -> 1913 Walter Harper, an Alaska Native,
// first on top -> 1975 Alaska asks for Denali, Ohio lawmakers block it 40 years -> 2015 changed to Denali -> head fake "Case closed? No."
// -> 2025 President's order changes it back -> payoff: official U.S. name Mount McKinley, the park around it still Denali.
// Facts: NPS Denali "Mountain Name Origins", NPS 1913 climb account, DOI 2015 press release, USGS 2015 story, Executive Order 14172,
// Secretary's Order 3424, CRS IF12881 (Sept 15, 2026). See trailbrief-media/videos/2026-12/2026-12-12-denali-name.facts.md.
// Maps: us-atlas (U.S. Census Bureau) + world-atlas (Natural Earth), public domain, projected in denali-map-data.ts. Diagrams code-drawn.

const R = (ms: number) => fr(ms); // raw ms of the final edit (take 3, "finally" cut at 34.1 s, take 2 from "Today," on)
const T = {
  flipped: R(1900),
  tallest: R(4800),
  native: R(6700),
  tallOne: R(8200),
  denali: R(9100),
  so: R(11400),
  y1896: R(13000),
  gold: R(14400),
  william: R(16000),
  running: R(17200),
  never: R(18400),
  y1913: R(20400),
  harper: R(22800),
  native2: R(23900),
  y1975: R(25600),
  asked: R(27100),
  lawmakers: R(28400),
  blocked: R(30700),
  forty: R(31400),
  y2015: R(32800),
  d2015: R(34670),
  caseClosed: R(35370),
  no: R(36270),
  y2025: R(36970),
  president: R(38070),
  back: R(38870),
  today: R(40150),
  mtMcK: R(42050),
  park: R(43050),
  follow: R(44650) + 6,
};
export const DENALI_NAME_FRAMES = T.follow + 77; // "Follow for more mountain stories" (1.74 s) + hold
export const DENALI_NAME_FRAMES_YT = T.follow + 98; // "Subscribe to Trailbrief for more mountain stories" (2.72 s) + hold

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);
const fadeIO = (f: number, from: number, to: number, n = 15) => Math.min(interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const CREDIT: React.CSSProperties = { position: "absolute", left: 70, top: 1236, fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "rgba(255,241,226,0.66)" };

// ---------- headline block ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; top?: number; color?: string; scrim?: boolean }> = ({
  from, to, kicker, big, bigSize = 140, sub, subAt, top = 260, color, scrim = false,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {scrim ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.35) 30%, rgba(20,8,26,0) 45%)" }} /> : null}
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH, width: 920 }}>
          {kicker}
        </Rise>
      ) : null}
      <Slam delay={from + (kicker ? 3 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 920 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={subAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 58, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 900 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// Hook over the whole mountain: text sits below the summit (Bryce, Dec 9: never cover the peak)
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.tallest) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.tallest), alignItems: "center", paddingTop: 640 }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0) 26%, rgba(20,8,26,0.55) 40%, rgba(20,8,26,0.55) 62%, rgba(20,8,26,0) 75%)" }} />
      <Slam delay={0} from={1.3} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 940 }}>
        Denali
      </Slam>
      <Slam delay={3} from={1.3} style={{ marginTop: 2, fontSize: 64, lineHeight: 1, color: C.cream, textShadow: SH }}>
        or
      </Slam>
      <Slam delay={6} from={1.3} style={{ marginTop: 4, fontSize: 124, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 940 }}>
        Mount McKinley?
      </Slam>
      {f >= T.flipped ? (
        <Rise delay={T.flipped} dist={18} style={{ marginTop: 22, fontSize: 56, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 900, backgroundColor: "rgba(20,8,26,0.6)", padding: "8px 22px 4px", borderRadius: 12 }}>
          Its official U.S. name flipped twice in 10 years
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- maps (screen-space paths from denali-map-data.ts) ----------
type View = { land: string; borders: string; states: string | null; ak: string; oh: string | null; denali: number[]; ohio: number[]; akc: number[] };
const Pin: React.FC<{ x: number; y: number; at: number; color?: string }> = ({ x, y, at, color = C.gold }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 11, stiffness: 260, mass: 0.5 } });
  return <div style={{ position: "absolute", left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, backgroundColor: color, border: `6px solid ${C.plum}`, boxShadow: "0 0 0 4px rgba(247,197,72,0.35), 0 6px 16px rgba(8,2,12,0.6)", transform: `scale(${s.toFixed(3)})` }} />;
};
const Label: React.FC<{ x: number; y: number; at: number; text: string; sub?: string; side?: "l" | "r"; size?: number; color?: string }> = ({ x, y, at, text, sub, side = "r", size = 46, color = C.cream }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const o = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: y - size * 0.6, ...(side === "l" ? { right: 1080 - x + 30, textAlign: "right" } : { left: x + 30, textAlign: "left" }), opacity: o, fontFamily: COND, fontWeight: 700, textTransform: "uppercase", fontSize: size, lineHeight: 1.02, color, textShadow: SH, whiteSpace: "nowrap" }}>
      {text}
      {sub ? <div style={{ fontSize: size * 0.72, color: C.gold, fontWeight: 600 }}>{sub}</div> : null}
    </div>
  );
};
const MapBase: React.FC<{ v: View; from: number; to: number; zoom?: [number, number]; origin?: string; akAt?: number; ohAt?: number; children?: React.ReactNode }> = ({ v, from, to, zoom = [1, 1.04], origin = "50% 50%", akAt, ohAt, children }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const z = interpolate(f, [from, to], zoom, clamp);
  const ak = akAt === undefined ? 0 : interpolate(f, [akAt, akAt + 10], [0, 1], clamp);
  const oh = ohAt === undefined ? 0 : interpolate(f, [ohAt, ohAt + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fadeIO(f, from, to) }}>
      <AbsoluteFill style={{ backgroundColor: "#241230" }} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: origin }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={v.land} fill="#5b3a59" stroke="rgba(255,241,226,0.35)" strokeWidth={1.4} strokeLinejoin="round" />
          <path d={v.borders} fill="none" stroke="rgba(255,241,226,0.3)" strokeWidth={1.4} />
          <path d={v.states ?? ""} fill="none" stroke="rgba(255,241,226,0.14)" strokeWidth={1.1} />
          <path d={v.ak} fill={C.gold} opacity={0.22 + 0.55 * ak} stroke={C.sun} strokeWidth={2} strokeOpacity={ak} />
          {ohAt !== undefined && v.oh ? <path d={v.oh} fill={C.amber} opacity={0.9 * oh} stroke={C.sun} strokeWidth={2} strokeOpacity={oh} /> : null}
        </svg>
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.85) 0%, rgba(20,8,26,0) 24%, rgba(20,8,26,0) 72%, rgba(20,8,26,0.7) 100%)" }} />
      <div style={CREDIT}>Map: U.S. Census Bureau, Natural Earth (public domain)</div>
    </AbsoluteFill>
  );
};

// "Native people up north called it 'the tall one'": a soft band over the north side of the mountain
const NorthSide: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const o = interpolate(f, [at, at + 12], [0, 1], clamp);
  const [x, y] = AKV.denali;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
      <defs>
        <radialGradient id="north" cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor={C.sun} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.sun} stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`M${x - 330} ${y - 10} A 330 330 0 0 1 ${x + 330} ${y - 10} Z`} fill="url(#north)" />
      <path d={`M${x} ${y - 40} L${x} ${y - 250}`} stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${x - 22} ${y - 222} L${x} ${y - 256} L${x + 22} ${y - 222}`} fill="none" stroke={C.cream} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <text x={x + 26} y={y - 200} fill={C.cream} fontFamily={COND} fontWeight={700} fontSize={40} style={{ textTransform: "uppercase" }}>
        NORTH SIDE
      </text>
    </svg>
  );
};

// Ohio -> Alaska: "never set foot in Alaska"
const Never: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const [ox, oy] = NA.ohio;
  const [ax, ay] = NA.akc;
  const t = interpolate(f, [at, at + 16], [0, 1], clamp);
  const mx = (ox + ax) / 2;
  const my = Math.min(oy, ay) - 220;
  const d = `M${ox} ${oy} Q${mx} ${my} ${ax} ${ay}`;
  const x = spring({ frame: f - (at + 14), fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const cx = 0.25 * ox + 0.5 * mx + 0.25 * ax;
  const cy = 0.25 * oy + 0.5 * my + 0.25 * ay;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={d} fill="none" stroke={C.cream} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${t} 1` }} opacity={0.9} />
      </svg>
      {f >= at + 14 ? (
        <div style={{ position: "absolute", left: cx - 60, top: cy - 60, width: 120, height: 120, borderRadius: 60, backgroundColor: C.amber, color: C.plum, ...UP, fontSize: 104, lineHeight: "124px", transform: `scale(${x.toFixed(3)})`, boxShadow: "0 8px 24px rgba(8,2,12,0.6)" }}>
          ✕
        </div>
      ) : null}
    </>
  );
};

// ---------- the name sign (flips between names) ----------
const NameSign: React.FC<{ from: number; to: number; first: string; second: string; flipAt: number; stamp: string; stampAt: number; stampSub?: string; dim?: [number, number] }> = ({ from, to, first, second, flipAt, stamp, stampAt, stampSub, dim }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const flip = interpolate(f, [flipAt, flipAt + 10], [0, 1], clamp);
  const angle = flip < 0.5 ? flip * 180 : (flip - 1) * 180;
  const name = flip < 0.5 ? first : second;
  const st = spring({ frame: f - stampAt, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const dimO = dim ? interpolate(f, [dim[0], dim[0] + 5, dim[1] - 5, dim[1]], [1, 0.35, 0.35, 1], clamp) : 1;
  const z = interpolate(f, [from, to], [1, 1.05], clamp);
  return (
    <AbsoluteFill style={{ opacity: fadeIO(f, from, to) }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }} />
      <Topo opacity={0.45} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 560, transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 35%", opacity: dimO }}>
        <div style={{ position: "relative", perspective: 1400 }}>
          {/* posts */}
          <div style={{ position: "absolute", left: 150, top: 200, width: 34, height: 150, backgroundColor: "#4a2c3a", borderRadius: 6 }} />
          <div style={{ position: "absolute", right: 150, top: 200, width: 34, height: 150, backgroundColor: "#4a2c3a", borderRadius: 6 }} />
          <div style={{ position: "relative", width: 900, height: 300, borderRadius: 26, backgroundColor: "#5e3a3f", border: `8px solid ${C.gold}`, boxShadow: "0 30px 70px rgba(8,2,12,0.6)", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateX(${angle.toFixed(1)}deg)` }}>
            <div style={{ position: "absolute", inset: 14, border: "3px solid rgba(255,231,168,0.35)", borderRadius: 16 }} />
            <div style={{ ...UP, fontSize: name.length > 8 ? 120 : 170, lineHeight: 1, color: C.cream, letterSpacing: "0.04em", textShadow: "0 3px 0 rgba(20,8,26,0.5)" }}>{name}</div>
          </div>
        </div>
      </AbsoluteFill>
      {f >= stampAt ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 900, ...UP, opacity: interpolate(f - stampAt, [0, 3], [0, 1], clamp) * dimO }}>
          <div style={{ display: "inline-block", fontSize: 130, lineHeight: 1, color: C.gold, textShadow: SH, transform: `rotate(-5deg) scale(${interpolate(st, [0, 1], [2.2, 1]).toFixed(3)})` }}>{stamp}</div>
          {stampSub ? <div style={{ marginTop: 6, fontSize: 50, color: C.cream, textShadow: SH }}>{stampSub}</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Head fake: question, then the answer stamped on
const Fake: React.FC<{ from: number; ansAt: number; to: number; q: string; a: string }> = ({ from, ansAt, to, q, a }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to, 5), alignItems: "center", justifyContent: "center", paddingBottom: 280 }}>
      <AbsoluteFill style={{ backgroundColor: "rgba(20,8,26,0.62)" }} />
      <Slam delay={from} style={{ fontSize: 130, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 940, opacity: f >= ansAt ? 0.4 : 1 }}>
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

// "40 years" counter, 1975 -> 2015
const Counter: React.FC<{ at: number; to: number }> = ({ at, to }) => {
  const f = useCurrentFrame();
  if (f < at || f >= to) return null;
  const n = Math.round(interpolate(f, [at, at + 14], [0, 40], clamp));
  return (
    <div style={{ position: "absolute", left: 500, top: 540, ...UP, opacity: out(f, to) }}>
      <Rise delay={at} dist={20} style={{ display: "inline-block", backgroundColor: "rgba(20,8,26,0.78)", borderRadius: 20, padding: "10px 34px 4px" }}>
        <span style={{ fontSize: 118, color: C.gold, textShadow: SH }}>{n} years</span>
        <div style={{ fontSize: 40, color: C.muted, fontWeight: 600, marginTop: -4 }}>1975 → 2015</div>
      </Rise>
    </div>
  );
};

// "Blocked" stamp on Ohio
const Blocked: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 10, stiffness: 240, mass: 0.6 } });
  const [x, y] = NA.ohio;
  return (
    <div style={{ position: "absolute", left: x - 330, top: y - 210, width: 380, ...UP, fontSize: 96, color: C.amber, textShadow: SH, transform: `rotate(-8deg) scale(${interpolate(s, [0, 1], [2.2, 1]).toFixed(3)})`, opacity: interpolate(f - at, [0, 3], [0, 1], clamp) }}>
      Blocked
    </div>
  );
};

// Alaska speech bubble: "Make it Denali"
const Ask: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const [x, y] = NA.denali;
  return (
    <div style={{ position: "absolute", left: x - 40, top: y - 250, transform: `scale(${s.toFixed(3)})`, transformOrigin: "20% 100%" }}>
      <div style={{ position: "relative", backgroundColor: C.cream, color: C.plum, borderRadius: 26, padding: "16px 30px 10px", ...UP, fontSize: 66, lineHeight: 1 }}>
        Call it Denali
        <div style={{ position: "absolute", left: 50, bottom: -30, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `32px solid ${C.cream}` }} />
      </div>
    </div>
  );
};

// ---------- payoff: the whole mountain (NPS photo, Wonder Lake in Denali National Park) plus the two answers ----------
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.today - 6;
  if (f < from || f >= T.follow) return null;
  const o = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), out(f, T.follow, 6));
  const z = interpolate(f, [from, T.follow], [1.0, 1.06], clamp);
  const Card: React.FC<{ at: number; top: number; label: string; name: string; note: string; color: string }> = ({ at, top, label, name, note, color }) =>
    f < at ? null : (
      <Rise delay={at} dist={28} style={{ position: "absolute", left: 90, top, width: 900 }}>
        <div style={{ backgroundColor: "rgba(20,8,26,0.86)", border: `3px solid ${color}`, borderRadius: 24, padding: "16px 30px 12px" }}>
          <div style={{ ...UP, textAlign: "left", fontSize: 36, fontWeight: 600, color: C.muted, letterSpacing: "0.08em" }}>{label}</div>
          <div style={{ ...UP, textAlign: "left", fontSize: 80, lineHeight: 0.98, color }}>{name}</div>
          <div style={{ ...UP, textAlign: "left", fontSize: 34, fontWeight: 600, color: C.cream }}>{note}</div>
        </div>
      </Rise>
    );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }}>
        <Img src={staticFile("library/denali-mesner-2017.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.45)", transform: "scale(1.2)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 190, width: 840, padding: "12px 12px 0", backgroundColor: C.cream, boxShadow: "0 30px 80px rgba(8,2,12,0.6)", transform: "rotate(-1.2deg)" }}>
        <div style={{ width: 816, height: 470, overflow: "hidden" }}>
          <Img src={staticFile("library/denali-mesner-2017.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 2%", transform: `scale(${z.toFixed(4)})`, transformOrigin: "56% 20%", filter: "saturate(1.05) contrast(1.04)" }} />
        </div>
        <div style={{ padding: "6px 4px 8px", fontFamily: BODY, fontWeight: 500, fontSize: 19, color: C.sub }}>Photo: NPS / Emily Mesner, 2017</div>
      </div>
      <div style={{ position: "absolute", left: 96, top: 150, transform: "rotate(-3deg)", backgroundColor: C.gold, color: C.plum, ...UP, fontSize: 64, padding: "6px 26px 0", borderRadius: 10 }}>Today</div>
      <Card at={T.mtMcK - 4} top={760} label="The mountain · official federal name" name="Mount McKinley" note="since 2025" color={C.gold} />
      <Card at={T.park - 4} top={1000} label="The park around it" name="Still Denali" note="Denali National Park and Preserve" color={C.amber} />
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
          Independent. Not affiliated with the National Park Service or any agency.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const v3 = (x: number, y: number, z: number): [number, number, number] => [x, y, z];
const T0 = T.y1913 - 8;
const T1 = T.y1975 + 8;

export const DenaliNameStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    {/* 0: hook over the whole mountain (NPS photo, Wonder Lake at dawn) */}
    <PhotoScene src="denali-mesner-2017.jpg" from={0} to={T.native + 8} color zoom={[1.0, 1.07]} focus="55% 50%" origin="56% 18%" credit="Photo: NPS / Emily Mesner, 2017" />
    <Hook />
    <Head from={T.tallest} to={T.native} kicker="North America's" big="Tallest mountain" bigSize={140} top={700} />
    {/* Native name: the north side */}
    <MapBase v={AKV} from={T.native - 6} to={T.so + 8} zoom={[1.0, 1.06]} origin={`${(AKV.denali[0] / 10.8).toFixed(1)}% ${(AKV.denali[1] / 19.2).toFixed(1)}%`} akAt={T.native - 6}>
      <NorthSide at={T.native + 6} />
      <Pin x={AKV.denali[0]} y={AKV.denali[1]} at={T.native} />
    </MapBase>
    <Head from={T.native} to={T.denali} kicker="Native groups north of it call it" big="“The tall one”" bigSize={130} top={200} />
    <Head from={T.denali} to={T.so} kicker="The name" big="Denali" bigSize={150} sub="from the Koyukon word “deenaalee”" subAt={T.denali + 10} top={200} />
    {/* 1896: the McKinley sign */}
    <NameSign from={T.so - 6} to={T.running + 8} first="Denali" second="Mount McKinley" flipAt={T.william} stamp="1896" stampAt={T.y1896} stampSub="named by a man looking for gold" />
    <Head from={T.so} to={T.y1896} big="So where did McKinley come from?" bigSize={104} top={290} color={C.cream} />
    <Head from={T.william} to={T.running} kicker="Named after" big="William McKinley" bigSize={110} top={290} />
    {/* Ohio -> Alaska: never set foot there */}
    <MapBase v={NA} from={T.running - 6} to={T0 + 8} zoom={[1.0, 1.04]} akAt={T.never} ohAt={T.running - 6}>
      <Pin x={NA.ohio[0]} y={NA.ohio[1]} at={T.running} color={C.amber} />
      <Label x={NA.ohio[0]} y={NA.ohio[1] + 90} at={T.running} text="Ohio" sub="McKinley's home state" side="l" size={52} />
      <Never at={T.never} />
      <Label x={NA.akc[0] - 40} y={NA.akc[1] - 150} at={T.never + 12} text="Alaska" size={56} color={C.gold} />
    </MapBase>
    <Head from={T.running} to={T.never + 14} kicker="McKinley was" big="running for president" bigSize={110} top={220} />
    <Head from={T.never + 14} to={T0 + 4} kicker="McKinley" big="Never set foot in Alaska" bigSize={110} top={220} color={C.cream} />
    {/* 1913: the first person on top (real USGS terrain) */}
    <Sequence from={T0} durationInFrames={T1 - T0} layout="none">
      <AbsoluteFill style={{ opacity: 1 }}>
        <TerrainShot
          name="denali"
          heightFile="denali-height-512.f32"
          frames={T1 - T0}
          from={{ pos: v3(-6.5, -0.6, 14.5), look: v3(0.4, -1.2, -1.2) }}
          to={{ pos: v3(3.0, 2.1, 8.8), look: v3(0, -0.2, 0) }}
          arc={1.2}
          fog={["#f1c9a2", 13, 42]}
          sky={["#2c3f6b", "#7c86a8", "#f1c9a2"]}
          credit=""
        />
        <div style={{ position: "absolute", left: 60, top: 1200, padding: "6px 14px", borderRadius: 8, backgroundColor: "rgba(20,8,26,0.72)", fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.9)" }}>Terrain: USGS 3DEP elevation data · colors simulated</div>
      </AbsoluteFill>
    </Sequence>
    <Head from={T.y1913} to={T.y1975} kicker="1913 · first person on top" big="Walter Harper" bigSize={150} sub="an Alaska Native" subAt={T.native2} top={250} scrim />
    {/* 1975: Alaska asks, Ohio blocks for 40 years */}
    <MapBase v={NA} from={T.y1975 - 6} to={T.y2015 + 8} zoom={[1.03, 1.0]} akAt={T.y1975 - 6} ohAt={T.lawmakers}>
      <Pin x={NA.denali[0]} y={NA.denali[1]} at={T.y1975} />
      <Ask at={T.asked} />
      <Pin x={NA.ohio[0]} y={NA.ohio[1]} at={T.lawmakers} color={C.amber} />
      <Label x={NA.ohio[0]} y={NA.ohio[1] + 90} at={T.lawmakers} text="Ohio lawmakers" side="l" size={52} />
      <Blocked at={T.blocked} />
    </MapBase>
    <Head from={T.y1975} to={T.y2015} kicker="1975" big="Alaska asks" bigSize={120} top={200} />
    <Counter at={T.forty} to={T.y2015} />
    {/* 2015 -> head fake -> 2025 */}
    <NameSign from={T.y2015 - 6} to={T.today + 2} first="Mount McKinley" second="Denali" flipAt={T.d2015} stamp="2015" stampAt={T.y2015} stampSub="an Interior Dept. order" dim={[T.caseClosed, T.y2025]} />
    <NameSign from={T.y2025 - 2} to={T.today + 8} first="Denali" second="Mount McKinley" flipAt={T.back} stamp="2025" stampAt={T.y2025} stampSub="the President's order" />
    <Fake from={T.caseClosed} ansAt={T.no} to={T.y2025} q="Case closed?" a="No." />
    {/* payoff */}
    <Payoff />
    <FollowCard cta={cta} />
    <Captions words={DENALI_WORDS} hideFrom={T.follow} y={1290} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
