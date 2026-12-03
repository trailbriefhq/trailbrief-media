import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Topo, Vignette, clamp } from "../brand";
import { Cam, TerrainShot } from "./TerrainShot";
import { Captions, PhotoScene, fr } from "./story-kit";
import { BW_WORDS } from "./badwater-words";

// "Do they make it to the top?" Badwater 135 -> Mount Whitney (extra video, made Dec 3, 2026 on Bryce's request: 3D + every viral rule).
// STORY LOOP: hook (135 miles, Death Valley to Mount Whitney), big question in the viewer's head (do they reach the top?), stakes
// (lowest point in North America, 127°F), small question answered (how much climbing: 14,600 ft, more than Whitney is tall),
// head fake ("So they made it to the top? No."), re-hook (the finish is the trailhead; the trail climbs 6,200+ ft more), payoff:
// the top takes a permit, lottery first. U.S. permit video -> free lottery reminder CTA.
// Hook + script checklist (STYLE.md, Dec 3): names + numbers in the hook, plain words (Flesch-Kincaid ~1.3), no named people.
// Facts: NPS Badwater Basin page, NPS Death Valley 2018 race news release, badwater.com race pages, Inyo NF Mount Whitney page,
// Recreation.gov Mt. Whitney permit page, NPS Sequoia Whitney page. See trailbrief-media/videos/2026-12/2026-12-03-badwater-to-whitney.facts.md.
// Terrain: USGS 3DEP (public domain), colours simulated. Photos: NPS / Kurt Moses (public domain); Bryce Bunting / Trailbrief.

const T = {
  q: fr(4900), // "Do they make it to the top?"
  bad: fr(6600), // "It starts at Badwater"
  low: fr(8000), // "lowest spot in North America"
  ft282: fr(10000),
  july: fr(13300),
  deg: fr(14300),
  climb: fr(16800),
  ft14600: fr(17800),
  tall: fr(20300),
  after: fr(22600),
  finishers: fr(24700),
  line: fr(25800),
  so: fr(26600), // "So they made it to the top?"
  no: fr(28700),
  finish: fr(29400), // "The finish is Whitney Portal"
  trail: fr(31100),
  climbs: fr(33300), // "That trail climbs over 6,200 more feet"
  ft6200: fr(34600),
  permit: fr(37200), // "And to hike it, you need a permit"
  permitWord: fr(38300),
  lottery: fr(39400),
  lotteryWord: fr(41000),
  hundred: fr(42200),
  feetEnd: fr(36700), // end of "...over 6,200 more feet." (the payoff)
  follow: 1030, // separate "Follow for more mountain stories." / "Subscribe to Trailbrief..." clip, placed at 34.33 s in the mix
};
// v2 (Bryce, Dec 3): "dont talk abt the permit at the end lead them to following (facebook, insta, and tiktok) or subscribing (YT)"
// -> the permit/lottery lines are cut; the video ends on the payoff, then the follow (or subscribe) card.
export const BW_FRAMES = T.follow + 108; // ~37.9 s (room for the longer subscribe line)

const SH = "0 4px 18px rgba(20,8,26,0.85)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const out = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

// ---------- 3D Whitney (props from the Nov 29 Whitney shot) ----------
const base = {
  name: "whitney",
  heightFile: "whitney-height-1024.f32",
  exag: 1.3,
  fov: 36,
  fog: ["#e9c3a0", 14, 46] as [string, number, number],
  sky: ["#2c3f6b", "#8b8fb0", "#efc7a2"] as [string, string, string],
  credit: "Terrain: USGS 3DEP elevation data · colors simulated",
};
const v = (a: number, b: number, c: number) => [a, b, c] as [number, number, number];
const cam = (pos: [number, number, number], look: [number, number, number]): Cam => ({ pos, look });
// A (hook): the tested push-in from the east (WhitneyShotTest)
const shotA = { from: cam(v(13, 0.9, 3.2), v(-1.0, -0.9, 0)), to: cam(v(8, 0.35, 2.2), v(-1.0, -0.45, 0)), arc: 1.2 };
// F (head fake): pull back and up
const shotF = { from: cam(v(8, 0.35, 2.2), v(-1.0, -0.45, 0)), to: cam(v(12.5, 1.5, 4.6), v(-1.0, -1.0, 0)), arc: 0.4 };
// H (the climb to the top): low from the east, rising toward the summit
const shotH = { from: cam(v(11, -1.4, -1.2), v(-1.0, -1.5, 0)), to: cam(v(6.8, 0.5, 1.2), v(-0.6, -0.35, 0)), arc: 0.4 };

const Shifted: React.FC<{ from: number; children: React.ReactNode }> = ({ from, children }) => (
  <Sequence from={from} layout="none">
    {children}
  </Sequence>
);

const PeakTag: React.FC<{ x: number; y: number; visible: boolean; title: string; sub?: string }> = ({ x, y, visible, title, sub }) => {
  const f = useCurrentFrame(); // local to the shot
  const { fps } = useVideoConfig();
  if (!visible || f < 18) return null;
  const s = spring({ frame: f - 18, fps, config: { damping: 14, stiffness: 200, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", left: Math.min(860, Math.max(220, x)), top: y - (sub ? 196 : 150), transform: `translateX(-50%) scale(${s.toFixed(3)})`, textAlign: "center", fontFamily: COND, fontWeight: 700, whiteSpace: "nowrap" }}>
      <div style={{ fontSize: 60, color: C.gold, letterSpacing: "0.06em", textShadow: SH }}>{title}</div>
      {sub ? <div style={{ fontSize: 38, color: C.cream, letterSpacing: "0.05em", textShadow: SH }}>{sub}</div> : null}
      <div style={{ width: 4, height: 64, margin: "6px auto 0", backgroundColor: C.gold, borderRadius: 2 }} />
    </div>
  );
};

const Shot: React.FC<{ from: number; to: number; shot: typeof shotA; tag?: { title: string; sub?: string } }> = ({ from, to, shot, tag }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const fadeIn = from === 0 ? 1 : interpolate(f, [from, from + 12], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <Shifted from={from}>
        <TerrainShot {...base} {...shot} frames={to - from} fadeOut={10} onSummit={tag ? (s) => <PeakTag {...s} {...tag} /> : undefined} />
      </Shifted>
    </AbsoluteFill>
  );
};

// ---------- text beats ----------
const Head: React.FC<{ from: number; to: number; kicker?: string; big: string; bigSize?: number; sub?: string; subAt?: number; top?: number; color?: string }> = ({
  from, to, kicker, big, bigSize = 170, sub, subAt, top = 260, color,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: top }}>
      {kicker ? (
        <Rise delay={from} dist={16} style={{ fontSize: 52, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH, width: 920 }}>
          {kicker}
        </Rise>
      ) : null}
      <Slam delay={from + (kicker ? 4 : 0)} style={{ fontSize: bigSize, lineHeight: 0.92, color: color ?? C.gold, textShadow: SH, width: 980 }}>
        {big}
      </Slam>
      {sub ? (
        <Rise delay={subAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 60, lineHeight: 1.05, color: C.cream, textShadow: SH, width: 920 }}>
          {sub}
        </Rise>
      ) : null}
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.bad) return null;
  const q = f >= T.q;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.bad), alignItems: "center", paddingTop: 860 }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(20,8,26,0.5) 0%, rgba(20,8,26,0) 60%)" }} />
      {!q ? (
        <>
          <Slam delay={1} style={{ fontSize: 230, lineHeight: 0.88, color: C.gold, textShadow: SH }}>
            135 miles
          </Slam>
          <Rise delay={fr(2800)} dist={18} style={{ marginTop: 10, fontSize: 70, lineHeight: 1.04, color: C.cream, textShadow: SH, width: 940 }}>
            Death Valley → Mount Whitney
          </Rise>
        </>
      ) : (
        <>
          <Slam delay={T.q} style={{ fontSize: 150, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
            Do they make it
          </Slam>
          <Slam delay={T.q + 6} style={{ fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
            to the top?
          </Slam>
        </>
      )}
    </AbsoluteFill>
  );
};

const Warm: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), out(f, to, 12));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, #6b2d2a 55%, #b5562a 100%)` }} />
      <Topo opacity={0.55} />
    </AbsoluteFill>
  );
};

const Dark: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), out(f, to, 12));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${C.sub} 60%, #5a3140 100%)` }} />
      <Topo opacity={0.7} />
    </AbsoluteFill>
  );
};

// 127°F with a thermometer that fills as the number lands
const Heat: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.july;
  const to = T.climb;
  if (f < from || f >= to) return null;
  const fill = interpolate(f, [T.deg - 6, T.deg + 24], [0.15, 0.94], { ...clamp, easing: Easing.out(Easing.cubic) });
  const wob = Math.sin(f / 3) * 0.006;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 300 }}>
      <Rise delay={from} dist={16} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
        Badwater 135 · July 2018
      </Rise>
      <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 46 }}>
        <div style={{ position: "relative", width: 86, height: 560 }}>
          <div style={{ position: "absolute", left: 18, top: 0, width: 50, height: 500, borderRadius: 25, backgroundColor: "rgba(255,241,226,0.15)", border: `4px solid ${C.cream}` }} />
          <div style={{ position: "absolute", left: 27, bottom: 60, width: 32, height: 470 * fill, borderRadius: 16, backgroundColor: C.amber }} />
          <div style={{ position: "absolute", left: 0, bottom: 0, width: 86, height: 86, borderRadius: 43, backgroundColor: C.amber, border: `4px solid ${C.cream}` }} />
        </div>
        {f >= T.deg ? (
          <Slam delay={T.deg} from={1.8} style={{ fontSize: 290, lineHeight: 0.9, color: C.amber, textShadow: SH, transform: `scale(${1 + wob})` }}>
            127°F
          </Slam>
        ) : (
          <div style={{ width: 520 }} />
        )}
      </div>
      <Rise delay={T.deg + 14} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted }}>
        Source: NPS Death Valley news release, July 27, 2018
      </Rise>
    </AbsoluteFill>
  );
};

// 14,600 ft of climbing vs. Mount Whitney's height (NPS gives 14,494 or 14,505 ft: both under 14,600, so no number on that bar)
const Climb: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.climb;
  const to = T.after;
  if (f < from || f >= to) return null;
  const H = 640;
  const b1 = interpolate(f, [from + 4, T.ft14600 + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const b2 = interpolate(f, [T.tall - 2, T.tall + 26], [0, 0.993], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const n = Math.round((interpolate(f, [T.ft14600 - 4, T.ft14600 + 26], [0, 14600], { ...clamp, easing: Easing.out(Easing.cubic) }) / 100)) * 100;
  const Bar: React.FC<{ p: number; color: string; label: string; top?: string }> = ({ p, color, label, top }) => (
    <div style={{ width: 330, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ height: 120, display: "flex", alignItems: "flex-end", fontSize: 92, color, textShadow: SH }}>{top ?? ""}</div>
      <div style={{ height: H, width: 230, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: "100%", height: H * p, backgroundColor: color, borderRadius: "14px 14px 0 0", boxShadow: "0 10px 40px rgba(8,2,12,0.5)" }} />
      </div>
      <div style={{ marginTop: 14, fontSize: 46, lineHeight: 1.0, color: C.cream, height: 100, opacity: p > 0.02 ? 1 : 0 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to), alignItems: "center", paddingTop: 210 }}>
      <Rise delay={from} dist={16} style={{ fontSize: 58, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
        Then they climb
      </Rise>
      <div style={{ marginTop: 10, display: "flex", gap: 40, alignItems: "flex-end" }}>
        <Bar p={b1} color={C.gold} label="Their climb, all race" top={f >= T.ft14600 - 4 ? `${n.toLocaleString("en-US")} ft` : ""} />
        <Bar p={b2} color={C.muted} label="Mount Whitney's height" top={f >= T.tall + 20 ? "shorter!" : ""} />
      </div>
    </AbsoluteFill>
  );
};

// 135 miles: a plain (not-to-scale) line with a runner dot; no place name on the finish yet (that's the head fake)
const Miles: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.after;
  const to = T.so;
  if (f < from || f >= to) return null;
  const p = interpolate(f, [from + 4, T.line], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const mi = Math.round(p * 135);
  const x0 = 130;
  const x1 = 950;
  const y = 900;
  const x = x0 + (x1 - x0) * p;
  const done = f >= T.line;
  const pop = interpolate(f, [T.line, T.line + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, to) }}>
      <div style={{ position: "absolute", top: 320, width: "100%", textAlign: "center", fontSize: 200, color: C.gold, textShadow: SH, lineHeight: 1 }}>
        {mi} <span style={{ fontSize: 110 }}>mi</span>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <line x1={x0} y1={y} x2={x1} y2={y} stroke="rgba(255,241,226,0.25)" strokeWidth={14} strokeLinecap="round" strokeDasharray="2 30" />
        <line x1={x0} y1={y} x2={x} y2={y} stroke={C.gold} strokeWidth={14} strokeLinecap="round" />
        <circle cx={x0} cy={y} r={22} fill={C.cream} />
        <circle cx={x} cy={y} r={30} fill={C.gold} stroke={C.plum} strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 60, top: y + 50, fontSize: 46, color: C.cream, textShadow: SH }}>Start: Badwater</div>
      <div style={{ position: "absolute", right: 60, top: y + 50, fontSize: 46, color: C.cream, textShadow: SH }}>Finish</div>
      {done ? (
        <div style={{ position: "absolute", top: 1010, width: "100%", textAlign: "center", transform: `scale(${pop.toFixed(3)})` }}>
          <span style={{ display: "inline-block", backgroundColor: C.gold, color: C.plum, borderRadius: 14, padding: "10px 34px 2px", fontSize: 84 }}>Finish line!</span>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 70, top: 1212, fontFamily: BODY, fontWeight: 500, fontSize: 24, textTransform: "none", color: "rgba(255,241,226,0.7)" }}>Line not to scale</div>
    </AbsoluteFill>
  );
};

// Head fake: "So they made it to the top?" ... "No."
const Fake: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.so || f >= T.finish) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: out(f, T.finish, 5), alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0) 64%)" }} />
      <Slam delay={T.so} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980, opacity: f >= T.no ? 0.35 : 1 }}>
        So they made it to the top?
      </Slam>
      {f >= T.no ? (
        <Slam delay={T.no} from={2.4} style={{ fontSize: 260, lineHeight: 0.9, color: C.amber, textShadow: SH }}>
          No.
        </Slam>
      ) : null}
    </AbsoluteFill>
  );
};

// End card: follow the page (Bryce, Dec 3), no permit talk at the end; YouTube cut says "Subscribe"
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
          Independent. Not affiliated with the Badwater 135, NPS or the Forest Service.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BadwaterWhitneyStory: React.FC<{ cta?: "follow" | "subscribe" }> = ({ cta = "follow" }) => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    {/* 0: hook over the 3D Whitney push-in */}
    <Shot from={0} to={T.bad + 8} shot={shotA} tag={{ title: "MOUNT WHITNEY", sub: "highest in the lower 48 · NPS" }} />
    <Hook />
    {/* Badwater: the start line */}
    <PhotoScene src="badwater-sunset-2016.jpg" from={T.bad - 6} to={T.july + 8} framed color zoom={[1.0, 1.08]} tag="Badwater Basin" sub="lowest point in North America" subAt={T.low}
      credit="Badwater Basin at Sunset · NPS / Kurt Moses, 2016 · public domain" />
    <Head from={T.bad} to={T.ft282} kicker="It starts at" big="Badwater" bigSize={170} top={210} />
    <Head from={T.ft282} to={T.july} big="282 ft" bigSize={190} sub="below sea level" subAt={fr(11600)} top={190} />
    {/* heat */}
    <Warm from={T.july - 6} to={T.climb + 8} />
    <Heat />
    {/* climb vs. Whitney's height */}
    <Dark from={T.climb - 6} to={T.so + 8} />
    <Climb />
    {/* 135 miles to the finish line */}
    <Miles />
    {/* head fake over 3D */}
    <Shot from={T.so - 4} to={T.finish + 8} shot={shotF} />
    <Fake />
    {/* the finish is the trailhead */}
    <PhotoScene src="whitney-east-crest.jpg" from={T.finish - 6} to={T.climbs + 8} color zoom={[1.26, 1.34]} focus="50% 50%" origin="50% 100%"
      credit="Photo: Mt. Whitney crest from the east, Aug 2023 · Bryce Bunting / Trailbrief" />
    <Head from={T.finish} to={T.climbs} kicker="The finish is" big="Whitney Portal" bigSize={150} sub="where the trail to the top starts" subAt={T.trail} top={230} />
    {/* the trail to the top, in 3D */}
    <Shot from={T.climbs - 6} to={T.follow + 8} shot={shotH} tag={{ title: "THE TOP" }} />
    <Head from={T.climbs} to={T.follow} kicker="That trail climbs" big="6,200+ ft" bigSize={170} top={190} />
    <FollowCard cta={cta} />
    <Captions words={BW_WORDS.slice(0, BW_WORDS.findIndex((w) => w[0] === "And"))} hideFrom={T.follow} y={1290} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
