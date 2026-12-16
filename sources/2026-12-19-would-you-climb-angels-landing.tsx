// Register in tools/videos/src/Root.tsx as "AngelsWYCT" (yt false) and "AngelsWYCTYT" (yt true); copy library/photos/al-*.jpg to tools/videos/public/al/. Voice: /home/claude/al build (main + 0.3 s pause before "Comment"; YT = main to 21395 ms + 0.35 s + the YT line).
// "Would you climb Angels Landing?" (slot 2026-12-19, slug would-you-climb-angels-landing). Made Dec 16, 2026 in a chat with the
// built-in browser (real photos). Same format as the Dec 4 Matterhorn / Dec 16 Rainier v2 reels, plus the Dec 16 standard CTA
// (AUTOMATION.md C): Instagram/TikTok/Facebook cut ends "Comment ANGELS and I'll send you the free 2027 Permit Cheat Sheet";
// YouTube cut (yt) ends "Get the free 2027 Permit Cheat Sheet at trailbrief dot app slash free".
// Facts: NPS (Angels Landing permits page, NPS "Hike Angels Landing" page); see the .facts.md. Photos: Commons, PD / CC BY only.
// Copy the photos to tools/videos/public/al/ to render.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { fr } from "./story-kit";

const T = {
  gain: fr(2400), gainNum: fr(3100),
  half: fr(5800), chains: fr(8300),
  drop: fr(10200), dropNum: fr(11300),
  narrow: fr(13600), narrowNum: fr(14900),
  permit: fr(16200), permitWord: fr(17800),
  ask: fr(19800), yes: fr(20500),
  cta: fr(21400),
};
const IG_END = fr(25700), YT_END = fr(26445);
export const ANGELS_FRAMES = IG_END + 24;
export const ANGELS_YT_FRAMES = YT_END + 24;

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

// Whole photo across the width (for the sign, so its text isn't cropped), blurred copy behind.
const Contain: React.FC<{ src: string; w: number; h: number; from: number; to: number }> = ({ src, w, h, from, to }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f >= to) return null;
  const op = Math.min(interpolate(f, [from, from + 15], [0, 1], clamp), interpolate(f, [to - 15, to], [1, 0], clamp));
  const z = interpolate(f, [from, to], [1.0, 1.06], clamp);
  const fh = (h / w) * 1080;
  return (
    <AbsoluteFill style={{ opacity: op, backgroundColor: C.plum }}>
      <Img src={staticFile(src)} style={{ position: "absolute", left: -900, top: -40, width: 2880, height: 2000, objectFit: "cover", filter: "blur(28px) brightness(0.5)" }} />
      <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 360, width: 1080, height: fh, transform: `scale(${z})`, transformOrigin: "50% 50%" }} />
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
          : "linear-gradient(0deg, rgba(20,8,26,0.8) 0%, rgba(20,8,26,0.4) 28%, rgba(20,8,26,0) 46%)",
    }}
  />
);


const YesNo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.yes - 4 || f >= T.cta + 4) return null;
  const a = spring({ frame: f - (T.yes - 4), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const b = spring({ frame: f - (T.yes + 4), fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const pill: React.CSSProperties = { ...UP, fontSize: 96, borderRadius: 999, padding: "10px 64px", lineHeight: 1 };
  return (
    <AbsoluteFill style={{ opacity: fadeOutAt(f, T.cta + 4), flexDirection: "row", alignItems: "flex-start", justifyContent: "center", gap: 48, paddingTop: 1330 }}>
      <div style={{ ...pill, backgroundColor: C.gold, color: C.plum, transform: `scale(${a.toFixed(3)})` }}>Yes</div>
      <div style={{ ...pill, backgroundColor: C.cream, color: C.plum, transform: `scale(${b.toFixed(3)})` }}>No</div>
    </AbsoluteFill>
  );
};

// The standard CTA card (Dec 16): keyword + the free kit, then the not-affiliated line.
const CtaCard: React.FC<{ yt: boolean }> = ({ yt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = T.cta;
  if (f < at - 4) return null;
  const scrim = interpolate(f, [at - 4, at + 6], [0, 0.96], clamp);
  const s = spring({ frame: f - (at + 2), fps, config: { damping: 12, stiffness: 220, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 120 }}>
        <Rise delay={at} dist={24}>
          <LogoMark size={170} />
        </Rise>
        {yt ? (
          <>
            <Rise delay={at + 4} dist={14} style={{ marginTop: 30, fontSize: 58, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
              Free 2027 Permit Cheat Sheet
            </Rise>
            <div style={{ marginTop: 26, transform: `scale(${interpolate(s, [0, 1], [1.4, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 999, padding: "16px 46px", fontSize: 80, letterSpacing: "0.02em", textTransform: "none" }}>
              trailbrief.app/free
            </div>
          </>
        ) : (
          <>
            <Rise delay={at + 2} dist={14} style={{ marginTop: 26, fontSize: 64, color: C.cream, letterSpacing: "0.06em" }}>
              Comment
            </Rise>
            <div style={{ marginTop: 10, transform: `scale(${interpolate(s, [0, 1], [1.5, 1]).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, borderRadius: 28, padding: "12px 56px", fontSize: 150, lineHeight: 1, letterSpacing: "0.04em" }}>
              ANGELS
            </div>
            <Rise delay={fr(22600)} dist={14} style={{ marginTop: 26, fontSize: 58, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
              Get the free 2027 Permit Cheat Sheet
            </Rise>
            <Rise delay={fr(22600) + 4} dist={10} style={{ marginTop: 14, fontFamily: BODY, fontWeight: 600, fontSize: 38, textTransform: "none", color: C.gold }}>
              or trailbrief.app/free
            </Rise>
          </>
        )}
        <Rise delay={at + 10} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 27, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent planning service. You apply yourself. Not affiliated with Recreation.gov or NPS.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const AL_PHOTOS = {
  WHOLE: { src: "al/al-nps-whole.jpg", w: 1607, h: 2400, credit: "Photo: Angels Landing, 2010 · NPS, Wikimedia Commons (public domain)" },
  LOOKING: { src: "al/al-looking-proimos.jpg", w: 2400, h: 1600, credit: "Photo: Alex Proimos, 2009 (CC BY 2.0), Wikimedia Commons" },
  RIDGE: { src: "al/al-ridge-spindler.jpg", w: 1607, h: 2400, credit: "Photo: Pavel Špindler, 2009 (CC BY 3.0), Wikimedia Commons" },
  CHAINS: { src: "al/al-chains-heneen.jpg", w: 2400, h: 1600, credit: "Photo: Andrew Heneen, 2025 (CC BY 4.0), Wikimedia Commons" },
  VIEW: { src: "al/al-view-jason.jpg", w: 2000, h: 1500, credit: "Photo: Jason, 2012 (CC BY 2.0), Wikimedia Commons" },
  TRAIL: { src: "al/al-trail-spindler.jpg", w: 2400, h: 1607, credit: "Photo: Pavel Špindler, 2009 (CC BY 3.0), Wikimedia Commons" },
  SIGN: { src: "al/al-sign-proimos.jpg", w: 2400, h: 1600, credit: "Photo: Alex Proimos, 2009 (CC BY 2.0), Wikimedia Commons" },
  KENJI: { src: "al/al-view-kenji.jpg", w: 1920, h: 1277, credit: "Photo: Kenji, 2013 (CC BY 3.0), Wikimedia Commons" },
};
// Pan offsets (left edge of the 1080 window inside the photo scaled to 1920 tall). Tuned from stills.
export const X = { WHOLE: 103, LOOKING: 780, RIDGE: 103, CHAINS: 1080, VIEW: 900, TRAIL: 820, SIGN: 900, KENJI: 900 };

const SCENES: [keyof typeof AL_PHOTOS, number, number][] = [
  ["WHOLE", 0, T.gain], ["LOOKING", T.gain, T.half], ["RIDGE", T.half, T.chains], ["CHAINS", T.chains, T.drop],
  ["VIEW", T.drop, T.narrow], ["SIGN", T.narrow, T.permit], ["TRAIL", T.permit, T.ask], ["WHOLE", T.ask, T.cta],
];

const Credits: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {SCENES.map(([k, a, b0]) => {
        const b = b0 + 8;
        if (f < a - 1 || f >= b) return null;
        const op = Math.min(a === 0 ? 1 : interpolate(f, [a, a + 15], [0, 1], clamp), interpolate(f, [b - 15, b], [1, 0], clamp));
        return <AbsoluteFill key={k + a} style={{ opacity: op }}><Credit text={AL_PHOTOS[k].credit} /></AbsoluteFill>;
      })}
    </>
  );
};

export const AngelsWYCT: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const zooms: [number, number][] = [[1.0, 1.08], [1.0, 1.08], [1.0, 1.1], [1.04, 1.12], [1.0, 1.1], [1.02, 1.1], [1.0, 1.08], [1.06, 1.12]];
  const origins = ["50% 30%", "50% 40%", "50% 40%", "50% 45%", "50% 55%", "50% 50%", "50% 60%", "50% 30%"];
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      {SCENES.map(([k, a, b], i) =>
        k === "SIGN" ? (
          <Contain key={k + a} {...AL_PHOTOS[k]} from={a} to={b + 8} />
        ) : (
          <Photo key={k + a} {...AL_PHOTOS[k]} x={X[k]} from={a} to={b + 8} zoom={zooms[i]} origin={origins[i]} />
        ),
      )}
      <Shade where="bottom" />

      <Text from={0} to={T.gain} top={1080}>
        <div style={{ fontSize: 124, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 1000 }}>Would you climb</div>
        <div style={{ fontSize: 124, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 1000 }}>Angels Landing?</div>
      </Text>
      <Text from={T.gain} to={T.half} bottom={300}>
        <Rise delay={T.gain} dist={18} style={{ fontSize: 54, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Zion National Park · 5.4 mi round trip
        </Rise>
        <Slam delay={T.gainNum} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          1,488 ft
        </Slam>
        <Rise delay={T.gainNum + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          of climbing
        </Rise>
      </Text>
      <Text from={T.half} to={T.chains} bottom={300}>
        <Rise delay={T.half} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          The last half mile
        </Rise>
        <Slam delay={T.half + 20} style={{ fontSize: 124, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Steep, narrow ridge
        </Slam>
      </Text>
      <Text from={T.chains} to={T.drop} bottom={300}>
        <Slam delay={T.chains + 4} style={{ fontSize: 140, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Chains
        </Slam>
        <Rise delay={T.chains + 10} dist={18} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          along parts of it
        </Rise>
      </Text>
      <Text from={T.drop} to={T.narrow} bottom={300}>
        <Rise delay={T.drop} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Drop-offs up to
        </Rise>
        <Slam delay={T.dropNum} style={{ fontSize: 170, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          1,000 ft
        </Slam>
        <Rise delay={T.dropNum + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          on each side
        </Rise>
      </Text>
      <Text from={T.narrow} to={T.permit} bottom={300}>
        <Rise delay={T.narrow} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          In many sections
        </Rise>
        <Slam delay={T.narrowNum} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH, width: 980 }}>
          Under 3 ft
        </Slam>
        <Rise delay={T.narrowNum + 4} dist={20} style={{ marginTop: 10, fontSize: 60, color: C.cream, textShadow: SH }}>
          wide
        </Rise>
      </Text>
      <Text from={T.permit} to={T.ask} bottom={300}>
        <Rise delay={T.permit} dist={18} style={{ fontSize: 56, fontWeight: 600, letterSpacing: "0.12em", color: C.cream, textShadow: SH }}>
          Past Scout Lookout
        </Rise>
        <Slam delay={T.permitWord} style={{ fontSize: 128, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
          Permit by lottery
        </Slam>
      </Text>
      <Text from={T.ask} to={T.cta} top={1060}>
        <Slam delay={T.ask} style={{ fontSize: 170, lineHeight: 0.9, color: C.cream, textShadow: SH, width: 980 }}>
          Would you?
        </Slam>
      </Text>
      <YesNo />
      <Vignette />
      <Grain />
      <Credits />
      <CtaCard yt={yt} />
    </AbsoluteFill>
  );
};
