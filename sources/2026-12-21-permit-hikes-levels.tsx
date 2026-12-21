// "5 U.S. permit hikes, ranked by level" (Dec 21, 2026; Bryce: "make one vid for today ... best one yet ... copy viral strategies").
// Escalation-ladder format (Level 1 -> Level 5) with a level meter, built only from facts already verified in earlier fact sheets
// (Wave Dec 10, Angels Landing Dec 19, Half Dome Dec 9, Whitney Dec 11, Rainier Dec 16) and re-checked by an independent agent.
// Photos: trailbrief-media library/photos (rights in library/CREDITS.md), copied to public/lv/.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

const VO_END = 37980; // raw ms, end of "more."
export const LEVELS_FRAMES = fr(VO_END) + 48; // ~1.6 s end card

const T = {
  which: fr(2300),
  l1: fr(4100), l1n: fr(7200),
  l2: fr(9320), l2a: fr(11340), l2b: fr(12940),
  l3: fr(15860), l3a: fr(17560), l3b: fr(19260),
  l4: fr(22260), l4a: fr(24760), l4b: fr(26060),
  l5: fr(27480), l5a: fr(29680), l5b: fr(31780),
  ask: fr(34480), comment: fr(36380), follow: fr(37280),
  end: fr(VO_END),
};
const LEVEL_STARTS = [T.l1, T.l2, T.l3, T.l4, T.l5];
const LEVEL_COLORS = ["#7BC67E", "#C9D65A", "#F7C548", "#F08A3C", "#E5483B"];

const SH = "0 4px 18px rgba(20,8,26,0.95)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 5) => interpolate(f, [to - n, to], [1, 0], clamp);

const P = {
  DUSK: { src: "lv/rainier-dusk.jpg", w: 2400, h: 1600, credit: "Photo: Mount Rainier, 2020 · Caleb Riston, Wikimedia Commons (CC0)" },
  WAVE: { src: "lv/the-wave-pool-blm-2012.jpg", w: 1000, h: 666, credit: "Photo: The Wave, 2012 · Bob Wick / BLM (public domain)" },
  AL: { src: "lv/al-nps-whole.jpg", w: 1607, h: 2400, credit: "Photo: Angels Landing, 2010 · NPS, Wikimedia Commons (public domain)" },
  CHAINS: { src: "lv/al-chains-heneen.jpg", w: 2400, h: 1600, credit: "Photo: Angels Landing chains, 2025 · Andrew Heneen (CC BY 4.0), Wikimedia Commons" },
  HD: { src: "lv/half-dome-1928.jpg", w: 1738, h: 2400, credit: "Photo: Half Dome, 1928 · NPS (public domain)" },
  CABLES: { src: "lv/hd-cables-1939-faceblur.jpg", w: 2400, h: 1580, credit: "Photo: putting up the Half Dome cables, 1939 · NPS / Ralph H. Anderson (public domain)" },
  WHITNEY: { src: "lv/whitney-east-crest.jpg", w: 768, h: 1024, credit: "Photo: the Mt. Whitney crest from the east, 2023 · Trailbrief" },
  ROPE: { src: "lv/rainier-emmonsroute.jpg", w: 960, h: 638, credit: "Photo: a rope team on Mount Rainier's Emmons Glacier, 2012 · NPS, Wikimedia Commons (CC BY 2.0)" },
  CORRIDOR: { src: "lv/rainier-corridor.jpg", w: 2140, h: 1457, credit: "Photo: Mount Rainier's Emmons Glacier, looking up, 1976 · Loren Lane / NPS (public domain)" },
  LAKE: { src: "lv/rainier-lake.jpg", w: 2400, h: 1800, credit: "Photo: Mount Rainier from the Tatoosh Range, 2006 · NPS, Wikimedia Commons (public domain)" },
};
type Ph = { src: string; w: number; h: number; credit: string };

// Full-bleed photo, cover-fit to height 1920, panned by x, slow zoom. Fast 6-frame crossfades (ladder pacing).
const Photo: React.FC<Ph & { x: number; from: number; to: number; zoom: [number, number]; origin: string }> = ({ src, w, h, x, from, to, zoom, origin }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = Math.max(1920 / h, 1080 / w);
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(from === 0 ? 1 : interpolate(f, [from, from + 6], [0, 1], clamp), interpolate(f, [to - 6, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: h * sc, transform: `scale(${z})`, transformOrigin: origin }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%" }} />
      </div>
    </AbsoluteFill>
  );
};

// Small photo: blurred copy behind, sharp photo fit to width in the middle band.
const Framed: React.FC<Ph & { from: number; to: number; top?: number; cap?: number }> = ({ src, w, h, from, to, top = 330, cap = 1150 }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 6], [0, 1], clamp), interpolate(f, [to - 6, to], [1, 0], clamp));
  const z = interpolate(f, [from, to], [1.0, 1.08], clamp);
  const fw = 1080, fh = Math.min((h / w) * fw, cap);
  return (
    <AbsoluteFill style={{ opacity: op, backgroundColor: C.plum }}>
      <Img src={staticFile(src.replace(".jpg", "-blur.jpg"))} style={{ position: "absolute", left: -400, top: -60, width: 1880, height: 2040, objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 0, top, width: fw, height: fh, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: fw, height: fh, objectFit: "cover", transform: `scale(${z})`, transformOrigin: "50% 45%" }} />
      </div>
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

const Shade: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(20,8,26,0.85) 0%, rgba(20,8,26,0.45) 26%, rgba(20,8,26,0) 44%), linear-gradient(180deg, rgba(20,8,26,0.7) 0%, rgba(20,8,26,0) 20%)" }} />
);

// The level meter: "LEVEL n" + 5 segments, filled up to the current level, colored green -> red.
const Meter: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.l1 || f >= T.ask) return null;
  let lv = 0;
  LEVEL_STARTS.forEach((s, i) => { if (f >= s) lv = i + 1; });
  const pop = spring({ frame: f - LEVEL_STARTS[lv - 1], fps, config: { damping: 9, stiffness: 260, mass: 0.5 } });
  const col = LEVEL_COLORS[lv - 1];
  return (
    <AbsoluteFill style={{ opacity: fadeOutAt(f, T.ask), alignItems: "center", paddingTop: 170 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26, backgroundColor: "rgba(20,8,26,0.82)", borderRadius: 26, padding: "14px 30px" }}>
        <div style={{ ...UP, fontSize: 64, color: C.cream, lineHeight: 1, transform: `scale(${interpolate(pop, [0, 1], [1.35, 1]).toFixed(3)})` }}>
          Level <span style={{ color: col }}>{lv}</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {LEVEL_COLORS.map((c, i) => {
            const on = i < lv;
            const s = i === lv - 1 ? pop : 1;
            return <div key={c} style={{ width: 62, height: 34, borderRadius: 8, backgroundColor: on ? c : "rgba(255,241,226,0.18)", transform: `scaleY(${on ? s.toFixed(3) : 1})` }} />;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Flash on each level change (a quick white pop, the "level up" beat).
const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.max(0, ...LEVEL_STARTS.map((s) => interpolate(f, [s, s + 2, s + 7], [0, 0.45, 0], clamp)));
  return <AbsoluteFill style={{ backgroundColor: C.cream, opacity: a }} />;
};

const LevelTitle: React.FC<{ from: number; to: number; n: number; name: string; sub?: string }> = ({ from, to, n, name, sub }) => (
  <Text from={from} to={to} bottom={380}>
    <Slam delay={from + 2} style={{ fontSize: 132, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 1000 }}>
      {name}
    </Slam>
    {sub ? (
      <Rise delay={from + 8} dist={16} style={{ marginTop: 8, fontSize: 64, color: LEVEL_COLORS[n - 1], textShadow: SH, letterSpacing: "0.04em" }}>
        {sub}
      </Rise>
    ) : null}
  </Text>
);

const Stat: React.FC<{ from: number; to: number; big: string; small?: string; pre?: string; color?: string }> = ({ from, to, big, small, pre, color = C.gold }) => (
  <Text from={from} to={to} bottom={380}>
    {pre ? (
      <Rise delay={from} dist={14} style={{ fontSize: 54, fontWeight: 600, color: C.cream, textShadow: SH, letterSpacing: "0.08em" }}>
        {pre}
      </Rise>
    ) : null}
    <Slam delay={from + 3} style={{ fontSize: 150, lineHeight: 0.9, color, textShadow: SH, width: 1000 }}>
      {big}
    </Slam>
    {small ? (
      <Rise delay={from + 7} dist={16} style={{ marginTop: 8, fontSize: 58, color: C.cream, textShadow: SH }}>
        {small}
      </Rise>
    ) : null}
  </Text>
);

const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 70, bottom: 110, maxWidth: 940, fontFamily: BODY, fontWeight: 500, fontSize: 23, lineHeight: 1.3, color: "rgba(255,241,226,0.9)", textShadow: "0 2px 10px rgba(20,8,26,0.9), 0 0 2px rgba(20,8,26,1)" }}>{text}</div>
);

const Credits: React.FC = () => {
  const f = useCurrentFrame();
  const list: [number, number, string][] = [
    [0, T.l1, P.DUSK.credit], [T.l1, T.l2, P.WAVE.credit], [T.l2, T.l2b, P.AL.credit], [T.l2b, T.l3, P.CHAINS.credit],
    [T.l3, T.l3b, P.HD.credit], [T.l3b, T.l4, P.CABLES.credit], [T.l4, T.l5, P.WHITNEY.credit], [T.l5, T.l5b, P.ROPE.credit],
    [T.l5b, T.ask, P.CORRIDOR.credit], [T.ask, T.end, P.LAKE.credit],
  ];
  return (
    <>
      {list.map(([a, b, text]) => (f >= a && f < b ? <Credit key={text} text={text} /> : null))}
    </>
  );
};

const Picks: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.ask + 10 || f >= T.end) return null;
  return (
    <AbsoluteFill style={{ opacity: fadeOutAt(f, T.end), flexDirection: "row", justifyContent: "center", alignItems: "flex-start", gap: 22, paddingTop: 1180 }}>
      {LEVEL_COLORS.map((c, i) => {
        const s = spring({ frame: f - (T.ask + 10 + i * 3), fps, config: { damping: 10, stiffness: 220, mass: 0.5 } });
        return (
          <div key={c} style={{ ...UP, width: 150, height: 150, borderRadius: 30, backgroundColor: c, color: C.plum, fontSize: 110, lineHeight: "150px", transform: `scale(${s.toFixed(3)})` }}>
            {i + 1}
          </div>
        );
      })}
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
          Independent planning service. You apply yourself. Not affiliated with Recreation.gov, NPS, USFS or BLM.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PermitLevels: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {/* Hook: Level 5 first (the whole of Mount Rainier), so the viewer knows where the ladder ends */}
      <Photo {...P.DUSK} x={930} from={0} to={T.l1 + 3} zoom={[1.0, 1.07]} origin="51% 40%" />
      <Framed {...P.WAVE} from={T.l1} to={T.l2 + 3} />
      <Photo {...P.AL} x={0} from={T.l2} to={T.l2b + 3} zoom={[1.0, 1.08]} origin="50% 35%" />
      <Photo {...P.CHAINS} x={1000} from={T.l2b} to={T.l3 + 3} zoom={[1.04, 1.14]} origin="50% 50%" />
      <Photo {...P.HD} x={140} from={T.l3} to={T.l3b + 3} zoom={[1.0, 1.08]} origin="50% 35%" />
      <Photo {...P.CABLES} x={900} from={T.l3b} to={T.l4 + 3} zoom={[1.02, 1.1]} origin="50% 45%" />
      <Framed {...P.WHITNEY} from={T.l4} to={T.l5 + 3} top={-60} cap={1440} />
      <Framed {...P.ROPE} from={T.l5} to={T.l5b + 3} />
      <Photo {...P.CORRIDOR} x={700} from={T.l5b} to={T.ask + 3} zoom={[1.03, 1.1]} origin="50% 40%" />
      <Photo {...P.LAKE} x={600} from={T.ask} to={T.end + 8} zoom={[1.0, 1.06]} origin="47% 25%" />
      <Shade />
      <Flash />

      {/* Hook */}
      <Text from={0} to={T.l1} top={1010}>
        <Slam delay={0} style={{ fontSize: 120, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 1000 }}>
          5 permit hikes
        </Slam>
        {/* rendered from frame 0 so the cover frame has both lines */}
        <div style={{ fontSize: 96, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 960, marginTop: 12 }}>Which level would you quit at?</div>
        <Rise delay={T.which} dist={12} style={{ marginTop: 18, fontSize: 44, color: C.cream, textShadow: SH, letterSpacing: "0.08em" }}>
          Level 5 is this one
        </Rise>
      </Text>

      <LevelTitle from={T.l1} to={T.l1n} n={1} name="The Wave" sub="The hard part: getting in" />
      <Stat from={T.l1n} to={T.l2} pre="Up to" big="64 a day" small="people get a permit" color={LEVEL_COLORS[0]} />

      <LevelTitle from={T.l2} to={T.l2a} n={2} name="Angels Landing" />
      <Stat from={T.l2a} to={T.l2b} big="Steep ridge" small="with chains" color={LEVEL_COLORS[1]} />
      <Stat from={T.l2b} to={T.l3} pre="In many spots" big="< 3 ft wide" color={LEVEL_COLORS[1]} />

      <LevelTitle from={T.l3} to={T.l3a} n={3} name="Half Dome" />
      <Stat from={T.l3a} to={T.l3b} big="14–16 miles" small="there and back" color={LEVEL_COLORS[2]} />
      <Stat from={T.l3b} to={T.l4} pre="Last 400 ft" big="2 metal cables" color={LEVEL_COLORS[2]} />

      <LevelTitle from={T.l4} to={T.l4a} n={4} name="Mount Whitney" sub="In one day" />
      <Stat from={T.l4a} to={T.l4b} big="~22 miles" small="there and back" color={LEVEL_COLORS[3]} />
      <Stat from={T.l4b} to={T.l5} big="12–14 hours" small="to the top and back" color={LEVEL_COLORS[3]} />

      <LevelTitle from={T.l5} to={T.l5a} n={5} name="Mount Rainier" />
      <Stat from={T.l5a} to={T.l5b} big="Rope teams" small="cross glacier ice" color={LEVEL_COLORS[4]} />
      <Stat from={T.l5b} to={T.ask} pre="In all" big="9,000+ ft" small="of climbing" color={LEVEL_COLORS[4]} />

      <Text from={T.ask} to={T.end} top={300}>
        <Slam delay={T.ask} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 1000 }}>
          Which level
        </Slam>
        <Slam delay={T.ask + 5} style={{ fontSize: 120, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 1000 }}>
          would you quit at?
        </Slam>
      </Text>
      <Picks />
      <Text from={T.comment} to={T.end} bottom={420}>
        <Rise delay={T.comment} dist={14} style={{ fontSize: 66, color: C.cream, textShadow: SH, backgroundColor: "rgba(20,8,26,0.8)", borderRadius: 20, padding: "8px 30px" }}>
          Comment your number
        </Rise>
        <Rise delay={T.follow} dist={14} style={{ marginTop: 14, fontSize: 50, color: C.gold, textShadow: SH }}>
          + follow for more
        </Rise>
      </Text>

      <Meter />
      <Vignette />
      <Grain />
      <Credits />
      <EndCard />
    </AbsoluteFill>
  );
};
