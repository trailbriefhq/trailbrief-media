import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { TerrainShot } from "./TerrainShot";
import { halfDomeCablesProps, halfDomeRoute, halfDomeWideProps } from "../pilot/HalfDomeShotTest";
import { fr } from "./story-kit";

// "Would you climb this?" Half Dome (Wed Dec 9, 2026, 9 AM ET). Series recipe: AUTOMATION.md section M (model: Dec 4 Matterhorn).
// Facts (NPS, re-read Dec 9): halfdome.htm "The two metal cables allow hikers to climb the last 400 feet to the summit without
// rock climbing equipment"; "14- to 16-mile round-trip"; "Most hikers take 10 to 12 hours"; hdpermits.htm "required seven days per
// week when the cables are up", "distributed by lottery via Recreation.gov", "A maximum of 300 hikers ... each day on the Half Dome
// Trail beyond the base of the subdome". See trailbrief-media/videos/2026-12/2026-12-09-would-you-climb-half-dome.facts.md.
// Photos: NPS public domain from trailbrief-media/library (1939 "Erecting cables on Half Dome" with one face blurred; 1934 CCC
// workers replacing the cables; 1928 Half Dome; 2023 "Fall Half Dome during Sunset"). 3D: USGS 3DEP + NPS trail line (gold =
// approximate cable stretch).

const T = {
  cables: fr(2100), // "For the last 400 feet to the top"
  two: fr(4300), // "two metal cables"
  gear: fr(5700), // "no rock climbing gear"
  hike: fr(7500), // "The whole hike"
  miles: fr(8200),
  most: fr(10800), // "Most hikers take 10 to 12 hours"
  q: fr(13400), // "So, can anyone just go?"
  no: fr(15600), // "No."
  permit: fr(16200), // "When the cables are up, you need a permit"
  lottery: fr(18200), // "and you get one in a lottery"
  only: fr(20100), // "Only 300 hikers a day..."
  n300: fr(20800),
  ask: fr(25100), // "So, would you?"
  yes: fr(26800), // "Yes or no?"
  end: fr(27500),
};
export const HDWYCT_FRAMES = T.end + 45; // 1.5 s end card (rule M4)

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

const Tint: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.plum} 0%, ${C.amber} 120%)`, mixBlendMode: "color", opacity: 0.42 }} />
);

// A photo cover-fit to height 1920, panned by `x` (px at that scale) and slowly zoomed about `origin`.
const Photo: React.FC<{ src: string; w: number; h: number; x: number; from: number; to: number; zoom: [number, number]; origin: string; credit: string; bw?: boolean }> = ({ src, w, h, x, from, to, zoom, origin, credit, bw = true }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = 1920 / h;
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: from === 0 ? Math.min(1, op + (f < 12 ? 1 : 0)) : op }}>
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.plum }}>
        <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: 1920, transform: `scale(${z.toFixed(4)})`, transformOrigin: origin }}>
          <Img src={staticFile(`library/${src}`)} style={{ width: "100%", height: "100%", filter: bw ? "grayscale(1) contrast(1.12) brightness(0.9)" : undefined }} />
        </div>
      </AbsoluteFill>
      {bw ? <Tint /> : null}
    </AbsoluteFill>
  );
};

// A small photo as a print over a blurred copy of itself (for photos under ~1400 px).
const Framed: React.FC<{ src: string; from: number; to: number; credit: string; width: number; top: number; zoom: [number, number] }> = ({ src, from, to, credit, width, top, zoom }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  const z = interpolate(f, [from, to], zoom, clamp);
  const file = staticFile(`library/${src}`);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ backgroundColor: C.plum, overflow: "hidden" }}>
        <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.5)", transform: "scale(1.2)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: (1080 - width) / 2, top, width, padding: "12px 12px 0", backgroundColor: C.cream, boxShadow: "0 30px 80px rgba(8,2,12,0.6)", transform: "rotate(-1.5deg)" }}>
        <div style={{ overflow: "hidden" }}>
          <Img src={file} style={{ width: "100%", display: "block", transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 30%" }} />
        </div>
        <div style={{ padding: "8px 4px 10px", fontFamily: BODY, fontWeight: 500, fontSize: 19, lineHeight: 1.3, color: C.sub }}>{credit}</div>
      </div>
    </AbsoluteFill>
  );
};

// Credits drawn above the shades and vignette so they stay readable (bottom-left, small).
const Credit: React.FC<{ from: number; to: number; text: string }> = ({ from, to, text }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 10], [0, 1], clamp), interpolate(f, [to - 10, to], [1, 0], clamp));
  return (
    <div style={{ position: "absolute", left: 70, bottom: 120, maxWidth: 900, opacity: from === 0 ? 1 : op, fontFamily: BODY, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: "rgba(255,241,226,0.95)", textShadow: "0 2px 8px rgba(20,8,26,1), 0 0 2px rgba(20,8,26,1)" }}>
      {text}
    </div>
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

const Shade: React.FC<{ where: "top" | "bottom" }> = ({ where }) => (
  <AbsoluteFill
    style={{
      background:
        where === "top"
          ? "linear-gradient(180deg, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0.15) 28%, rgba(20,8,26,0) 40%)"
          : "linear-gradient(0deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.4) 28%, rgba(20,8,26,0) 45%)",
    }}
  />
);

// Fades a 3D scene in over 12 frames (crossfade from the photo underneath).
const FadeIn: React.FC<{ n?: number; children: React.ReactNode }> = ({ n = 12, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(f, [0, n], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

// Tag pinned to Half Dome's top in the 3D shots.
const PeakTag: React.FC<{ x: number; y: number; visible: boolean; at: number; until: number; text: string; sub?: string }> = ({ x, y, visible, at, until, text, sub }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!visible || f < at || f >= until) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  const left = Math.max(260, Math.min(820, x));
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: s }}>
        <line x1={x} y1={y - 8} x2={left} y2={y - 120} stroke={C.gold} strokeWidth={4} />
        <circle cx={x} cy={y} r={9} fill={C.cream} stroke={C.gold} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left, top: y - 120, transform: `translate(-50%, -100%) scale(${s.toFixed(3)})`, transformOrigin: "50% 100%", ...UP, whiteSpace: "nowrap", backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 16, padding: "8px 24px" }}>
        <div style={{ fontSize: 54, color: C.gold }}>{text}</div>
        {sub ? <div style={{ fontSize: 34, color: C.cream, fontWeight: 600 }}>{sub}</div> : null}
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

const P = {
  CABLES39: { src: "hd-cables-1939-faceblur.jpg", w: 2400, h: 1580, credit: "Photo: “Erecting cables on Half Dome,” 1939 · NPS / Ralph H. Anderson (public domain)" },
  CCC34: { src: "half-dome-ccc-cables-1934.jpg", w: 1679, h: 2400, credit: "Photo: CCC workers replacing the cables, 1934 · NPS (public domain)" },
  HD28: { src: "half-dome-1928.jpg", w: 1738, h: 2400, credit: "Photo: Half Dome, 1928 · NPS (public domain)" },
};
const TERRAIN_CREDIT = "Terrain: USGS 3DEP elevation · Trail: NPS via USGS National Map · colors simulated · gold line approximate";

// Pull back from the cables (the v2 cables shot, reversed).
const cablesBack = { ...halfDomeCablesProps, from: halfDomeCablesProps.to, to: { pos: [3.1, 0.85, 2.4] as [number, number, number], look: [0.35, -0.22, 0] as [number, number, number] } };

export const HalfDomeWYCT: React.FC = () => {
  const { CABLES39, CCC34, HD28 } = P;
  const A0 = T.cables - 6, A1 = T.gear + 8; // 3D: the cables
  const B0 = T.hike - 4, B1 = T.q + 8; // 3D: the whole trail
  const C0 = T.only - 4, C1 = T.ask + 8; // 3D: pull back from the cables
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {/* 0: hook on the scariest true shot: the cables, the drop */}
      <Photo {...CABLES39} x={1465} from={0} to={A0 + 14} zoom={[1.1, 1.0]} origin="62% 25%" />
      {/* 1: the last 400 ft, two metal cables (3D, NPS trail line, gold = cable stretch) */}
      <Sequence from={A0} durationInFrames={A1 - A0} layout="none">
        <FadeIn>
          <TerrainShot
            {...halfDomeCablesProps}
            credit=""
            frames={A1 - A0}
            route={halfDomeRoute(4, T.two - A0)}
           
            onSummit={(s) => <PeakTag x={s.x} y={s.y} visible={s.visible} at={T.two - A0} until={A1 - A0} text="The cables" sub="last 400 ft" />}
          />
        </FadeIn>
      </Sequence>
      {/* 2: no rock climbing gear */}
      <Photo {...CCC34} x={130} from={T.gear} to={B0 + 14} zoom={[1.0, 1.08]} origin="45% 60%" />
      {/* 3: the whole hike (3D wide, trail line) */}
      <Sequence from={B0} durationInFrames={B1 - B0} layout="none">
        <FadeIn>
          <TerrainShot {...halfDomeWideProps} credit="" frames={B1 - B0} route={halfDomeRoute(0, 1)} />
        </FadeIn>
      </Sequence>
      {/* 4: can anyone just go? No. */}
      <Photo {...HD28} x={150} from={T.q} to={T.permit + 8} zoom={[1.0, 1.07]} origin="40% 55%" />
      {/* 5: permit + lottery: Half Dome today */}
      <Framed src="half-dome-sunset-2023.jpg" from={T.permit} to={C0 + 14} credit="Photo: Fall Half Dome during sunset, 2023 · NPS (public domain)" width={600} top={560} zoom={[1.0, 1.06]} />
      {/* 6: 300 a day beyond the base of the subdome (3D, pull back from the cables) */}
      <Sequence from={C0} durationInFrames={C1 - C0} layout="none">
        <FadeIn>
          <TerrainShot {...cablesBack} credit="" frames={C1 - C0} route={halfDomeRoute(0, 1)} />
        </FadeIn>
      </Sequence>
      {/* 7: the question, back on the cables */}
      <Photo {...CABLES39} x={1060} from={T.ask} to={T.end + 8} zoom={[1.0, 1.06]} origin="50% 40%" />
      <Shade where="top" />
      <Shade where="bottom" />

      <Text from={0} to={T.cables} bottom={330}>
        <div style={{ fontSize: 118, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
        <div style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>Half Dome?</div>
      </Text>
      <Text from={T.cables} to={T.gear} top={250}>
        <Rise delay={T.cables} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          The last
        </Rise>
        <Slam delay={T.cables + 6} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          400 ft
        </Slam>
        <Rise delay={T.two} dist={18} style={{ marginTop: 12, fontSize: 66, color: C.cream, textShadow: SH }}>
          Two metal cables
        </Rise>
      </Text>
      <Text from={T.gear} to={T.hike} bottom={330}>
        <Slam delay={T.gear} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
          No rock
        </Slam>
        <Slam delay={T.gear + 5} style={{ fontSize: 120, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          climbing gear
        </Slam>
        <Rise delay={T.gear + 10} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          needed
        </Rise>
      </Text>
      <Text from={T.miles} to={T.most} top={250}>
        <Slam delay={T.miles} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          14–16 miles
        </Slam>
        <Rise delay={T.miles + 6} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          round trip
        </Rise>
      </Text>
      <Text from={T.most} to={T.q} top={250}>
        <Slam delay={T.most} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          10–12 hours
        </Slam>
        <Rise delay={T.most + 6} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          most hikers
        </Rise>
      </Text>
      <Text from={T.q} to={T.permit} top={250}>
        <Rise delay={T.q} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          Can anyone
        </Rise>
        <Rise delay={T.q + 4} dist={18} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
          just go?
        </Rise>
      </Text>
      <Text from={T.no} to={T.permit} bottom={360}>
        <Slam delay={T.no} style={{ fontSize: 230, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          No.
        </Slam>
      </Text>
      <Text from={T.permit} to={T.lottery} top={230}>
        <Slam delay={T.permit} style={{ fontSize: 130, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Permit needed
        </Slam>
        <Rise delay={T.permit + 6} dist={18} style={{ marginTop: 10, fontSize: 58, color: C.cream, textShadow: SH }}>
          when the cables are up
        </Rise>
      </Text>
      <Text from={T.lottery} to={T.only} top={230}>
        <Slam delay={T.lottery} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          By lottery
        </Slam>
        <Rise delay={T.lottery + 6} dist={18} style={{ marginTop: 10, fontSize: 52, color: C.cream, textShadow: SH, textTransform: "none", fontWeight: 600 }}>
          Day hikers apply at Recreation.gov
        </Rise>
      </Text>
      <Text from={T.n300 - 4} to={T.ask} top={250}>
        <Slam delay={T.n300 - 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          300 a day
        </Slam>
        <Rise delay={T.n300 + 4} dist={18} style={{ marginTop: 12, fontSize: 48, color: C.cream, textShadow: SH, width: 940, lineHeight: 1.05 }}>
          max · beyond the base of the subdome
        </Rise>
      </Text>
      <Text from={T.ask} to={T.end} bottom={330}>
        <Slam delay={T.ask} style={{ fontSize: 160, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.yes - 6} dist={22} style={{ marginTop: 14, fontSize: 70, color: C.gold, textShadow: SH }}>
          Yes or no · comment
        </Rise>
      </Text>
      <Vignette />
      <Grain />
      <Credit from={0} to={A0 + 8} text={CABLES39.credit} />
      <Credit from={A0 + 8} to={T.gear + 4} text={TERRAIN_CREDIT} />
      <Credit from={T.gear + 4} to={B0 + 8} text={CCC34.credit} />
      <Credit from={B0 + 8} to={T.q + 4} text={TERRAIN_CREDIT} />
      <Credit from={T.q + 4} to={T.permit + 4} text={HD28.credit} />
      <Credit from={C0 + 8} to={T.ask + 4} text={TERRAIN_CREDIT} />
      <Credit from={T.ask + 4} to={T.end - 4} text={CABLES39.credit} />
      <EndCard />
    </AbsoluteFill>
  );
};
