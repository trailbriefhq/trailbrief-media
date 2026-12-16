// v2 photo remake (Dec 16, 2026). Register in tools/videos/src/Root.tsx as "RainierWYCT2" (RAINIER2_FRAMES); copy library/photos/rainier-{lake,altavista,ingraham,emmonsroute,muir1,corridor,climbersB,dusk}.jpg to tools/videos/public/rw/. v1 (diagram only) is in git history.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

// "Would you climb this?" Mount Rainier, v2 (remake, Dec 16, 2026; Bryce: "make this vid exactly like matterhorn vid").
// Same format as the Dec 4 Matterhorn / Dec 6 Mont Blanc reels: real photos, AI voice (Puck), lofi house music, ~25 s,
// ends on "Would you? Yes or no." + Yes/No pills + a 1.5 s trailbrief.app card.
// Facts: NPS (climbing page, DC route brief 2017, historic Camp Muir page), USGS glacier FAQ. See
// trailbrief-media/videos/2026-12/2026-12-16-would-you-climb-rainier.facts.md.
// Photos: Wikimedia Commons, public domain / CC0 / CC BY 2.0 only (credits below and in the facts file).
// No route line (rule M5): the NPS route brief's drawings couldn't be inspected, and no photo here shows the whole
// Disappointment Cleaver route, so nothing is traced.

const VO_END = 25800; // raw ms, just after "no?"
export const RAINIER2_FRAMES = fr(VO_END) + 45; // ~1.5 s end card

const T = {
  tall: fr(1960), // "It's a volcano, 14,410 feet tall."
  ice: fr(6710), // "No peak in the lower 48 has more glacier ice."
  route: fr(9950), // "The most popular route is called Disappointment Cleaver."
  dc: fr(11550),
  rope: fr(13340), // "Climbers rope up to cross the ice."
  muir: fr(15900), // "On the way, you pass Camp Muir, over 10,000 feet up."
  muirNum: fr(17100),
  gain: fr(18940), // "In all, you climb over 9,000 feet."
  gainNum: fr(19940),
  down: fr(21610), // "Then you still have to climb back down."
  ask: fr(24230), // "Would you?"
  yes: fr(25050), // "Yes, or no?"
  end: fr(VO_END),
};

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 70, bottom: 110, maxWidth: 900, fontFamily: BODY, fontWeight: 500, fontSize: 24, lineHeight: 1.3, color: "rgba(255,241,226,0.9)", textShadow: "0 2px 10px rgba(20,8,26,0.9), 0 0 2px rgba(20,8,26,1)" }}>{text}</div>
);

// A photo cover-fit to height 1920, panned by `x`, slowly zoomed about `origin`, 12-frame (~0.4 s) crossfades.
const Photo: React.FC<{ src: string; w: number; h: number; x: number; from: number; to: number; zoom: [number, number]; origin: string; credit: string; children?: React.ReactNode }> = ({ src, w, h, x, from, to, zoom, origin, credit, children }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = 1920 / h;
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(from === 0 ? 1 : interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: 1920, transform: `scale(${z})`, transformOrigin: origin }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%" }} />
        {children}
      </div>
    </AbsoluteFill>
  );
};

// For a small photo (960 px): blurred copy behind, the photo itself full width in the middle.
const Framed: React.FC<{ src: string; w: number; h: number; from: number; to: number; credit: string; label: string }> = ({ src, w, h, from, to, credit, label }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  const z = interpolate(f, [from, to], [1.0, 1.07], clamp);
  const fh = 1150, fw = (w / h) * fh, left = 540 - 0.66 * fw;
  return (
    <AbsoluteFill style={{ opacity: op, backgroundColor: C.plum }}>
      <Img src={staticFile(src)} style={{ position: "absolute", left: -900, top: -40, width: 2880, height: 2000, objectFit: "cover", filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", left: 0, top: 330, width: 1080, height: fh, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ position: "absolute", left, top: 0, width: fw, height: fh, transform: `scale(${z})`, transformOrigin: "66% 50%" }} />
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 250, ...UP, fontSize: 34, color: C.cream, letterSpacing: "0.08em", textShadow: SH }}>{label}</div>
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

// A label card with a gold leader line to a point (coordinates in the photo's 1920-tall layout).
const Label: React.FC<{ at: number; x: number; y: number; dx: number; dy: number; text: string; sub?: string; w: number }> = ({ at, x, y, dx, dy, text, sub, w }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  return (
    <>
      <svg width={w} height={1920} viewBox={`0 0 ${w} 1920`} style={{ position: "absolute", left: 0, top: 0, opacity: s }}>
        <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={C.gold} strokeWidth={5} />
        <circle cx={x} cy={y} r={12} fill={C.cream} stroke={C.gold} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: x + dx, top: y + dy, transform: `translate(-50%, -50%) scale(${s.toFixed(3)})`, ...UP, whiteSpace: "nowrap", backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 18, padding: "10px 26px" }}>
        <div style={{ fontSize: 50, color: C.gold }}>{text}</div>
        {sub ? <div style={{ fontSize: 36, color: C.cream }}>{sub}</div> : null}
      </div>
    </>
  );
};

const Shade: React.FC<{ where: "top" | "bottom" }> = ({ where }) => (
  <AbsoluteFill
    style={{
      background:
        where === "top"
          ? "linear-gradient(180deg, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0.15) 28%, rgba(20,8,26,0) 40%)"
          : "linear-gradient(0deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.4) 28%, rgba(20,8,26,0) 46%)",
    }}
  />
);

const YesNo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.yes - 4 || f >= T.end) return null;
  const a = spring({ frame: f - (T.yes - 4), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const b = spring({ frame: f - (T.yes + 4), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const pill: React.CSSProperties = { ...UP, fontSize: 96, borderRadius: 999, padding: "10px 64px", lineHeight: 1 };
  return (
    <AbsoluteFill style={{ opacity: fadeOutAt(f, T.end), flexDirection: "row", alignItems: "flex-start", justifyContent: "center", gap: 48, paddingTop: 1330 }}>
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

export const RW_PHOTOS = {
  LAKE: { src: "rw/rainier-lake.jpg", w: 2400, h: 1800, credit: "Photo: Mount Rainier from the Tatoosh Range, 2006 · NPS, Wikimedia Commons (public domain)" },
  ALTA: { src: "rw/rainier-altavista.jpg", w: 2400, h: 1800, credit: "Photo: Mount Rainier and the Nisqually Glacier from Alta Vista, 2004 · NPS, Wikimedia Commons (public domain)" },
  INGRAHAM: { src: "rw/rainier-ingraham.jpg", w: 1968, h: 1293, credit: "Photo: Ingraham Glacier and Cathedral Rocks, year unknown · Loren Lane / NPS, Wikimedia Commons (public domain)" },
  ROPE: { src: "rw/rainier-emmonsroute.jpg", w: 960, h: 638, credit: "Photo: climbers on the Emmons Glacier route, 2012 · NPS, Wikimedia Commons (CC BY 2.0)" },
  MUIR: { src: "rw/rainier-muir1.jpg", w: 2062, h: 1416, credit: "Photo: Camp Muir, year unknown · NPS, Wikimedia Commons (public domain)" },
  CORRIDOR: { src: "rw/rainier-corridor.jpg", w: 2140, h: 1457, credit: "Photo: the Emmons Glacier, looking up toward the top, 1976 · Loren Lane / NPS, Wikimedia Commons (public domain)" },
  DOWN: { src: "rw/rainier-climbersB.jpg", w: 2400, h: 1600, credit: "Photo: climbers coming down the Nisqually Glacier, 2014 · Emily Brouwer / NPS, Wikimedia Commons (CC BY 2.0)" },
  DUSK: { src: "rw/rainier-dusk.jpg", w: 2400, h: 1600, credit: "Photo: Mount Rainier at dusk, from a small plane, 2020 · Caleb Riston, Wikimedia Commons (CC0)" },
};

// Credits drawn above the vignette so they stay readable; each one fades with its photo.
const Credits: React.FC = () => {
  const f = useCurrentFrame();
  const P = RW_PHOTOS;
  const list: [number, number, string][] = [
    [0, T.ice + 8, P.LAKE.credit], [T.ice, T.route + 8, P.ALTA.credit], [T.route, T.rope + 8, P.INGRAHAM.credit],
    [T.rope, T.muir + 8, P.ROPE.credit], [T.muir, T.gain + 8, P.MUIR.credit], [T.gain, T.down + 8, P.CORRIDOR.credit],
    [T.down, T.ask + 8, P.DOWN.credit], [T.ask, T.end + 8, P.DUSK.credit],
  ];
  return (
    <>
      {list.map(([a, b, text]) => {
        if (f < a - 1 || f >= b) return null;
        const op = Math.min(a === 0 ? 1 : interpolate(f, [a, a + 15], [0, 1], clamp), interpolate(f, [b - 15, b], [1, 0], clamp));
        return <AbsoluteFill key={text} style={{ opacity: op }}><Credit text={text} /></AbsoluteFill>;
      })}
    </>
  );
};

export const RainierWYCT2: React.FC = () => {
  const { LAKE, ALTA, INGRAHAM, ROPE, MUIR, CORRIDOR, DOWN, DUSK } = RW_PHOTOS;
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {/* 0: the whole mountain, hook below the peak */}
      <Photo {...LAKE} x={600} from={0} to={T.ice + 8} zoom={[1.0, 1.08]} origin="47% 25%" />
      {/* 1: glacier ice */}
      <Photo {...ALTA} x={260} from={T.ice} to={T.route + 8} zoom={[1.0, 1.1]} origin="35% 30%" />
      {/* 2: the popular route: Ingraham Glacier, on the Disappointment Cleaver route */}
      <Photo {...INGRAHAM} x={700} from={T.route} to={T.rope + 8} zoom={[1.06, 1.16]} origin="50% 50%" />
      {/* 3: roped climbers */}
      <Framed {...ROPE} from={T.rope} to={T.muir + 8} label="A rope team on the Emmons Glacier" />
      {/* 4: Camp Muir */}
      <Photo {...MUIR} x={1150} from={T.muir} to={T.gain + 8} zoom={[1.03, 1.1]} origin="55% 66%">
        <Label at={T.muir + 14} x={1627} y={1234} dx={360} dy={-260} text="Camp Muir" w={2796} />
      </Photo>
      {/* 5: the long climb */}
      <Photo {...CORRIDOR} x={700} from={T.gain} to={T.down + 8} zoom={[1.03, 1.09]} origin="50% 40%" />
      {/* 6: back down */}
      <Photo {...DOWN} x={1475} from={T.down} to={T.ask + 8} zoom={[1.0, 1.15]} origin="70% 56%" />
      {/* 7: the question, the whole mountain again */}
      <Photo {...DUSK} x={930} from={T.ask} to={T.end + 8} zoom={[1.0, 1.06]} origin="51% 40%" />
      <Shade where="bottom" />

      <Text from={0} to={T.tall} top={1010}>
        <div style={{ fontSize: 130, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
        <div style={{ fontSize: 130, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>Mount Rainier?</div>
      </Text>
      <Text from={T.tall} to={T.ice} top={1010}>
        <Rise delay={T.tall} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          A volcano
        </Rise>
        <Slam delay={T.tall + 30} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          14,410 ft
        </Slam>
        <Rise delay={T.tall + 34} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          tall
        </Rise>
      </Text>
      <Text from={T.ice} to={T.route} bottom={300}>
        <Rise delay={T.ice + 4} dist={18} style={{ fontSize: 52, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          Of any peak in the lower 48
        </Rise>
        <Slam delay={T.ice + 30} style={{ fontSize: 130, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Most glacier ice
        </Slam>
      </Text>
      <Text from={T.route} to={T.rope} bottom={300}>
        <Rise delay={T.route} dist={18} style={{ fontSize: 52, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Most popular route
        </Rise>
        <Slam delay={T.dc} style={{ fontSize: 112, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Disappointment Cleaver
        </Slam>
        <Rise delay={T.dc + 8} dist={14} style={{ marginTop: 16, fontSize: 40, color: C.cream, textShadow: SH, letterSpacing: "0.06em" }}>
          Photo: Ingraham Glacier, on this route
        </Rise>
      </Text>
      <Text from={T.muir} to={T.gain} top={250}>
        <Rise delay={T.muir} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          High camp
        </Rise>
        <Slam delay={T.muirNum} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          10,000+ ft
        </Slam>
        <Rise delay={T.muirNum + 4} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          up
        </Rise>
      </Text>
      <Text from={T.rope} to={T.muir} bottom={300}>
        <Slam delay={T.rope + 6} style={{ fontSize: 130, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Rope teams
        </Slam>
        <Rise delay={T.rope + 12} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          cross the ice
        </Rise>
      </Text>
      <Text from={T.gain} to={T.down} bottom={300}>
        <Rise delay={T.gain} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          To reach the top
        </Rise>
        <Slam delay={T.gainNum} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          9,000+ ft
        </Slam>
        <Rise delay={T.gainNum + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          of climbing
        </Rise>
      </Text>
      <Text from={T.down} to={T.ask} bottom={300}>
        <Slam delay={T.down + 4} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
          Then climb
        </Slam>
        <Slam delay={T.down + 10} style={{ fontSize: 120, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          back down
        </Slam>
      </Text>
      <Text from={T.ask} to={T.end} top={1060}>
        <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
      </Text>
      <YesNo />
      <Vignette />
      <Grain />
      <Credits />
      <EndCard />
    </AbsoluteFill>
  );
};
