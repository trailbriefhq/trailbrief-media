import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

// "Would you climb this?" Mont Blanc (Sun Dec 6, 2026, 8 PM ET; Bryce: "same structure as matterhorn").
// Same beats as the Dec 4 Matterhorn reel: hook + height -> the normal way up -> the hut -> gain -> climb back down -> ask.
// Facts: 2026 survey 4,807.47 m (Haute-Savoie géomètres-experts) = 15,772 ft, "about 15,770 ft"; Goûter route = voie normale
// (Haute-Savoie prefecture flyer); Goûter Hut 3,815 m (FFCAM) / 3,800 m (prefecture flyer) = "about 12,500 ft";
// "Réservation obligatoire dans les refuges du Goûter, de Tête Rousse et du Nid d'Aigle" (prefecture flyer; covers staying at the hut, not climbing); hut to summit 992-1,010 m = "over 3,200 ft".
// See trailbrief-media/videos/2026-12/2026-12-06-would-you-climb-mont-blanc.facts.md.
// Photos (Wikimedia Commons): "Mont Blanc, Dôme du Goûter & Aiguille du Goûter 2.JPG" Ximonic (Simo Räsänen), CC BY 2.5,
// from Chamonix, 2009; "Le-Grand-Couloir.jpg" Abjad, CC BY 3.0, from the Tête Rousse hut, 2008 (cropped, inset left out);
// "The weather coming in on the Boss Ridge, Mont Blanc.jpg" Revolution_Ferg, CC BY 2.0, 2008. No route line (rule M5).

const VO_END = 27900;
export const MONTBLANC_FRAMES = fr(VO_END) + 45; // ~1.5 s end card

// v3 (Bryce, Dec 6: "more exciting", significance, retention): scary opener, a cut every 2-4 s, route line from the
// photographer's own inset on the Grand Couloir photo.
const T = {
  sig: fr(1800), // highest in the Alps
  first: fr(3500), // first climbed 1786
  tall: fr(5800), // about 15,770 ft
  change: fr(8900), // keeps changing
  snow: fr(10700), // snow and ice cap
  route: fr(12900), // the normal route
  couloir: fr(14800), // Grand Couloir
  hut: fr(16000), // Goûter Hut
  rock: fr(17200), // rockfall
  fromHut: fr(20300),
  gain: fr(21300),
  top: fr(23200),
  down: fr(24200),
  ask: fr(26100),
  end: fr(VO_END),
};

const SH = "0 4px 18px rgba(20,8,26,0.9)";
const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fadeOutAt = (f: number, to: number, n = 6) => interpolate(f, [to - n, to], [1, 0], clamp);

const Photo: React.FC<{ src: string; w: number; h: number; x: number; from: number; to: number; zoom: [number, number]; origin: string; credit: string; children?: React.ReactNode }> = ({ src, w, h, x, from, to, zoom, origin, credit, children }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const sc = 1920 / h;
  const z = interpolate(f, [from, to], zoom, clamp);
  const op = Math.min(interpolate(f, [from, from + 12], [0, 1], clamp), interpolate(f, [to - 12, to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ opacity: from === 0 ? Math.min(1, op + (f < 12 ? 1 : 0)) : op }}>
      <div style={{ position: "absolute", left: -x, top: 0, width: w * sc, height: 1920, transform: `scale(${z})`, transformOrigin: origin }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%" }} />
        {children}
      </div>
      <div style={{ position: "absolute", left: 70, bottom: 110, maxWidth: 900, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.85)", textShadow: "0 2px 10px rgba(20,8,26,0.8)" }}>{credit}</div>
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


const Shade: React.FC<{ where: "top" | "bottom" }> = ({ where }) => (
  <AbsoluteFill
    style={{
      background:
        where === "top"
          ? "linear-gradient(180deg, rgba(20,8,26,0.6) 0%, rgba(20,8,26,0.15) 28%, rgba(20,8,26,0) 40%)"
          : "linear-gradient(0deg, rgba(20,8,26,0.75) 0%, rgba(20,8,26,0.35) 26%, rgba(20,8,26,0) 42%)",
    }}
  />
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.end - 4) return null;
  const scrim = interpolate(f, [T.end - 4, T.end + 8], [0, 0.95], clamp);
  const s = spring({ frame: f - (T.end + 8), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
        <Rise delay={T.end} dist={30}>
          <LogoMark size={230} />
        </Rise>
        {f >= T.end + 8 ? (
          <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.6, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 76, letterSpacing: "0.03em", textTransform: "none" }}>
            @trailbrief
          </div>
        ) : null}
        <Rise delay={T.end + 12} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent. Not affiliated with FFCAM, the Goûter Hut or the French authorities.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


// Grand Couloir photo (2560x1920): the photographer's own inset (bottom right) draws the route from Tête Rousse across the
// Grand Couloir to the Goûter Hut. Traced from the inset's red line and scaled up by 2560/860 onto the main photo. Approximate.
const ROUTE: [number, number][] = [
  [125, 1491], [348, 1420], [485, 1384], [622, 1313], [735, 1241], [729, 1170], [792, 1098], [950, 1027], [1087, 956], [1188, 884], [1128, 813], [1081, 705], [1087, 598], [1122, 491], [1098, 384],
];
const RouteLine: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [T.route, T.hut + 6], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 2) });
  if (f < T.route) return null;
  const pts = ROUTE.map(([x, y]) => `${x},${y}`).join(" ");
  const len = ROUTE.slice(1).reduce((acc, [x, y], i) => acc + Math.hypot(x - ROUTE[i][0], y - ROUTE[i][1]), 0);
  let want = p * len, tip: [number, number] = ROUTE[ROUTE.length - 1];
  for (let i = 1; i < ROUTE.length; i++) {
    const [ax, ay] = ROUTE[i - 1], [bx, by] = ROUTE[i], d = Math.hypot(bx - ax, by - ay);
    if (want <= d) { tip = [ax + (bx - ax) * (want / d), ay + (by - ay) * (want / d)]; break; }
    want -= d;
  }
  return (
    <svg width="100%" height="100%" viewBox="0 0 2560 1920" style={{ position: "absolute", inset: 0 }}>
      <polyline points={pts} fill="none" stroke={C.gold} strokeOpacity={0.35} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <polyline points={pts} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <circle cx={tip[0]} cy={tip[1]} r={15} fill={C.cream} stroke={C.gold} strokeWidth={6} />
    </svg>
  );
};

// A label with a dot on the point and the card offset by dx/dy.
const Label: React.FC<{ at: number; x: number; y: number; dx: number; dy: number; text: string; sub?: string }> = ({ at, x, y, dx, dy, text, sub }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  return (
    <>
      <svg width="100%" height="100%" viewBox="0 0 2560 1920" style={{ position: "absolute", inset: 0, opacity: s }}>
        <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={C.gold} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: x + dx, top: y + dy, transform: `translate(-50%, -50%) scale(${s.toFixed(3)})`, ...UP, whiteSpace: "nowrap", backgroundColor: "rgba(20,8,26,0.85)", borderRadius: 18, padding: "10px 26px" }}>
        <div style={{ fontSize: 56, color: C.gold }}>{text}</div>
        {sub ? <div style={{ fontSize: 40, color: C.cream }}>{sub}</div> : null}
      </div>
    </>
  );
};

export const MB_PHOTOS = {
  COULOIR: { src: "mb/mb-grand-couloir-abjad-2008.jpg", w: 2560, h: 1920, credit: "Photo: the Grand Couloir and the Goûter Hut ridge, from Tête Rousse, 2008 · Abjad, Wikimedia Commons (CC BY 3.0), cropped · gold line approximate, after the photographer's own route drawing" },
  CHAM: { src: "mb/mb-chamonix-ximonic-2009.jpg", w: 4600, h: 1865, credit: "Photo: Mont Blanc from Chamonix, 2009 · Ximonic (Simo Räsänen), Wikimedia Commons (CC BY 2.5), cropped" },
  AWAITS: { src: "mb/mb-summit-awaits-revolutionferg-2008.jpg", w: 2592, h: 1944, credit: "Photo: the summit of Mont Blanc, 2008 · Revolution_Ferg, Wikimedia Commons (CC BY 2.0), cropped" },
  BOSSES: { src: "mb/mb-bosses-ridge-revolutionferg-2008.jpg", w: 1440, h: 1920, credit: "Photo: climbers on the Bosses Ridge, 2008 · Revolution_Ferg, Wikimedia Commons (CC BY 2.0)" },
  DESCENT: { src: "mb/mb-descent-puybaret-2005.jpg", w: 2272, h: 1704, credit: "Photo: on the way down Mont Blanc, 2005 · Yannick Puybaret, Wikimedia Commons (public domain), cropped" },
};

export const MontBlancWYCT: React.FC = () => {
  const { COULOIR, CHAM, AWAITS, BOSSES, DESCENT } = MB_PHOTOS;
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {/* 0: hook on the scariest true shot */}
      <Photo {...COULOIR} x={520} from={0} to={T.sig + 8} zoom={[1.12, 1.0]} origin="40% 20%" />
      {/* 1: why it matters, the full mountain from Chamonix */}
      <Photo {...CHAM} x={1180} from={T.sig} to={T.tall + 8} zoom={[1.0, 1.1]} origin="37% 12%" />
      {/* 2: height + snow cap: the summit dome */}
      <Photo {...AWAITS} x={1200} from={T.tall} to={T.route + 8} zoom={[1.0, 1.14]} origin="68% 27%" />
      {/* 3: the route line, Grand Couloir, hut */}
      <Photo {...COULOIR} x={170} from={T.route} to={T.fromHut + 8} zoom={[1.0, 1.05]} origin="44% 40%">
        <RouteLine />
        <Label at={T.couloir} x={800} y={1090} dx={-330} dy={-230} text="Grand Couloir" />
        <Label at={T.hut} x={1098} y={384} dx={-330} dy={160} text="Goûter Hut" sub="about 12,500 ft · 3,800 m" />
      </Photo>
      {/* 4: from the hut */}
      <Photo {...BOSSES} x={340} from={T.fromHut} to={T.top + 8} zoom={[1.0, 1.12]} origin="61% 39%" />
      <Photo {...AWAITS} x={1200} from={T.top} to={T.down + 8} zoom={[1.1, 1.18]} origin="68% 27%" />
      {/* 5: back down */}
      <Photo {...DESCENT} x={1480} from={T.down} to={T.ask + 8} zoom={[1.0, 1.08]} origin="80% 45%" />
      {/* 6: the question */}
      <Photo {...CHAM} x={1180} from={T.ask} to={T.end + 8} zoom={[1.06, 1.14]} origin="37% 12%" />
      <Shade where="top" />
      <Shade where="bottom" />
      <Text from={0} to={T.sig} top={250}>
        <div style={{ fontSize: 140, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>Would you climb</div>
        <div style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>Mont Blanc?</div>
      </Text>
      <Text from={T.sig} to={T.tall} top={250}>
        <Rise delay={T.sig} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          The highest in
        </Rise>
        <Slam delay={T.sig + 4} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          the Alps
        </Slam>
        <Rise delay={T.first} dist={18} style={{ marginTop: 18, fontSize: 64, color: C.cream, textShadow: SH }}>
          First climbed 1786
        </Rise>
      </Text>
      <Text from={T.tall} to={T.route} top={250}>
        <Rise delay={T.tall} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          About
        </Rise>
        <Slam delay={T.tall + 4} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          15,770 ft
        </Slam>
        <Rise delay={T.tall + 8} dist={18} style={{ marginTop: 10, fontSize: 64, color: C.cream, textShadow: SH }}>
          4,807 m
        </Rise>
      </Text>
      <Text from={T.change} to={T.route} bottom={300}>
        <Rise delay={T.change} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          It keeps changing
        </Rise>
        <Slam delay={T.snow} style={{ fontSize: 110, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>
          Snow & ice on top
        </Slam>
        <Rise delay={T.snow + 10} dist={18} style={{ marginTop: 12, fontSize: 56, color: C.cream, textShadow: SH }}>
          +6 ft (1.9 m) since 2023
        </Rise>
      </Text>
      <Text from={T.route} to={T.couloir} top={230}>
        <Rise delay={T.route} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>
          The normal route
        </Rise>
      </Text>
      <Text from={T.rock} to={T.fromHut} bottom={300}>
        <Rise delay={T.rock} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          Route hazard
        </Rise>
        <Slam delay={T.rock + 20} style={{ fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Rockfall
        </Slam>
      </Text>
      <Text from={T.gain} to={T.down} bottom={300}>
        <Rise delay={T.fromHut} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.1em", color: C.cream, textShadow: SH }}>
          From the hut
        </Rise>
        <Slam delay={T.gain} style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          3,200+ ft
        </Slam>
        <Rise delay={T.gain + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          more to the top · about 1,000 m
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
      <Text from={T.ask} to={T.end} bottom={300}>
        <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
        <Rise delay={T.ask + 6} dist={22} style={{ marginTop: 14, fontSize: 64, color: C.gold, textShadow: SH }}>
          Yes or no · comment
        </Rise>
      </Text>
      <Vignette />
      <Grain />
      <EndCard />
    </AbsoluteFill>
  );
};
