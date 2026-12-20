// "Who really stood on top of the Grand Teton first?" (slot 2026-12-20, slug teton-first-ascent-dispute). Made by the scheduled run Dec 20, 2026.
// Register in tools/videos/src/Root.tsx as "Teton" (yt false) and "TetonYT" (yt true).
// Words: sources/2026-12-20-teton-words.ts and 2026-12-20-teton-words-yt.ts -> copy to src/stories/teton-words.ts and teton-words-yt.ts.
// STORY LOOP: big question = who really stood on top of the Grand Teton first? Stakes = Owen kept trying and nearly died.
// Smaller questions answered on the way (1872 claim -> 1898 climb, "On top? No sign anyone had been there").
// Head fake: "So the 1872 men lied? Maybe not." Re-hook: the stone ring is real, on a lower point, and likely built by Native Americans
// long before. Payoff: "So who was first? The park says no one knows." Then the standard CTA (Dec 16): keyword TETONS / YouTube trailbrief.app/free.
// Photos (public domain, credited on screen): P1 the whole Grand Teton (NPS), P2 W.H. Jackson 1872 (USGS), P3 the 1898 summit photo,
// P4 the Grand Teton (NPS). Drawings only between photos (the ring, Owen's tries, the lower point), each labeled "Drawing".
// Facts: NPS Grand Teton history + the park's Historic Resource Study (see videos/2026-12/2026-12-20-teton-first-ascent-dispute.facts.md).
import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, SH } from "./cards";
import { Captions, fr } from "./story-kit";
import { TETON_WORDS } from "./teton-words";
import { TETON_WORDS_YT } from "./teton-words-yt";

// ---------- photo set (file names in public/library; filled in when Bryce's photos arrive) ----------
export const PHOTOS = {
  // p1: NPGallery "Grand Teton Winter" (NPS, 1000x650). p2: USGS jwh00162 "The Three Tetons", W.H. Jackson 1872 (via Commons; ScienceBase refused the browser).
  // p3: the 1898 summit photo was dropped (its Commons license tag doesn't hold up), so p3 reuses photo 4 as the brief says.
  p1: { src: "teton-p1-opener.jpg", credit: "Photo: NPS (public domain)", label: "Grand Teton · Wyoming", pos: "100% 50%", bw: false },
  p2: { src: "teton-p2-jackson-1872.jpg", credit: "Photo: W.H. Jackson, 1872 · USGS (public domain)", label: "The Tetons, 1872", pos: "50% 11%", bw: true },
  p3: { src: "teton-p4-cahalane-1949.jpg", credit: "Photo: NPS / Victor H. Cahalane, 1949 (public domain)", label: "Grand Teton · photo: 1949", pos: "47% 40%", bw: true },
  p4: { src: "teton-p4-cahalane-1949.jpg", credit: "Photo: NPS / Victor H. Cahalane, 1949 (public domain)", label: "Grand Teton · photo: 1949", pos: "50% 40%", bw: true },
};

const ms = (i: number) => TETON_WORDS[i][1];
const T = {
  grand: fr(ms(7)),
  two: fr(ms(10)),
  y1872: fr(ms(16)),
  one: fr(ms(17)),
  ring: fr(ms(20)),
  top1: fr(ms(25)),
  william: fr(ms(26)),
  kept: fr(ms(28)),
  he: fr(ms(30)),
  died: fr(ms(32)),
  glacier: fr(ms(36)),
  in98: fr(ms(37)),
  three: fr(ms(41)),
  made: fr(ms(43)),
  onTop: fr(ms(45)),
  no: fr(ms(47)),
  so: fr(ms(53)),
  lied: fr(ms(57)),
  maybe: fr(ms(58)),
  they: fr(ms(60)),
  reached: fr(ms(62)),
  lower: fr(ms(67)),
  top2: fr(ms(71)),
  who2: fr(ms(72)),
  likely: fr(ms(75)),
  long: fr(ms(78)),
  so2: fr(ms(83)),
  park: fr(ms(88)),
  noone: fr(ms(90)),
  knows: fr(ms(92)),
  cta: fr(ms(93)),
  free: fr(ms(100)),
};
const IG_END = fr(TETON_WORDS[TETON_WORDS.length - 1][2]);
const YT_CTA = fr(TETON_WORDS_YT[93][1]);
const YT_END = fr(TETON_WORDS_YT[TETON_WORDS_YT.length - 1][2]);
export const TETON_FRAMES = IG_END + 30;
export const TETON_YT_FRAMES = YT_END + 30;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const N = 14; // ~0.5 s crossfades
const fade = (f: number, from: number, to: number, n = N) =>
  Math.min(from <= 0 ? 1 : interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);
const RED = "#FF6B5B";
const BW = "grayscale(1) contrast(1.1) brightness(0.92)";

const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number }> = ({ at, text, color = RED, rot = -9, size = 150 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 9], [2.2, 0.94, 1], clamp);
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        color,
        border: `10px solid ${color}`,
        borderRadius: 20,
        padding: "16px 40px 4px",
        transform: `rotate(${rot}deg) scale(${s.toFixed(3)})`,
        opacity: interpolate(f, [at, at + 4], [0, 1], clamp),
        backgroundColor: "rgba(20,8,26,0.6)",
      }}
    >
      {text}
    </div>
  );
};

const Pill: React.FC<{ at: number; children: React.ReactNode; size?: number; dark?: boolean }> = ({ at, children, size = 60, dark = false }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        backgroundColor: dark ? "rgba(20,8,26,0.88)" : C.gold,
        color: dark ? C.cream : C.plum,
        borderRadius: 14,
        padding: "12px 28px 4px",
        transform: `scale(${pop(f, at).toFixed(3)})`,
        boxShadow: "0 10px 30px rgba(8,2,12,0.5)",
      }}
    >
      {children}
    </div>
  );
};

const Note: React.FC<{ text: string; top?: number }> = ({ text, top = 1412 }) => (
  <div style={{ position: "absolute", left: 70, top, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.8)", textShadow: "0 2px 8px rgba(8,2,12,0.9)" }}>{text}</div>
);
const Credit: React.FC<{ text: string }> = ({ text }) => <Note text={text} top={1418} />;

// A photo in a box (cover-cropped at objectPosition), over a blurred copy of itself, slowly zoomed.
const Photo: React.FC<{ p: (typeof PHOTOS)["p1"]; left: number; top: number; w: number; h: number; from: number; to: number; zoom?: [number, number]; origin?: string; fit?: "cover" | "contain"; frame?: boolean }> = ({
  p,
  left,
  top,
  w,
  h,
  from,
  to,
  zoom = [1.0, 1.06],
  origin = "50% 45%",
  fit = "cover",
  frame = false,
}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [from, to], zoom, clamp);
  const file = staticFile(`library/${p.src}`);
  const grade = p.bw ? BW : "saturate(1.05) contrast(1.04)";
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.plum }}>
      <Img src={file} style={{ position: "absolute", left: -300, top: -200, width: 1680, height: 2320, objectFit: "cover", filter: `${grade} blur(30px) brightness(0.55)` }} />
      <AbsoluteFill style={{ transform: `scale(${z.toFixed(4)})`, transformOrigin: origin }}>
        <div
          style={{
            position: "absolute",
            left,
            top,
            width: w,
            height: h,
            overflow: "hidden",
            ...(frame ? { border: `14px solid ${C.cream}`, borderRadius: 6, boxShadow: "0 30px 80px rgba(8,2,12,0.7)" } : {}),
          }}
        >
          <Img src={file} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: p.pos, filter: grade }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Drawing: Langford's ring of granite slabs "placed on end" ----------
const Ring: React.FC<{ at: number; glow?: number; cx?: number; cy?: number; scale?: number }> = ({ at, glow = 0, cx = 540, cy = 0, scale = 1 }) => {
  const f = useCurrentFrame();
  const n = 14;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx={0} cy={40} rx={250} ry={78} fill="#14081A" opacity={0.35} />
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        const x = Math.cos(a) * 220;
        const y = Math.sin(a) * 66;
        const back = Math.sin(a) < 0;
        const o = interpolate(f, [at + i * 1.2, at + i * 1.2 + 6], [0, 1], clamp);
        const hgt = 70 + ((i * 37) % 30);
        const wd = 40 + ((i * 13) % 18);
        return { i, x, y, back, o, hgt, wd };
      })
        .sort((p, q) => p.y - q.y)
        .map(({ i, x, y, back, o, hgt, wd }) => (
          <g key={i} opacity={o} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <path
              d={`M ${-wd / 2} 0 L ${-wd / 2 + 4} ${-hgt} L ${wd / 2 - 2} ${-hgt + 6} L ${wd / 2} 0 Z`}
              fill={back ? "#8C8290" : "#B3A9B4"}
              stroke={glow > 0 ? C.gold : "#2A1D2A"}
              strokeWidth={glow > 0 ? 4 + 3 * glow : 4}
              strokeLinejoin="round"
            />
          </g>
        ))}
    </g>
  );
};

// ---------- Drawing: the mountain with the top and the lower point (the Enclosure) ----------
const SUMMIT: [number, number] = [640, 560];
const SPUR: [number, number] = [300, 905];
const Profile: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [T.they - 6, T.they + 14], [0, 1], clamp);
  const ringGlow = f >= T.who2 ? interpolate(f, [T.who2, T.who2 + 8], [0, 1], clamp) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <path
        d={`M -20 1460 L 150 1080 L 250 930 L ${SPUR[0]} ${SPUR[1]} L 360 912 L 430 955 L 500 820 L ${SUMMIT[0]} ${SUMMIT[1]} L 720 700 L 820 900 L 940 1120 L 1100 1380 L 1100 1500 L -20 1500 Z`}
        fill="#6F6274"
        stroke="#2A1D2A"
        strokeWidth={8}
        strokeLinejoin="round"
        opacity={draw}
      />
      {/* snow on the high part */}
      <path d={`M 500 820 L ${SUMMIT[0]} ${SUMMIT[1]} L 720 700 L 690 760 L 640 690 L 590 790 L 540 770 Z`} fill={C.cream} opacity={0.85 * draw} />
      {/* the ring on the lower point */}
      <g opacity={draw}>
        <Ring at={T.they} glow={ringGlow} cx={SPUR[0]} cy={SPUR[1] - 6} scale={0.32} />
      </g>
      {/* pointers */}
      <line x1={SUMMIT[0]} y1={SUMMIT[1] - 12} x2={SUMMIT[0]} y2={SUMMIT[1] - 70} stroke={C.gold} strokeWidth={6} opacity={interpolate(f, [T.top2 - 30, T.top2 - 22], [0, 1], clamp)} />
      <line x1={SPUR[0]} y1={SPUR[1] + 34} x2={SPUR[0]} y2={SPUR[1] + 120} stroke={C.gold} strokeWidth={6} opacity={interpolate(f, [T.lower - 4, T.lower + 4], [0, 1], clamp)} />
    </svg>
  );
};

// ---------- The standard CTA card (Dec 16): keyword + the free kit, then the not-affiliated line ----------
const CtaCard: React.FC<{ yt: boolean }> = ({ yt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = yt ? YT_CTA : T.cta;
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
            <Rise delay={at + 4} dist={14} style={{ marginTop: 30, fontSize: 48, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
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
              TETONS
            </div>
            <Rise delay={T.free} dist={14} style={{ marginTop: 26, fontSize: 48, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
              Get the free 2027 Permit Cheat Sheet
            </Rise>
            <Rise delay={T.free + 4} dist={10} style={{ marginTop: 14, fontFamily: BODY, fontWeight: 600, fontSize: 38, textTransform: "none", color: C.gold }}>
              or trailbrief.app/free
            </Rise>
          </>
        )}
        <Rise delay={at + 10} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 27, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 820 }}>
          Independent planning service. You apply yourself. Not affiliated with NPS or Recreation.gov.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const TetonStoryYT: React.FC = () => <TetonStory yt />;

export const TetonStory: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const f = useCurrentFrame();
  const ctaAt = yt ? YT_CTA : T.cta;

  const P1 = [0, T.two + 6];
  const P2 = [T.two - 8, T.william + 6];
  const S2 = [T.two - 4, T.one + 2];
  const S3 = [T.one - 4, T.william + 6];
  const S4 = [T.william - 6, T.in98 + 6];
  const P3 = [T.in98 - 8, T.so + 8];
  const S6 = [T.so - 6, T.they + 6];
  const S7 = [T.they - 6, T.so2 + 8];
  const P4 = [T.so2 - 8, ctaAt + 8];

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* P1 + hook: the whole Grand Teton, headline above the peak */}
      {f < P1[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P1[0], P1[1]) }}>
          <Photo p={PHOTOS.p1} left={0} top={560} w={1080} h={1040} from={P1[0]} to={P1[1]} zoom={[1.0, 1.05]} origin="50% 55%" />
          <Credit text={PHOTOS.p1.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 262 }}>
            <div style={{ fontSize: 88, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>Who stood on top of</div>
            <div style={{ fontSize: 86, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 900 }}>the Grand Teton first?</div>
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 600, left: 70, opacity: interpolate(f, [T.grand - 6, T.grand + 4], [0, 1], clamp) }}>
            <Pill at={T.grand} size={40} dark>{PHOTOS.p1.label}</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* P2: W.H. Jackson's 1872 photo of the Tetons (the 1872 survey) */}
      {f >= P2[0] && f < P2[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P2[0], P2[1]) }}>
          <Photo p={PHOTOS.p2} left={60} top={560} w={960} h={760} from={P2[0]} to={P2[1]} zoom={[1.0, 1.05]} fit="cover" frame />
          <AbsoluteFill style={{ backgroundColor: "#14081A", opacity: interpolate(f, [S3[0], S3[0] + 10], [0, 0.62], clamp) }} />
          <div style={{ position: "absolute", top: 520, left: 70 }}>
            <Pill at={P2[0] + 8} size={40} dark>{PHOTOS.p2.label}</Pill>
          </div>
          <Credit text={PHOTOS.p2.credit} />
        </AbsoluteFill>
      ) : null}

      {/* S2: 1872, two men say they made it */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S2[0], S2[1]), alignItems: "center", paddingTop: 250 }}>
          <Slam delay={T.two} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
            1872
          </Slam>
          <Rise delay={T.two + 6} dist={14} style={{ fontSize: 66, color: C.cream, textShadow: SH, width: 980 }}>
            Two men say they made it
          </Rise>
        </AbsoluteFill>
      ) : null}

      {/* S3: their claim, a ring of stones at the top (drawing over the dimmed 1872 photo) */}
      {f >= S3[0] && f < S3[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S3[0], S3[1]), alignItems: "center", paddingTop: 250 }}>
          <Rise delay={T.one} dist={14} style={{ fontSize: 64, color: C.muted, textShadow: SH, letterSpacing: "0.06em" }}>
            Their claim:
          </Rise>
          <Rise delay={T.ring} dist={14} style={{ fontSize: 104, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
            A ring of stones
          </Rise>
          <Rise delay={T.top1 - 6} dist={14} style={{ fontSize: 104, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>
            at the top
          </Rise>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
            <Ring at={T.ring - 4} cx={540} cy={1010} scale={1.25} />
          </svg>
          <Note text="Drawing" top={1250} />
        </AbsoluteFill>
      ) : null}

      {/* S4: William Owen kept trying (drawing-free timeline over the backdrop) */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S4[0], S4[1]), alignItems: "center", paddingTop: 250, backgroundColor: `rgba(42,22,51,${interpolate(f, [S4[0], S4[0] + 10], [0, 0.9], clamp).toFixed(3)})` }}>
          <Slam delay={T.william} style={{ fontSize: 140, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
            William Owen
          </Slam>
          <Rise delay={T.kept} dist={14} style={{ fontSize: 66, color: C.cream, textShadow: SH, marginTop: 10 }}>
            Kept trying
          </Rise>
          <div style={{ marginTop: 120, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
            <Pill at={T.kept + 6} size={64} dark>
              1891: fails
            </Pill>
            {f >= T.died - 1 ? (
              <div style={{ width: 900 }}>
                <Pill at={T.died} size={60}>
                  1897: nearly dies
                  <br />
                  sliding down a glacier
                </Pill>
              </div>
            ) : null}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* P3: the 1898 summit photo, framed (small original) */}
      {f >= P3[0] && f < P3[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P3[0], P3[1]) }}>
          <Photo p={PHOTOS.p3} left={250} top={520} w={580} h={710} from={P3[0]} to={P3[1]} zoom={[1.0, 1.04]} fit="cover" frame />
          <div style={{ position: "absolute", top: 480, left: 220 }}>
            <Pill at={P3[0] + 8} size={40} dark>{PHOTOS.p3.label}</Pill>
          </div>
          <AbsoluteFill style={{ backgroundColor: "#14081A", opacity: interpolate(f, [T.no - 4, T.no + 6], [0, 0.35], clamp) }} />
          <Credit text={PHOTOS.p3.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
            <Slam delay={T.in98} style={{ fontSize: 120, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
              Aug 11, 1898
            </Slam>
            <Rise delay={T.three} dist={14} style={{ fontSize: 62, color: C.cream, textShadow: SH, marginTop: 6 }}>
              Owen + 3 others: on top
            </Rise>
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.no} text="No sign anyone had been there" size={58} rot={-5} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S6: head fake */}
      {f >= S6[0] && f < S6[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S6[0], S6[1]), alignItems: "center", paddingTop: 300, backgroundColor: `rgba(42,22,51,${interpolate(f, [S6[0], S6[0] + 10], [0, 0.92], clamp).toFixed(3)})` }}>
          <Slam delay={T.so} style={{ fontSize: 128, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
            So the 1872 men lied?
          </Slam>
          <div style={{ marginTop: 160 }}>
            <Stamp at={T.maybe} text="Maybe not." size={150} rot={-8} color={C.gold} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S7: the top vs the lower point (the Enclosure), drawing; then who built the ring */}
      {f >= S7[0] && f < S7[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S7[0], S7[1]), backgroundColor: `rgba(42,22,51,${interpolate(f, [S7[0], S7[0] + 10], [0, 0.94], clamp).toFixed(3)})` }}>
          <Profile />
          <Note text="Drawing, not to scale" />
          {/* labels */}
          <div style={{ position: "absolute", left: SUMMIT[0] - 170, top: SUMMIT[1] - 150, width: 340, textAlign: "center" }}>
            <Pill at={T.top2 - 30} size={56}>The top</Pill>
          </div>
          <div style={{ position: "absolute", left: 70, top: SPUR[1] + 125, width: 940 }}>
            <Pill at={T.reached} size={46}>1872 men: surely got here</Pill>
          </div>
          <div style={{ position: "absolute", left: 70, top: SPUR[1] + 205, width: 940 }}>
            <Pill at={T.lower} size={46} dark>Lower point: the Enclosure</Pill>
          </div>
          {f < T.who2 - 2 ? (
            <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 200, opacity: interpolate(f, [T.who2 - 8, T.who2 - 2], [1, 0], clamp) }}>
              <Rise delay={T.they} dist={14} style={{ fontSize: 88, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 760 }}>
                They surely reached the ring
              </Rise>
            </AbsoluteFill>
          ) : (
            <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 200 }}>
              <Slam delay={T.who2} style={{ fontSize: 100, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>
                Who built it?
              </Slam>
              <div style={{ marginTop: 18 }}>
                <Pill at={T.likely} size={64}>Likely Native Americans</Pill>
              </div>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      ) : null}

      {/* P4 + payoff */}
      {f >= P4[0] && f < P4[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P4[0], P4[1]) }}>
          <Photo p={PHOTOS.p4} left={0} top={560} w={1080} h={1040} from={P4[0]} to={P4[1]} zoom={[1.0, 1.05]} origin="50% 50%" />
          <div style={{ position: "absolute", top: 600, left: 70 }}>
            <Pill at={P4[0] + 8} size={40} dark>{PHOTOS.p4.label}</Pill>
          </div>
          <Credit text={PHOTOS.p4.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 250 }}>
            <Slam delay={T.so2} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH }}>
              Who was first?
            </Slam>
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.noone} text="No one knows." size={140} rot={-6} color={C.gold} />
          </div>
          <div style={{ position: "absolute", top: 1110, left: 0, right: 0, textAlign: "center" }}>
            <Pill at={T.knows + 6} size={44} dark>First documented climb: 1898</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      <CtaCard yt={yt} />
      <Captions words={yt ? TETON_WORDS_YT : TETON_WORDS} hideFrom={ctaAt} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
