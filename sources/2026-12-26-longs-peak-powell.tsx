// "He said no one would ever climb Longs Peak" (slot 2026-12-26, slug longs-peak-powell). Made by the scheduled run Dec 26, 2026.
// Register in tools/videos/src/Root.tsx as "Longs" (yt false) and "LongsYT" (yt true).
// Words: sources/2026-12-26-longs-words.ts and 2026-12-26-longs-words-yt.ts -> copy to src/stories/longs-words.ts and longs-words-yt.ts.
// STORY LOOP: big question = the man who said no one would ever stand on top: was he right, and who was he?
// Stakes = he had tried it himself and failed; he wrote that nothing without wings had been up there.
// Smaller question answered on the way: four years later seven men try; "Did they make it? Yes."
// Head fake / re-hook: "So who proved that first man wrong?" Payoff: "He did. He was one of the seven." (William Byers).
// Then the standard CTA (Dec 16): keyword LONGS / YouTube trailbrief.app/free.
// Photos (public domain, credited on screen): P1 whole Longs Peak (NPS), P2 Longs Peak 1873 (USGS), P3 the summit benchmark (NPS 2011),
// P4 sunrise from the top (NPS 2011). Drawing only between photos (the seven climbers), labeled "Drawing".
// Facts: Lee (USGS, 1917, NPS), Toll (NPS), Rensch (NPS 1935), Holland (NPS 1971), NPS DINO + ROMO pages
// (see videos/2026-12/2026-12-26-longs-peak-powell.facts.md).
import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, SH } from "./cards";
import { Captions, fr } from "./story-kit";
import { LONGS_WORDS } from "./longs-words";
import { LONGS_WORDS_YT } from "./longs-words-yt";

// ---------- photo set (file names in public/library) ----------
export const PHOTOS = {
  p1: { src: "longs-p1-whitecapped.jpg", credit: "Photo: NPS, 2007 (public domain)", label: "Colorado · 14,259 ft", pos: "50% 50%", bw: false },
  p2: { src: "longs-p2-usgs-1873.jpg", credit: "Photo: USGS, 1873 (public domain)", label: "Longs Peak · photo: 1873", pos: "50% 40%", bw: true },
  p3: { src: "longs-p3-summit-benchmark.jpg", credit: "Photo: NPS, 2011 (public domain)", label: "Top of Longs Peak · 2011", pos: "50% 50%", bw: false },
  p4: { src: "longs-p4-summit-sunrise.jpg", credit: "Photo: NPS, 2011 (public domain)", label: "Sunrise from the top · 2011", pos: "50% 50%", bw: false },
};

const ms = (i: number) => LONGS_WORDS[i][1];
const T = {
  longs: fr(ms(11)),
  he1: fr(ms(13)),
  tried: fr(ms(15)),
  failed: fr(ms(19)),
  he2: fr(ms(20)),
  nothing: fr(ms(23)),
  four: fr(ms(31)),
  seven: fr(ms(34)),
  one2: fr(ms(37)),
  lost: fr(ms(41)),
  arm: fr(ms(43)),
  war: fr(ms(47)),
  did: fr(ms(48)),
  yes: fr(ms(52)),
  all: fr(ms(53)),
  top: fr(ms(57)),
  so: fr(ms(58)),
  wrong: fr(ms(64)),
  heDid: fr(ms(65)),
  he3: fr(ms(67)),
  one3: fr(ms(69)),
  cta: fr(ms(73)),
  free: fr(ms(80)),
};
const IG_END = fr(LONGS_WORDS[LONGS_WORDS.length - 1][2]);
const YT_CTA = fr(LONGS_WORDS_YT[73][1]);
const YT_END = fr(LONGS_WORDS_YT[LONGS_WORDS_YT.length - 1][2]);
export const LONGS_FRAMES = IG_END + 30;
export const LONGS_YT_FRAMES = YT_END + 30;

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

// ---------- Drawing: seven climbers on a slope (one highlighted for the Powell beat) ----------
const Climber: React.FC<{ x: number; y: number; o: number; hi: number }> = ({ x, y, o, hi }) => {
  const col = hi > 0 ? C.gold : C.cream;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={o}>
      {hi > 0 ? <circle cx={0} cy={-62} r={70 + 8 * hi} fill="none" stroke={C.gold} strokeWidth={6} opacity={hi} /> : null}
      <circle cx={0} cy={-104} r={15} fill={col} />
      <path d="M 0 -88 L -4 -44" stroke={col} strokeWidth={11} strokeLinecap="round" />
      <path d="M -4 -44 L -18 0 M -4 -44 L 12 -2" stroke={col} strokeWidth={10} strokeLinecap="round" />
      <path d="M -1 -78 L 16 -58 L 22 -40" stroke={col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* pack */}
      <rect x={-22} y={-90} width={16} height={34} rx={5} fill={col} opacity={0.85} />
    </g>
  );
};

const SevenClimbers: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [T.four - 6, T.four + 10], [0, 1], clamp);
  const hi = f >= T.one2 ? interpolate(f, [T.one2, T.one2 + 8], [0, 1], clamp) : 0;
  // slope rising to the right; the seven stand along it
  const x0 = 150;
  const y0 = 1235;
  const step = 112;
  const rise = 46;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={`M -20 1290 L ${x0 - 60} ${y0 + 28} L 1100 ${y0 - 7 * rise} L 1100 1500 L -20 1500 Z`} fill="#6F6274" stroke="#2A1D2A" strokeWidth={8} strokeLinejoin="round" opacity={draw} />
      {Array.from({ length: 7 }).map((_, i) => {
        const o = interpolate(f, [T.seven + i * 2, T.seven + i * 2 + 6], [0, 1], clamp);
        return <Climber key={i} x={x0 + i * step} y={y0 - i * rise + 4} o={o * draw} hi={i === 3 ? hi : 0} />;
      })}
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
              LONGS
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

export const LongsStoryYT: React.FC = () => <LongsStory yt />;

export const LongsStory: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const f = useCurrentFrame();
  const ctaAt = yt ? YT_CTA : T.cta;

  const P1 = [0, T.he1 + 6];
  const P2 = [T.he1 - 8, T.four + 6];
  const S2 = [T.he1 - 4, T.he2 + 2];
  const S3 = [T.he2 - 4, T.four + 6];
  const S4 = [T.four - 6, T.did + 6];
  const P3 = [T.did - 8, T.so + 8];
  const S6 = [T.so - 6, T.heDid + 6];
  const P4 = [T.heDid - 8, ctaAt + 8];

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* P1 + hook: the whole of Longs Peak, headline above the peak */}
      {f < P1[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P1[0], P1[1]) }}>
          <Photo p={PHOTOS.p1} left={0} top={660} w={1080} h={940} from={P1[0]} to={P1[1]} zoom={[1.0, 1.05]} origin="50% 55%" />
          <Credit text={PHOTOS.p1.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 250 }}>
            <div style={{ fontSize: 50, lineHeight: 1, color: C.muted, textShadow: SH, letterSpacing: "0.06em", marginBottom: 10 }}>One man predicted</div>
            <div style={{ fontSize: 88, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 940 }}>No one would ever</div>
            <div style={{ fontSize: 88, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 940 }}>stand on top of</div>
            <div style={{ fontSize: 132, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 940, marginTop: 6 }}>Longs Peak</div>
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 690, left: 70, opacity: interpolate(f, [T.longs - 6, T.longs + 4], [0, 1], clamp) }}>
            <Pill at={T.longs} size={40} dark>{PHOTOS.p1.label}</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* P2: Longs Peak in 1873 (USGS), framed like a print; dims under the quote card */}
      {f >= P2[0] && f < P2[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P2[0], P2[1]) }}>
          <Photo p={PHOTOS.p2} left={60} top={600} w={960} h={700} from={P2[0]} to={P2[1]} zoom={[1.0, 1.05]} fit="cover" frame />
          <AbsoluteFill style={{ backgroundColor: "#14081A", opacity: interpolate(f, [S3[0], S3[0] + 10], [0, 0.72], clamp) }} />
          <div style={{ position: "absolute", top: 560, left: 70, opacity: interpolate(f, [S3[0], S3[0] + 8], [1, 0], clamp) }}>
            <Pill at={P2[0] + 8} size={40} dark>{PHOTOS.p2.label}</Pill>
          </div>
          <Credit text={PHOTOS.p2.credit} />
        </AbsoluteFill>
      ) : null}

      {/* S2: 1864, he tries it himself and fails */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S2[0], S2[1]), alignItems: "center", paddingTop: 250 }}>
          <Slam delay={T.he1} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
            1864
          </Slam>
          <Rise delay={T.tried} dist={14} style={{ fontSize: 66, color: C.cream, textShadow: SH, width: 980 }}>
            He tries it himself
          </Rise>
          <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.failed} text="He fails." size={140} rot={-7} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S3: his words, 1864 (quote card over the dimmed 1873 photo) */}
      {f >= S3[0] && f < S3[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S3[0], S3[1]), alignItems: "center", paddingTop: 300 }}>
          <Rise delay={T.he2} dist={14} style={{ fontSize: 60, color: C.muted, textShadow: SH, letterSpacing: "0.06em" }}>
            He wrote:
          </Rise>
          <Rise delay={T.nothing - 4} dist={14} style={{ marginTop: 40, fontSize: 84, lineHeight: 1.02, color: C.cream, textShadow: SH, width: 900 }}>
            “…no living creature, unless it had <span style={{ color: C.gold }}>wings to fly</span>, was ever upon its summit.”
          </Rise>
          <Rise delay={T.nothing + 14} dist={10} style={{ marginTop: 36, fontFamily: BODY, fontWeight: 600, fontSize: 38, textTransform: "none", color: C.gold, textShadow: SH }}>
            a newspaper man, 1864
          </Rise>
        </AbsoluteFill>
      ) : null}

      {/* S4: 1868, seven men try (drawing); one of them, John Wesley Powell, lost an arm in the Civil War */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S4[0], S4[1]), backgroundColor: `rgba(42,22,51,${interpolate(f, [S4[0], S4[0] + 10], [0, 0.94], clamp).toFixed(3)})` }}>
          <SevenClimbers />
          <Note text="Drawing" top={1250} />
          {f < T.one2 - 2 ? (
            <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 260, opacity: interpolate(f, [T.one2 - 8, T.one2 - 2], [1, 0], clamp) }}>
              <Slam delay={T.four} style={{ fontSize: 150, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
                1868
              </Slam>
              <Rise delay={T.seven} dist={14} style={{ fontSize: 80, color: C.cream, textShadow: SH, marginTop: 10 }}>
                Seven men try
              </Rise>
            </AbsoluteFill>
          ) : (
            <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
              <Rise delay={T.one2} dist={14} style={{ fontSize: 52, color: C.muted, textShadow: SH, letterSpacing: "0.06em" }}>
                One of the seven
              </Rise>
              <Slam delay={T.lost} style={{ fontSize: 108, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980, marginTop: 6 }}>
                John Wesley Powell
              </Slam>
              <div style={{ marginTop: 26, width: 940 }}>
                <Pill at={T.arm} size={54}>Lost his right arm in the Civil War</Pill>
              </div>
              <Rise delay={T.war + 8} dist={10} style={{ marginTop: 26, fontFamily: BODY, fontWeight: 600, fontSize: 40, textTransform: "none", color: C.cream, textShadow: SH }}>
                Next year: boats through the Grand Canyon
              </Rise>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      ) : null}

      {/* P3: did they make it? The summit benchmark */}
      {f >= P3[0] && f < P3[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P3[0], P3[1]) }}>
          <Photo p={PHOTOS.p3} left={90} top={440} w={900} h={840} from={P3[0]} to={P3[1]} zoom={[1.0, 1.05]} fit="cover" frame />
          <div style={{ position: "absolute", top: 410, left: 70 }}>
            <Pill at={P3[0] + 8} size={40} dark>{PHOTOS.p3.label}</Pill>
          </div>
          <Credit text={PHOTOS.p3.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 240 }}>
            <Slam delay={T.did} style={{ fontSize: 112, lineHeight: 0.9, color: C.cream, textShadow: SH }}>
              Did they make it?
            </Slam>
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 700, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.yes} text="Yes." size={170} rot={-8} color={C.gold} />
          </div>
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center" }}>
            <Pill at={T.all} size={56}>Aug 23, 1868 · All seven on top</Pill>
          </div>
          <div style={{ position: "absolute", top: 1110, left: 0, right: 0, textAlign: "center" }}>
            <Pill at={T.top} size={42} dark>First recorded climb</Pill>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S6: head fake / re-hook */}
      {f >= S6[0] && f < S6[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S6[0], S6[1]), alignItems: "center", justifyContent: "center", paddingBottom: 260, backgroundColor: `rgba(42,22,51,${interpolate(f, [S6[0], S6[0] + 10], [0, 0.94], clamp).toFixed(3)})` }}>
          <Slam delay={T.so} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 960 }}>
            So who proved
          </Slam>
          <Rise delay={T.so + 8} dist={14} style={{ fontSize: 120, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 960 }}>
            that first man wrong?
          </Rise>
        </AbsoluteFill>
      ) : null}

      {/* P4 + payoff: sunrise from the top */}
      {f >= P4[0] && f < P4[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, P4[0], P4[1]) }}>
          <Photo p={PHOTOS.p4} left={0} top={640} w={1080} h={960} from={P4[0]} to={P4[1]} zoom={[1.0, 1.05]} origin="50% 50%" />
          <div style={{ position: "absolute", top: 680, left: 70 }}>
            <Pill at={P4[0] + 8} size={40} dark>{PHOTOS.p4.label}</Pill>
          </div>
          <Credit text={PHOTOS.p4.credit} />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 230 }}>
            <Stamp at={T.heDid} text="He did." size={130} rot={-6} color={C.gold} />
            <div style={{ marginTop: 30 }}>
              <Pill at={T.he3} size={76} dark>William Byers</Pill>
            </div>
            <Rise delay={T.one3} dist={12} style={{ marginTop: 22, fontSize: 50, color: C.cream, textShadow: SH, width: 960 }}>
              Said no one would · One of the seven
            </Rise>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      <CtaCard yt={yt} />
      <Captions words={yt ? LONGS_WORDS_YT : LONGS_WORDS} hideFrom={ctaAt} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
