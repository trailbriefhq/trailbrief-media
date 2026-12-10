import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, Slam, Topo, Vignette, clamp } from "../brand";
import { EndCard, Head, SH } from "./cards";
import { Captions, fr } from "./story-kit";
import { WAVE_WORDS } from "./wave-words";

// "64 people a day. That's it." (calendar slot Thu Dec 10, 2026: wave-64-a-day, permit video, FORMAT TEST T2: stat-first hook + animated chart)
// STORY LOOP (practical): hook = the 64 limit; stakes = 200,000+ applied in 2018 and almost all lost; big question "So how do you get in?";
// first answer = the online (Advanced) lottery, 48 spots; head fake "You lost? So it's over? No."; re-hook = a second lottery you can't enter
// from home; payoff = the 48 + 16 chart fills back up to the hook's 64. CTA: free lottery reminder (U.S. permit video).
// Facts: BLM + Recreation.gov, re-read Dec 10, 2026 (trailbrief-media/videos/2026-12/2026-12-10-wave-64-a-day.facts.md).
// The only photo is BLM's public-domain "The Wave with a pool" (library). Map is drawn from town coordinates and labeled simplified.

const T = {
  thatsIt: fr(2100),
  limit: fr(2800),
  ball: fr(5750),
  y2018: fr(8900),
  count: fr(10100),
  lost: fr(12800),
  ask: fr(14550),
  first: fr(16000),
  enter: fr(18200),
  april: fr(19300),
  g48: fr(20250),
  n48: fr(21000),
  youLost: fr(22550),
  over: fr(23500),
  no: fr(24500),
  second: fr(25400),
  n16: fr(27000),
  home: fr(28250),
  here: fr(29600),
  phone: fr(30600),
  two: fr(31650),
  sum: fr(33400),
  plus16: fr(34000),
  makes: fr(34800),
  end: fr(36100),
};
export const WAVELOT_FRAMES = 1128; // 37.6 s: narration ends 36.2 s

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fade = (f: number, from: number, to: number, n = 10) =>
  Math.min(interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const PHOTO = "library/the-wave-pool-blm-2012.jpg";
const CREDIT = "Photo: Bob Wick / BLM, 2012";

// ---------- backdrop: brand plum + a very dark, blurred copy of the Wave photo drifting under it ----------
const WaveBackdrop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum, overflow: "hidden" }}>
      <Img
        src={staticFile("library/wave-blur.jpg")}
        style={{ position: "absolute", left: -900, top: -100, height: 2150, width: 3229, transform: `translateX(${(-f * 0.25).toFixed(1)}px)` }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,22,51,0.62) 0%, rgba(42,22,51,0.42) 45%, rgba(42,22,51,0.88) 85%)" }} />
      <Topo opacity={0.35} />
    </AbsoluteFill>
  );
};

const CreditLine: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <div style={{ position: "absolute", left: 70, top: 1450, opacity: from === 0 ? interpolate(f, [to - 8, to], [1, 0], clamp) : fade(f, from, to, 8), fontFamily: BODY, fontWeight: 500, fontSize: 25, color: "rgba(255,241,226,0.9)", textShadow: "0 2px 8px rgba(20,8,26,1)" }}>
      {CREDIT}
    </div>
  );
};

// ---------- hook: the Wave, full screen, stat first ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const to = T.ball + 10;
  if (f >= to) return null;
  const z = interpolate(f, [0, to], [1.0, 1.1], clamp);
  const dim = interpolate(f, [T.limit - 6, T.limit + 8], [0, 0.74], clamp);
  const op = interpolate(f, [to - 12, to], [1, 0], clamp);
  const H = 1640;
  const W = (H * 2400) / 1598;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: H, overflow: "hidden" }}>
        <Img src={staticFile(PHOTO)} style={{ position: "absolute", left: 540 - W * 0.505, top: 0, width: W, height: H, transform: `scale(${z.toFixed(4)})`, transformOrigin: "50.5% 62%" }} />
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(20,8,26,0.5) 0%, rgba(20,8,26,0.16) 22%, rgba(20,8,26,0) 45%, rgba(42,22,51,0.15) 60%, ${C.plum} 85%)` }} />
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: dim }} />
    </AbsoluteFill>
  );
};

const HookText: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.limit + 2) return null;
  const op = interpolate(f, [T.limit - 6, T.limit + 2], [1, 0], clamp);
  const s = spring({ frame: f + 4, fps: 30, config: { damping: 14, stiffness: 200, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ ...UP, opacity: op, alignItems: "center", paddingTop: 290 }}>
      <div style={{ fontSize: 56, letterSpacing: "0.1em", color: C.plum, backgroundColor: C.cream, padding: "8px 28px 2px", borderRadius: 10 }}>The Wave, Arizona</div>
      <div style={{ fontSize: 470, lineHeight: 0.86, marginTop: 34, color: C.gold, textShadow: "0 8px 34px rgba(20,8,26,0.9), 0 2px 6px rgba(20,8,26,0.9)", transform: `scale(${interpolate(s, [0, 1], [1.25, 1]).toFixed(4)})` }}>64</div>
      <div style={{ fontSize: 138, lineHeight: 0.95, color: C.cream, textShadow: "0 6px 26px rgba(20,8,26,0.95), 0 2px 6px rgba(20,8,26,0.9)" }}>people a day</div>
      {f >= T.thatsIt ? (
        <Slam delay={T.thatsIt} from={1.8} style={{ marginTop: 26, fontSize: 100, lineHeight: 1, color: C.plum, backgroundColor: C.gold, padding: "14px 40px 4px", borderRadius: 14 }}>
          That&rsquo;s it.
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- the chart: 64 hikers, one per permitted person ----------
const Hiker: React.FC<{ color: string; opacity: number; scale: number; glow?: boolean }> = ({ color, opacity, scale, glow }) => (
  <svg width={74} height={84} viewBox="0 0 74 84" style={{ opacity, transform: `scale(${scale.toFixed(3)})`, filter: glow ? `drop-shadow(0 0 10px ${color}aa)` : undefined }}>
    <circle cx={38} cy={14} r={11} fill={color} />
    <rect x={14} y={28} width={15} height={25} rx={6} fill={color} opacity={0.75} />
    <path d="M30 28 h16 a7 7 0 0 1 7 7 v18 h-29 v-18 a7 7 0 0 1 6 -7 z" fill={color} />
    <path d="M26 53 h11 l-4 27 h-10 z" fill={color} />
    <path d="M40 53 h12 l6 27 h-10 z" fill={color} />
    <line x1={64} y1={34} x2={68} y2={80} stroke={color} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

type Cell = { color: string; opacity: number; scale: number; glow?: boolean };
const Grid: React.FC<{ top: number; cell: (i: number, f: number) => Cell }> = ({ top, cell }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 540 - 8 * 50, top, width: 800, display: "grid", gridTemplateColumns: "repeat(8, 100px)", rowGap: 8, justifyItems: "center" }}>
      {Array.from({ length: 64 }).map((_, i) => (
        <Hiker key={i} {...cell(i, f)} />
      ))}
    </div>
  );
};
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);

const LimitScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.limit;
  const to = T.ball + 6;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
        <div style={{ fontSize: 130, lineHeight: 0.95, color: C.gold, textShadow: SH }}>64 a day</div>
        <div style={{ fontSize: 46, color: C.cream, marginTop: 6, textShadow: SH, letterSpacing: "0.04em" }}>or 16 groups, whichever comes first</div>
      </AbsoluteFill>
      <Grid top={455} cell={(i) => ({ color: C.gold, opacity: f >= from + 4 + i * 0.7 ? 1 : 0, scale: pop(f, from + 4 + i * 0.7) })} />
    </AbsoluteFill>
  );
};

// ---------- less than half a football field ----------
const FootballScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.ball - 2;
  const to = T.y2018 + 4;
  if (f < from || f >= to) return null;
  const x0 = 70;
  const y0 = 560;
  const w = 940;
  const h = 440;
  const grow = interpolate(f, [fr(6400), fr(7300)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const blobW = 385 * grow; // under half of the 940 px field
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 10) }}>
      <Head from={from + 2} to={to} kicker="The Wave is" big="Less than half" bigSize={150} sub="a football field" subAt={fr(7500)} top={240} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <clipPath id="fld"><rect x={x0} y={y0} width={w} height={h} rx={18} /></clipPath>
          <clipPath id="blob"><rect x={x0} y={y0} width={blobW} height={h} /></clipPath>
        </defs>
        <rect x={x0} y={y0} width={w} height={h} rx={18} fill="#2F5A3C" />
        <g clipPath="url(#fld)">
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={x0 + 78 + i * 130.7} y={y0} width={65.3} height={h} fill="rgba(255,255,255,0.05)" />
          ))}
          <rect x={x0} y={y0} width={78} height={h} fill="rgba(42,22,51,0.55)" />
          <rect x={x0 + w - 78} y={y0} width={78} height={h} fill="rgba(42,22,51,0.55)" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={x0 + 78 + i * 78.4} y1={y0} x2={x0 + 78 + i * 78.4} y2={y0 + h} stroke="rgba(255,241,226,0.75)" strokeWidth={i === 5 ? 6 : 3} />
          ))}
          {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((n, i) => i < 4 ? null : (
            <text key={i} x={x0 + 78 + (i + 1) * 78.4} y={y0 + h - 34} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={40} fill="rgba(255,241,226,0.8)">{n * 10}</text>
          ))}
        </g>
        <g clipPath="url(#blob)">
          <image href={staticFile(PHOTO)} x={x0 - 40} y={y0 - 20} width={760} height={506} preserveAspectRatio="xMidYMid slice" clipPath="url(#fld)" />
          <rect x={x0} y={y0} width={385} height={h} rx={18} fill="none" stroke={C.gold} strokeWidth={8} />
        </g>
        <rect x={x0} y={y0} width={w} height={h} rx={18} fill="none" stroke={C.cream} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 70, width: 940, top: y0 + h + 22, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 28, color: C.muted }}>
        Size comparison, not a map · Source: BLM
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2018: 200,000+ applied, 3.6% got a permit ----------
const OddsScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.y2018 - 2;
  const to = T.ask + 4;
  if (f < from || f >= to) return null;
  const n = Math.round(interpolate(f, [from + 4, fr(10500)], [0, 200], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const lostK = interpolate(f, [T.lost, T.lost + 16], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 225 }}>
        {f < T.lost ? (
          <>
            <div style={{ fontSize: 52, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>In 2018</div>
            <div style={{ fontSize: 200, lineHeight: 0.9, color: C.gold, textShadow: SH }}>{n},000+</div>
            <div style={{ fontSize: 74, color: C.cream, textShadow: SH, marginTop: 6 }}>people applied</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 52, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>In 2018, only</div>
            <Slam delay={T.lost + 2} style={{ fontSize: 220, lineHeight: 0.9, color: C.gold, textShadow: SH }}>3.6%</Slam>
            <div style={{ fontSize: 74, color: C.cream, textShadow: SH, marginTop: 6 }}>got a permit</div>
          </>
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540 - 10 * 40, top: 660, width: 800, display: "grid", gridTemplateColumns: "repeat(10, 80px)", rowGap: 10, justifyItems: "center" }}>
        {Array.from({ length: 100 }).map((_, i) => {
          // 100 tickets; 3.6 of every 100 won: three full tickets + one 60% filled
          const order = [44, 57, 22, 78];
          const k = order.indexOf(i);
          const appear = interpolate(f, [from + 6 + i * 0.35, from + 10 + i * 0.35], [0, 1], clamp);
          const win = k >= 0;
          const fillPct = k === 3 ? 60 : 100;
          const bg = win && lostK > 0 ? `linear-gradient(90deg, ${C.gold} ${fillPct}%, rgba(255,241,226,0.16) ${fillPct}%)` : C.cream;
          const o = win ? 1 : 1 - 0.84 * lostK;
          const pulse = win ? 1 + 0.18 * Math.sin(Math.min(1, lostK) * Math.PI) : 1;
          return <div key={i} style={{ width: 62, height: 46, borderRadius: 10, background: bg, opacity: appear * o, transform: `scale(${pulse.toFixed(3)})`, boxShadow: win && lostK > 0 ? `0 0 18px ${C.gold}99` : undefined }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 70, width: 940, top: 1232, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 30, color: C.cream, opacity: 0.9 }}>
        Limit then: 20 people a day · Source: BLM
      </div>
    </AbsoluteFill>
  );
};

// ---------- the big question, over the whole photo ----------
const AskScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.ask - 2;
  const to = T.first + 6;
  if (f < from || f >= to) return null;
  const z = interpolate(f, [from, to], [1, 1.06], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 9) }}>
      <Head from={from + 2} to={to} kicker="So how do you" big="Get in?" bigSize={230} top={240} />
      <div style={{ position: "absolute", left: 60, top: 610, width: 960, height: 639, overflow: "hidden", borderRadius: 24, border: `4px solid ${C.gold}`, boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
        <Img src={staticFile(PHOTO)} style={{ width: 960, height: 639, transform: `scale(${z.toFixed(4)})` }} />
        <div style={{ position: "absolute", left: 18, bottom: 12, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: C.cream, textShadow: "0 2px 8px rgba(20,8,26,1)" }}>{CREDIT}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- lottery 1: online, 4 months ahead ----------
const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr"];
const Lottery1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.first - 2;
  const to = T.g48 + 6;
  if (f < from || f >= to) return null;
  const strip = spring({ frame: f - (T.first - 14), fps, config: { damping: 16, stiffness: 140 } });
  const sweep = interpolate(f, [T.enter + 12, T.april], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <Head from={from + 2} to={to} kicker="Lottery 1" big="Online" bigSize={230} top={250} />
      <div style={{ position: "absolute", left: 70, top: 700, width: 940, opacity: strip, transform: `translateY(${((1 - strip) * 50).toFixed(1)}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {MONTHS.map((m, i) => {
            const on = i === 0 ? f >= fr(18600) : i === 4 ? f >= fr(19600) : false;
            const bg = i === 0 && on ? C.gold : i === 4 && on ? C.amber : "rgba(255,241,226,0.1)";
            return (
              <div key={m} style={{ ...UP, width: 172, height: 190, borderRadius: 22, backgroundColor: bg, border: `3px solid ${on ? "transparent" : "rgba(255,241,226,0.28)"}`, color: on ? C.plum : "rgba(255,241,226,0.6)", fontSize: 76, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1, transform: `scale(${on ? (i === 0 ? pop(f, fr(18600) - 5) : pop(f, fr(19600) - 5)) || 1 : 1})` }}>
                {m}
                {i === 0 || i === 4 ? <span style={{ fontSize: 42, opacity: on ? 1 : 0 }}>{i === 0 ? "Enter" : "Hike"}</span> : null}
              </div>
            );
          })}
        </div>
        <svg width={940} height={90} style={{ display: "block", marginTop: 18 }}>
          <path d="M86 12 V48 H854 V12" fill="none" stroke="rgba(255,241,226,0.25)" strokeWidth={6} strokeLinejoin="round" />
          <path d="M86 12 V48 H854 V12" fill="none" stroke={C.gold} strokeWidth={8} strokeLinejoin="round" strokeDasharray={860} strokeDashoffset={860 * (1 - sweep)} />
        </svg>
        <div style={{ ...UP, fontSize: 66, color: C.cream, marginTop: -8, textShadow: SH }}>4 months ahead</div>
        <div style={{ textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.muted, marginTop: 14 }}>Recreation.gov · $6 per application</div>
      </div>
    </AbsoluteFill>
  );
};

const FortyEight: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.g48 - 2;
  const to = T.youLost + 6;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
        <div style={{ fontSize: 46, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>Lottery 1</div>
        <div style={{ fontSize: 130, lineHeight: 0.95, color: C.gold, textShadow: SH }}>Up to 48 a day</div>
      </AbsoluteFill>
      <Grid
        top={455}
        cell={(i) => {
          const at = T.g48 + 6 + i * 0.5;
          const on = i < 48 && f >= at;
          return { color: on ? C.gold : C.cream, opacity: on ? 1 : 0.16, scale: i < 48 && f >= at ? pop(f, at - 3) : 1 };
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- head fake ----------
const LostScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.youLost - 2;
  const to = T.second + 4;
  if (f < from || f >= to) return null;
  const H = 1640;
  const W = (H * 2400) / 1598;
  const back = interpolate(f, [T.no, T.no + 5], [0, 1], clamp);
  const z = 1.06 + 0.04 * back;
  return (
    <AbsoluteFill style={{ ...UP, opacity: fade(f, from, to, 6), alignItems: "center" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: H, overflow: "hidden" }}>
        <Img src={staticFile(PHOTO)} style={{ position: "absolute", left: 540 - W * 0.505, top: 0, width: W, height: H, filter: `grayscale(${(1 - back).toFixed(2)}) brightness(${(0.34 + 0.36 * back).toFixed(2)})`, transform: `scale(${z.toFixed(4)})`, transformOrigin: "50.5% 62%" }} />
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(20,8,26,0.25) 0%, rgba(20,8,26,0) 45%, rgba(42,22,51,0.2) 60%, ${C.plum} 85%)` }} />
      {f < T.no ? (
        <div style={{ position: "absolute", top: 470, width: 1080, opacity: interpolate(f, [T.no - 4, T.no], [1, 0], clamp) }}>
          <Slam delay={T.youLost} style={{ fontSize: 210, lineHeight: 0.95, color: C.cream, textShadow: SH }}>You lost?</Slam>
          {f >= T.over ? <Slam delay={T.over} style={{ fontSize: 150, lineHeight: 1.1, color: C.muted, textShadow: SH }}>So it&rsquo;s over?</Slam> : null}
        </div>
      ) : (
        <div style={{ position: "absolute", top: 480, width: 1080 }}>
          <Slam delay={T.no} from={2.2} style={{ fontSize: 420, lineHeight: 1, color: C.gold, textShadow: SH }}>No.</Slam>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Sixteen: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.second - 2;
  const to = T.home + 6;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
        <div style={{ fontSize: 46, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>Lottery 2 · every day</div>
        {f >= T.n16 - 2 ? (
          <Slam delay={T.n16 - 2} style={{ fontSize: 130, lineHeight: 0.95, color: C.amber, textShadow: SH }}>Up to 16 more</Slam>
        ) : (
          <div style={{ fontSize: 130, lineHeight: 0.95, color: C.gold, textShadow: SH }}>Second chance</div>
        )}
      </AbsoluteFill>
      <Grid
        top={455}
        cell={(i) => {
          const at = T.second + 14 + (i - 48) * 1.6;
          if (i < 48) return { color: C.gold, opacity: 0.22, scale: 1 };
          const on = f >= at;
          return { color: on ? C.amber : C.cream, opacity: on ? 1 : 0.16, scale: on ? pop(f, at - 3) * (1 + 0.04 * Math.sin((f + i) / 4)) : 1, glow: on };
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- not from home -> the map ----------
const HomeScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.home - 2;
  const to = T.here + 4;
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 13, stiffness: 180 } });
  const x = interpolate(f, [fr(28600), fr(28900)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 7) }}>
      <Head from={from + 2} to={to} kicker="You can't enter" big="From home" bigSize={180} top={240} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(540 860) scale(${(0.7 + 0.3 * s).toFixed(3)})`}>
          <path d="M-230 -10 L0 -220 L230 -10 Z" fill={C.cream} />
          <rect x={-170} y={-20} width={340} height={250} rx={10} fill={C.cream} />
          <rect x={-45} y={80} width={90} height={150} rx={8} fill={C.sub} />
          <rect x={-130} y={30} width={70} height={60} rx={8} fill={C.amber} />
          <rect x={60} y={30} width={70} height={60} rx={8} fill={C.amber} />
          <g stroke="#D8412F" strokeWidth={46} strokeLinecap="round">
            <line x1={-220} y1={-200} x2={-220 + 440 * x} y2={-200 + 430 * x} opacity={x > 0 ? 1 : 0} />
            <line x1={220} y1={-200} x2={220 - 440 * Math.max(0, x * 2 - 1)} y2={-200 + 430 * Math.max(0, x * 2 - 1)} opacity={x > 0.5 ? 1 : 0} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Simplified map. 600 px per degree of longitude, 751 px per degree of latitude (cos 37 deg), centered on the Utah-Arizona line (37 N).
// Kanab 37.048 N 112.526 W; Page 36.915 N 111.456 W; the Wave 36.996 N 112.006 W. The glow is NOT the real zone edge (labeled simplified):
// Recreation.gov says the zone runs roughly from Kanab, Utah to Page, Arizona (about 3,272 square miles).
const MAPY = 720;
const mx = (lon: number) => 540 + (lon + 111.99) * 600;
const my = (lat: number) => MAPY - (lat - 37) * 751;
const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.here - 4;
  const to = T.sum + 4;
  if (f < from || f >= to) return null;
  const zone = spring({ frame: f - T.here - 2, fps, config: { damping: 18, stiffness: 90 } });
  const ph = spring({ frame: f - T.phone, fps, config: { damping: 11, stiffness: 200 } });
  const ring = ((f - T.phone) % 30) / 30;
  const days = spring({ frame: f - T.two, fps, config: { damping: 16, stiffness: 160 } });
  const Town: React.FC<{ lon: number; lat: number; name: string; st: string; up?: boolean }> = ({ lon, lat, name, st, up }) => (
    <g>
      <circle cx={mx(lon)} cy={my(lat)} r={15} fill={C.cream} stroke={C.plum} strokeWidth={5} />
      <text x={mx(lon)} y={my(lat) + (up ? -64 : 62)} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={56} fill={C.cream} stroke="rgba(20,8,26,0.8)" strokeWidth={8} paintOrder="stroke">{name}</text>
      <text x={mx(lon)} y={my(lat) + (up ? -28 : 100)} textAnchor="middle" fontFamily={COND} fontWeight={600} fontSize={36} fill={C.muted} stroke="rgba(20,8,26,0.8)" strokeWidth={6} paintOrder="stroke">{st}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="zone"><stop offset="0%" stopColor={C.gold} stopOpacity={0.5} /><stop offset="78%" stopColor={C.gold} stopOpacity={0.24} /><stop offset="100%" stopColor={C.gold} stopOpacity={0} /></radialGradient>
        </defs>
        <rect x={50} y={445} width={980} height={575} rx={30} fill="rgba(20,8,26,0.62)" stroke={`${C.gold}44`} strokeWidth={3} />
        <ellipse cx={540} cy={MAPY} rx={455 * zone} ry={262 * zone} fill="url(#zone)" />
        <line x1={50} y1={MAPY} x2={1030} y2={MAPY} stroke="rgba(255,241,226,0.6)" strokeWidth={4} strokeDasharray="18 14" />
        <text x={540} y={510} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={50} letterSpacing={14} fill="rgba(255,241,226,0.55)">UTAH</text>
        <text x={540} y={985} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={50} letterSpacing={14} fill="rgba(255,241,226,0.55)">ARIZONA</text>
        <Town lon={-112.526} lat={37.048} name="Kanab" st="Utah" up />
        <Town lon={-111.456} lat={36.915} name="Page" st="Arizona" />
        <g>
          <path d={`M${mx(-112.006)} ${my(36.996)} l-26 -48 a30 30 0 1 1 52 0 z`} fill={C.gold} stroke={C.plum} strokeWidth={5} />
          <circle cx={mx(-112.006)} cy={my(36.996) - 62} r={11} fill={C.plum} />
          <text x={mx(-112.006)} y={my(36.996) + 62} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={60} fill={C.gold} stroke="rgba(20,8,26,0.85)" strokeWidth={9} paintOrder="stroke">The Wave</text>
        </g>
        {f >= T.phone ? (
          <g transform={`translate(770 575) scale(${ph.toFixed(3)})`}>
            <circle r={40 + 70 * ring} fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - ring} />
            <rect x={-42} y={-78} width={84} height={156} rx={16} fill={C.plum} stroke={C.cream} strokeWidth={7} />
            <rect x={-30} y={-58} width={60} height={104} rx={6} fill={C.gold} />
            <path d="M-14 -6 l10 12 l20 -24" fill="none" stroke={C.plum} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <circle cy={62} r={6} fill={C.cream} />
          </g>
        ) : null}
      </svg>
      <Head from={from + 2} to={T.two} kicker="You have to be" big="Out here" bigSize={150} top={205} />
      <Head from={T.two} to={to} kicker="Enter" big="2 days before" bigSize={150} top={205} />
      {f < T.two + 4 ? (
        <div style={{ position: "absolute", left: 70, width: 940, top: 1040, textAlign: "center", opacity: interpolate(f, [from + 8, from + 16, T.two - 4, T.two + 4], [0, 1, 1, 0], clamp) }}>
          <div style={{ ...UP, fontSize: 54, color: C.cream, textShadow: SH }}>On a mobile device, in BLM&rsquo;s zone</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 120, width: 840, top: 1050, display: "flex", justifyContent: "space-between", opacity: days, transform: `translateY(${((1 - days) * 30).toFixed(1)}px)` }}>
          {[["Wed", "Enter"], ["Thu", ""], ["Fri", "Hike"]].map(([d, l], i) => {
            const on = i === 0 ? f >= T.two + 4 : i === 2 ? f >= fr(32600) : false;
            return (
              <div key={d} style={{ ...UP, width: 262, height: 150, borderRadius: 22, backgroundColor: on ? (i === 0 ? C.gold : C.amber) : "rgba(20,8,26,0.62)", border: `3px solid ${on ? "transparent" : "rgba(255,241,226,0.28)"}`, color: on ? C.plum : "rgba(255,241,226,0.6)", fontSize: 70, lineHeight: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                {d}
                {l ? <span style={{ fontSize: 44 }}>{l}</span> : null}
              </div>
            );
          })}
        </div>
      )}
      <div style={{ position: "absolute", left: 70, width: 940, top: 1226, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 26, color: C.muted }}>
        {f >= T.two ? "Example days · " : ""}Map simplified: not the exact zone edge
      </div>
    </AbsoluteFill>
  );
};

// ---------- payoff: 48 + 16 = the hook's 64 ----------
const SumScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.sum - 2;
  const to = T.end + 6;
  if (f < from || f >= to) return null;
  const n: [string, string, number][] = [["48", C.gold, T.sum + 2], ["+", C.cream, fr(33900)], ["16", C.amber, fr(34200)]];
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 200 }}>
        {f < T.makes ? (
          <div style={{ display: "flex", gap: 40, fontSize: 220, lineHeight: 1 }}>
            {n.map(([t, c, at]) => (
              <Slam key={t} delay={at} style={{ color: c, textShadow: SH }}>{t}</Slam>
            ))}
          </div>
        ) : (
          <Slam delay={T.makes} from={1.5} style={{ fontSize: 220, lineHeight: 1, color: C.gold, textShadow: SH }}>64 a day</Slam>
        )}
      </AbsoluteFill>
      <Grid
        top={455}
        cell={(i) => {
          const at = i < 48 ? from + 2 + i * 0.3 : fr(34200) + (i - 48) * 0.7;
          const on = f >= at;
          const done = f >= T.makes;
          const wave = done ? 1 + 0.12 * Math.max(0, Math.sin((f - T.makes) / 3 - (i % 8) * 0.6)) : 1;
          return { color: i < 48 ? C.gold : C.amber, opacity: on ? 1 : 0.16, scale: (on ? pop(f, at - 3) : 1) * wave };
        }}
      />
    </AbsoluteFill>
  );
};

export const WaveLotteryStory: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <WaveBackdrop />
    <Hook />
    <HookText />
    <LimitScene />
    <FootballScene />
    <OddsScene />
    <AskScene />
    <Lottery1 />
    <FortyEight />
    <LostScene />
    <Sixteen />
    <HomeScene />
    <MapScene />
    <SumScene />
    <EndCard from={T.end} line1="Get the lottery" line2="reminder free" agencies="the Bureau of Land Management or Recreation.gov" />
    <Captions words={WAVE_WORDS} hideFrom={T.end} y={1300} />
    <CreditLine from={0} to={T.ball + 6} />
    <CreditLine from={T.youLost} to={T.second + 2} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
