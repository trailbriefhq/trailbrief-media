import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

// "Would you climb this?" Kilimanjaro (Dec 9, 2026; Bryce picked Kilimanjaro, non-U.S. peak on request, AUTOMATION.md M1).
// Beats (v2, Bryce: open on the mountain): hook on the whole mountain -> summit ice -> highest in Africa -> stands alone above the plains -> land keeps changing
// (forest, desert, ice) -> head fake "ice, in Africa" -> it's shrinking: 85%+ gone since 1912 (NASA) -> ask.
// Facts: UNESCO WHC list/403 (highest in Africa, 5,895 m, rises 4,877 m above the plains, free-standing, five zones
// incl. montane forest, heath and moorland, alpine desert, summit); NASA Earth Observatory 79641 (ice mass down >85%, 1912-2011).
// Photos: Jorge Láscar (CC BY 2.0), Ray in Manila (CC BY 2.0). No route line (M5).
// Voice: Speko Puck, raw timings below (ms), /1.08 by fr().

const VO_END = 21700;
export const KILI_FRAMES = fr(VO_END) + 50; // ~1.7 s end card

const T = {
  high: fr(1750),
  tall: fr(2100),
  alone: fr(3700),
  plains: fr(4900),
  change: fr(7450),
  forest: fr(10000),
  desert: fr(11150),
  ice: fr(12300),
  africa: fr(13000),
  shrink: fr(15400),
  since: fr(16600),
  pct: fr(17850),
  ask: fr(19850),
  yes: fr(21150),
  end: fr(VO_END) + 4,
};

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };

// Full-bleed photo, cover-cropped at `pos`, slow zoom, 0.4 s crossfades.
const Photo: React.FC<{ src: string; from: number; to: number; pos: string; zoom: [number, number]; origin?: string; credit: string; hard?: boolean; children?: React.ReactNode }> = ({ src, from, to, pos, zoom, origin, credit, hard, children }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const z = interpolate(f, [from, to], zoom, clamp);
  const fade = hard ? 3 : 12;
  const op = Math.min(from === 0 ? 1 : interpolate(f, [from, from + fade], [0, 1], clamp), interpolate(f, [to - fade, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: origin ?? pos }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos }} />
        {children}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 70, bottom: 110, maxWidth: 900, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.85)", textShadow: "0 2px 10px rgba(20,8,26,0.8)" }}>{credit}</div>
    </AbsoluteFill>
  );
};

const Text: React.FC<{ from: number; to: number; top?: number; bottom?: number; children: React.ReactNode }> = ({ from, to, top, bottom, children }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ ...UP, opacity: interpolate(f, [to - 5, to], [1, 0], clamp), alignItems: "center", justifyContent: bottom !== undefined ? "flex-end" : "flex-start", paddingTop: top ?? 0, paddingBottom: bottom ?? 0 }}>
      {children}
    </AbsoluteFill>
  );
};

const Shade: React.FC<{ where: "top" | "bottom" }> = ({ where }) => (
  <AbsoluteFill
    style={{
      background:
        where === "top"
          ? "linear-gradient(180deg, rgba(20,8,26,0.65) 0%, rgba(20,8,26,0.2) 30%, rgba(20,8,26,0) 42%)"
          : "linear-gradient(0deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.35) 28%, rgba(20,8,26,0) 44%)",
    }}
  />
);

// Zone chip: big word + small "zone n" line, slams in on the spoken word.
const Zone: React.FC<{ at: number; to: number; n: string; word: string }> = ({ at, to, n, word }) => (
  <Text from={at} to={to} bottom={330}>
    <Rise delay={at} dist={14} style={{ fontSize: 50, fontWeight: 600, letterSpacing: "0.16em", color: C.cream, textShadow: SH }}>
      {n}
    </Rise>
    <Slam delay={at + 1} style={{ fontSize: 190, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
      {word}
    </Slam>
  </Text>
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.end - 4) return null;
  const scrim = interpolate(f, [T.end - 4, T.end + 6], [0, 0.95], clamp);
  const s = spring({ frame: f - (T.end + 6), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <Rise delay={T.end} dist={30}>
          <LogoMark size={230} />
        </Rise>
        {f >= T.end + 6 ? (
          <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.6, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 76, letterSpacing: "0.03em", textTransform: "none" }}>
            @trailbrief
          </div>
        ) : null}
        <Rise delay={T.end + 10} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent. Not affiliated with Kilimanjaro National Park, UNESCO or NASA.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const L = (who: string, year: string, what: string) => `Photo: ${what}, ${year} · ${who}, Wikimedia Commons (CC BY 2.0), cropped`;
export const KILI_PHOTOS = {
  GLACIER: { src: "kili/kili-glacier-top-lascar-2009.jpg", credit: L("Jorge Láscar", "2009", "glacier on the top of Kilimanjaro") },
  KIBO: { src: "kili/kili-kibo-rayinmanila-2018.jpg", credit: L("Ray in Manila", "2018", "Kilimanjaro above the plains") },
  CAPPED: { src: "kili/kili-icecapped-top-lascar-2009.jpg", credit: L("Jorge Láscar", "2010", "Kilimanjaro's ice-capped top") },
  FOREST: { src: "kili/kili-forest-mud-lascar-2009.jpg", credit: L("Jorge Láscar", "2009", "the forest zone on Kilimanjaro") },
  DESERT: { src: "kili/kili-desert-trail-lascar-2009.jpg", credit: L("Jorge Láscar", "2009", "the alpine desert on Kilimanjaro") },
};

export const KilimanjaroWYCT: React.FC<{ withAudio?: boolean }> = ({ withAudio }) => {
  const { GLACIER, KIBO, CAPPED, FOREST, DESERT } = KILI_PHOTOS;
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {withAudio ? <Audio src={staticFile("kili/vo.wav")} /> : null}
      {/* 0: hook on the summit ice wall */}
      <Photo {...KIBO} from={0} to={T.high + 8} pos="44% 50%" zoom={[1.35, 1.2]} origin="44% 18%" />
      {/* 1: highest in Africa, stands alone above the plains */}
      <Photo {...GLACIER} from={T.high} to={T.alone + 8} pos="66% 50%" zoom={[1.18, 1.05]} origin="60% 52%" />
      <Photo {...KIBO} from={T.alone} to={T.change + 8} pos="44% 50%" zoom={[1.2, 1.05]} origin="44% 18%" />
      {/* 2: the land keeps changing: plants below, ice on top */}
      <Photo {...CAPPED} from={T.change} to={T.forest + 4} pos="50% 50%" zoom={[1.0, 1.1]} origin="50% 25%" />
      {/* 3: forest, desert, ice: quick cuts */}
      <Photo {...FOREST} from={T.forest} to={T.desert + 4} pos="70% 50%" zoom={[1.05, 1.15]} hard />
      <Photo {...DESERT} from={T.desert} to={T.ice + 4} pos="50% 50%" zoom={[1.05, 1.15]} hard />
      <Photo {...GLACIER} from={T.ice} to={T.shrink + 8} pos="38% 50%" zoom={[1.7, 1.95]} origin="40% 52%" hard />
      {/* 4: shrinking (no before/after satellite pair: NASA says the 1993/2000 Landsat views show seasonal snow, not ice loss) */}
      <Photo {...GLACIER} from={T.shrink} to={T.ask + 8} pos="88% 50%" zoom={[1.15, 1.0]} origin="80% 55%" />
      {/* 5: the ask */}
      <Photo {...KIBO} from={T.ask} to={T.end + 10} pos="44% 50%" zoom={[1.6, 1.75]} origin="44% 18%" />
      <Shade where="top" />
      <Shade where="bottom" />

      <Text from={0} to={T.high} bottom={330}>
        <div style={{ fontSize: 140, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
        <div style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>Kilimanjaro?</div>
      </Text>
      <Text from={T.high} to={T.alone} top={250}>
        <Rise delay={T.high} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          The highest in
        </Rise>
        <Slam delay={T.high + 4} style={{ fontSize: 160, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Africa
        </Slam>
        <Rise delay={T.tall + 10} dist={18} style={{ marginTop: 14, fontSize: 68, color: C.cream, textShadow: SH }}>
          19,341 ft · 5,895 m
        </Rise>
      </Text>
      <Text from={T.alone} to={T.change} bottom={330}>
        <Rise delay={T.alone} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Stands alone
        </Rise>
        <Slam delay={T.plains} style={{ fontSize: 130, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          ~16,000 ft
        </Slam>
        <Rise delay={T.plains + 6} dist={18} style={{ marginTop: 8, fontSize: 56, color: C.cream, textShadow: SH }}>
          above the plains · 4,877 m
        </Rise>
      </Text>
      <Text from={T.change} to={T.forest} bottom={330}>
        <Slam delay={T.change + 4} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          The land keeps
        </Slam>
        <Slam delay={T.change + 12} style={{ fontSize: 130, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>
          changing
        </Slam>
      </Text>
      <Zone at={T.forest} to={T.desert} n="First" word="Forest" />
      <Zone at={T.desert} to={T.ice} n="Then" word="Desert" />
      <Zone at={T.ice} to={T.africa} n="Then" word="Ice" />
      <Text from={T.africa} to={T.shrink} bottom={330}>
        <Slam delay={T.africa} style={{ fontSize: 150, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
          Ice.
        </Slam>
        <Slam delay={T.africa + 12} style={{ fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          In Africa.
        </Slam>
      </Text>
      <Text from={T.since} to={T.ask} bottom={330}>
        <Rise delay={T.since} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          Summit ice since 1912
        </Rise>
        <Slam delay={T.pct} style={{ fontSize: 190, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          85%+
        </Slam>
        <Rise delay={T.pct + 4} dist={18} style={{ marginTop: 6, fontSize: 64, color: C.cream, textShadow: SH }}>
          gone (to 2011) · NASA
        </Rise>
      </Text>
      <Text from={T.ask} to={T.end} bottom={330}>
        <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.yes} dist={22} style={{ marginTop: 14, fontSize: 64, color: C.gold, textShadow: SH }}>
          Yes or no · comment
        </Rise>
      </Text>
      <Vignette />
      <Grain />
      <EndCard />
    </AbsoluteFill>
  );
};
