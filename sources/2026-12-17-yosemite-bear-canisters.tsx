// "Why Yosemite makes you carry a bear canister" (slot 2026-12-17, slug yosemite-bear-canisters). Made by the scheduled run Dec 17, 2026.
// Register in tools/videos/src/Root.tsx as "BearCan" (yt false) and "BearCanYT" (yt true).
// Words: sources/2026-12-17-bear-words.ts and 2026-12-17-bear-words-yt.ts -> copy to src/stories/bear-words.ts and bear-words-yt.ts. Music: 2026-12-03-lofi_house_music.py --seconds 34.7 --seed 351 --drop 15.37,17.59 --hit 17.59, MUSIC_GAIN=0.3.
// Photos (copy to tools/videos/public/library/): cathedral-range.jpg; bear-trashcan-1944-crop.jpg (border cropped from
// library/photos/bear-trashcan-1944.jpg); bear-canister-crop.jpg (hands + canister only, from library/photos/bear-canister-usgs.jpg,
// crop box 1245,830,1940,1720: no face, no brand label).
// STORY LOOP: big question (hook) = if hanging food is illegal, where does your food go? Stakes = fine up to $5,000.
// Smaller question "Why so strict?" answered (car windows, ~1,600 incidents in 1998). Head fake: "keep it in your tent? No. Never."
// Re-hook: overnight in the wilderness you need a bear can (food, trash, even sunscreen). Payoff: on the ground 100+ ft from camp,
// pots on top as a bear alarm. Then the standard CTA (Dec 16): Instagram/TikTok/Facebook "Comment YOSEMITE ...", YouTube "trailbrief.app/free".
// Facts: NPS Yosemite pages only (see videos/2026-12/2026-12-17-yosemite-bear-canisters.facts.md).
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, SH } from "./cards";
import { Captions, PhotoScene, fr } from "./story-kit";
import { BEAR_WORDS } from "./bear-words";
import { BEAR_WORDS_YT } from "./bear-words-yt";

const ms = (i: number) => BEAR_WORDS[i][1];
const T = {
  tree: fr(ms(5)),
  yose: fr(ms(7)),
  illegal: fr(ms(9)),
  brk: fr(ms(10)),
  fine: fr(ms(16)),
  money: fr(ms(21)),
  why: fr(ms(22)),
  bears: fr(ms(25)),
  smash: fr(ms(27)),
  car: fr(ms(28)),
  windows: fr(ms(29)),
  y1998: fr(ms(33)),
  about: fr(ms(37)),
  num: fr(ms(38)),
  so: fr(ms(41)),
  tent: fr(ms(47)),
  no: fr(ms(48)),
  never: fr(ms(49)),
  sleep: fr(ms(50)),
  you: fr(ms(55)),
  can: fr(ms(58)),
  food: fr(ms(60)),
  trash: fr(ms(61)),
  sun: fr(ms(63)),
  inside: fr(ms(65)),
  set: fr(ms(66)),
  hundred: fr(ms(70)),
  camp: fr(ms(73)),
  pots: fr(ms(74)),
  alarm: fr(ms(81)),
  cta: fr(ms(82)),
  free: fr(ms(89)),
};
const IG_END = fr(BEAR_WORDS[BEAR_WORDS.length - 1][2]);
const YT_CTA = fr(BEAR_WORDS_YT[82][1]);
const YT_END = fr(BEAR_WORDS_YT[BEAR_WORDS_YT.length - 1][2]);
export const BEAR_FRAMES = IG_END + 30;
export const BEAR_YT_FRAMES = YT_END + 30;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const N = 14; // ~0.5 s crossfades
const fade = (f: number, from: number, to: number, n = N) =>
  Math.min(from <= 0 ? 1 : interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);
const RED = "#FF6B5B";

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
        backgroundColor: "rgba(20,8,26,0.55)",
      }}
    >
      {text}
    </div>
  );
};

// ---------- S1 drawing: a branch with a food bag hanging on a rope (code-drawn) ----------
const HangingBag: React.FC = () => {
  const f = useCurrentFrame();
  const swing = Math.sin(f * 0.12) * 5;
  const drop = interpolate(f, [0, 14], [-260, 0], { ...clamp });
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      {/* branch from the left edge */}
      <path d="M -20 640 C 200 630 420 600 760 585" stroke="#1B0E22" strokeWidth={34} strokeLinecap="round" fill="none" />
      <path d="M -20 640 C 200 630 420 600 760 585" stroke="#5A3A2E" strokeWidth={22} strokeLinecap="round" fill="none" />
      {[120, 250, 380, 500, 640].map((x, i) => (
        <g key={i} transform={`translate(${x} ${636 - x * 0.07})`}>
          {[-50, -25, 0, 25, 50].map((a, j) => (
            <line key={j} x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 70} y2={-Math.cos((a * Math.PI) / 180) * 70 - 10} stroke="#2E5A3A" strokeWidth={9} strokeLinecap="round" />
          ))}
        </g>
      ))}
      <g transform={`rotate(${swing.toFixed(2)} 560 600) translate(0 ${drop.toFixed(1)})`}>
        <line x1={560} y1={600} x2={560} y2={870} stroke={C.cream} strokeWidth={6} />
        <path d="M 470 880 Q 560 850 650 880 L 670 1080 Q 560 1120 450 1080 Z" fill={C.amber} stroke="#1B0E22" strokeWidth={8} strokeLinejoin="round" />
        <path d="M 478 905 Q 560 885 642 905" stroke="#1B0E22" strokeWidth={6} fill="none" />
        <text x={560} y={1010} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={60} fill={C.plum}>FOOD</text>
      </g>
    </svg>
  );
};

// ---------- S3b drawing: car, window cracks, a paw ----------
const Car: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const crack = interpolate(f, [at, at + 6], [0, 1], clamp);
  const shake = f >= at && f < at + 10 ? Math.sin((f - at) * 2.4) * (10 - (f - at)) : 0;
  const paw = interpolate(f, [at - 10, at], [140, 0], clamp);
  const cracks: [number, number][] = [
    [-120, -40], [-90, 60], [-20, -90], [40, -70], [110, -10], [90, 70], [10, 95], [-60, 90],
  ];
  return (
    <svg width={1000} height={620} viewBox="0 0 1000 620" style={{ transform: `translateX(${shake.toFixed(1)}px)` }}>
      {/* body */}
      <path d="M 70 420 L 90 330 Q 110 300 160 296 L 300 290 L 390 170 Q 410 150 450 150 L 700 150 Q 740 150 760 180 L 840 296 L 900 304 Q 940 312 940 360 L 940 420 Q 940 440 920 440 L 90 440 Q 70 440 70 420 Z" fill={C.cream} stroke="#1B0E22" strokeWidth={10} strokeLinejoin="round" />
      {/* windows */}
      <path d="M 320 290 L 405 180 L 560 180 L 560 290 Z" fill="#9CC3D8" stroke="#1B0E22" strokeWidth={8} strokeLinejoin="round" />
      <path d="M 590 180 L 730 180 L 805 290 L 590 290 Z" fill="#9CC3D8" stroke="#1B0E22" strokeWidth={8} strokeLinejoin="round" />
      {/* wheels */}
      {[230, 770].map((x) => (
        <g key={x}>
          <circle cx={x} cy={445} r={78} fill="#1B0E22" />
          <circle cx={x} cy={445} r={34} fill={C.muted} />
        </g>
      ))}
      {/* cracks on the front side window */}
      <g transform="translate(470 238)" opacity={crack}>
        {cracks.map(([x, y], i) => (
          <polyline key={i} points={`0,0 ${x * 0.45 * crack},${y * 0.45 * crack + (i % 2 ? 8 : -8)} ${x * crack},${y * crack}`} fill="none" stroke="#1B0E22" strokeWidth={5} strokeLinejoin="round" />
        ))}
        <circle cx={0} cy={0} r={46 * crack} fill="none" stroke="#1B0E22" strokeWidth={4} />
      </g>
      {/* a bear's paw pressing on the window */}
      <g transform={`translate(${470 + paw} ${238 - paw * 0.3})`} opacity={interpolate(f, [at - 10, at - 4], [0, 1], clamp)}>
        <ellipse cx={0} cy={22} rx={44} ry={36} fill="#3B2418" />
        {[-48, -18, 14, 44].map((x, i) => (
          <ellipse key={i} cx={x} cy={-30 - (i === 1 || i === 2 ? 12 : 0)} rx={16} ry={20} fill="#3B2418" />
        ))}
      </g>
    </svg>
  );
};

// ---------- S5 drawing: a tent with food inside ----------
const Tent: React.FC = () => (
  <svg width={760} height={560} viewBox="0 0 760 560">
    <path d="M 40 520 L 380 60 L 720 520 Z" fill={C.amber} stroke="#1B0E22" strokeWidth={12} strokeLinejoin="round" />
    <path d="M 380 60 L 380 520" stroke="#1B0E22" strokeWidth={6} opacity={0.4} />
    <path d="M 250 520 L 380 250 L 510 520 Z" fill="#1B0E22" />
    <path d="M 300 515 Q 380 470 460 515 L 470 430 Q 380 400 290 430 Z" fill={C.gold} stroke={C.plum} strokeWidth={5} />
    <text x={380} y={490} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={44} fill={C.plum}>FOOD</text>
    <line x1={10} y1={524} x2={750} y2={524} stroke={C.cream} strokeWidth={6} opacity={0.5} />
  </svg>
);

// ---------- S7 drawing: tent ---- 100+ ft ---- canister with pots on top ----------
const CampDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = interpolate(f, [T.set + 6, T.hundred + 4], [0, 1], clamp);
  const potsIn = spring({ frame: f - T.pots, fps, config: { damping: 9, stiffness: 160, mass: 0.7 } });
  const potsY = interpolate(potsIn, [0, 1], [-360, 0]);
  const rattle = f >= T.alarm ? Math.sin((f - T.alarm) * 1.6) * Math.max(0, 6 - (f - T.alarm) * 0.25) : 0;
  const ring = f >= T.alarm ? ((f - T.alarm) % 18) / 18 : 0;
  const x0 = 250, x1 = 800, gy = 760;
  return (
    <svg width={1080} height={900} viewBox="0 0 1080 900">
      <line x1={40} y1={gy} x2={1040} y2={gy} stroke={C.cream} strokeWidth={6} opacity={0.45} />
      {/* tent */}
      <g transform={`translate(${x0 - 150} ${gy - 230})`}>
        <path d="M 0 230 L 150 10 L 300 230 Z" fill={C.amber} stroke="#1B0E22" strokeWidth={9} strokeLinejoin="round" />
        <path d="M 95 230 L 150 115 L 205 230 Z" fill="#1B0E22" />
      </g>
      <text x={x0} y={gy + 70} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={54} fill={C.cream}>CAMP</text>
      {/* canister */}
      <g transform={`translate(${x1} ${gy}) rotate(${rattle.toFixed(2)} 0 0)`}>
        <rect x={-70} y={-190} width={140} height={190} rx={16} fill="#1B0E22" stroke={C.cream} strokeWidth={6} />
        <rect x={-70} y={-150} width={140} height={22} fill={C.gold} />
        <ellipse cx={0} cy={-190} rx={70} ry={16} fill="#3A2A44" stroke={C.cream} strokeWidth={6} />
        {/* pots */}
        <g transform={`translate(0 ${potsY.toFixed(1)})`} opacity={f >= T.pots - 2 ? 1 : 0}>
          <path d="M -80 -206 L -66 -268 L 66 -268 L 80 -206 Z" fill={C.muted} stroke="#1B0E22" strokeWidth={6} strokeLinejoin="round" />
          <line x1={80} y1={-250} x2={140} y2={-262} stroke="#1B0E22" strokeWidth={10} strokeLinecap="round" />
          <path d="M -56 -272 L -46 -316 L 46 -316 L 56 -272 Z" fill={C.cream} stroke="#1B0E22" strokeWidth={6} strokeLinejoin="round" />
        </g>
        {f >= T.alarm ? (
          <g opacity={1 - ring} transform="translate(0 -260)">
            <path d={`M ${-120 - ring * 60} -40 Q ${-150 - ring * 60} 20 ${-120 - ring * 60} 80`} stroke={C.gold} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M ${120 + ring * 60} -40 Q ${150 + ring * 60} 20 ${120 + ring * 60} 80`} stroke={C.gold} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
      </g>
      <text x={x1} y={gy + 70} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={54} fill={C.cream}>BEAR CAN</text>
      {/* measure line */}
      <g opacity={line > 0 ? 1 : 0}>
        <line x1={x0 + 120} y1={gy - 60} x2={x0 + 120 + (x1 - 100 - x0 - 120) * line} y2={gy - 60} stroke={C.gold} strokeWidth={8} strokeDasharray="22 16" strokeLinecap="round" />
        <line x1={x0 + 120} y1={gy - 90} x2={x0 + 120} y2={gy - 30} stroke={C.gold} strokeWidth={8} />
        {line >= 1 ? <line x1={x1 - 100} y1={gy - 90} x2={x1 - 100} y2={gy - 30} stroke={C.gold} strokeWidth={8} /> : null}
      </g>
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
              YOSEMITE
            </div>
            <Rise delay={T.free} dist={14} style={{ marginTop: 26, fontSize: 58, color: C.cream, letterSpacing: "0.04em", width: 960 }}>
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

// Small archive print (framed) with a custom size, for the two small/cropped photos.
const Print: React.FC<{ src: string; from: number; to: number; width: number; aspect: number; top: number; rot?: number; credit: string; zoom?: [number, number]; color?: boolean; origin?: string; children?: React.ReactNode }> = ({
  src,
  from,
  to,
  width,
  aspect,
  top,
  rot = -1.5,
  credit,
  zoom = [1.0, 1.06],
  color = false,
  origin = "50% 50%",
  children,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const op = fade(f, from, to);
  const z = interpolate(f, [from, to], zoom, clamp);
  const file = staticFile(`library/${src}`);
  const grade = color ? "saturate(1.05) contrast(1.04)" : "sepia(0.35) contrast(1.1) brightness(0.95)";
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ backgroundColor: C.plum }}>
        <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `${grade} blur(30px) brightness(0.42)`, transform: "scale(1.25)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: (1080 - width) / 2, top, width, padding: "14px 14px 0", backgroundColor: C.cream, boxShadow: "0 30px 80px rgba(8,2,12,0.6)", transform: `rotate(${rot}deg)` }}>
        <div style={{ overflow: "hidden", position: "relative", width: width - 28, height: (width - 28) / aspect }}>
          <Img src={file} style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", filter: grade, transform: `scale(${z.toFixed(4)})`, transformOrigin: origin }} />
        </div>
        <div style={{ padding: "8px 4px 10px", fontFamily: BODY, fontWeight: 500, fontSize: 21, lineHeight: 1.3, color: C.sub }}>{credit}</div>
      </div>
      {children}
    </AbsoluteFill>
  );
};

const Chip: React.FC<{ at: number; label: string }> = ({ at, label }) => {
  const f = useCurrentFrame();
  if (f < at - 2) return <div style={{ width: 10 }} />;
  return (
    <div style={{ ...UP, fontSize: 64, lineHeight: 1, backgroundColor: C.gold, color: C.plum, borderRadius: 16, padding: "14px 26px 6px", transform: `scale(${pop(f, at).toFixed(3)})`, boxShadow: "0 10px 30px rgba(8,2,12,0.5)" }}>
      {label}
    </div>
  );
};

export const BearCanStoryYT: React.FC = () => <BearCanStory yt />;

export const BearCanStory: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const f = useCurrentFrame();
  const S1 = [0, T.brk + 6];
  const S2 = [T.brk - 8, T.why + 6];
  const S3a = [T.why - 8, T.car + 2];
  const S3b = [T.car - 12, T.y1998 + 6];
  const S4 = [T.y1998 - 8, T.so + 6];
  const S5 = [T.so - 8, T.sleep + 6];
  const S6 = [T.sleep - 8, T.set + 6];
  const S7 = [T.set - 8, (yt ? YT_CTA : T.cta) + 8];

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* ---------- S1 hook: Yosemite wilderness photo + hanging food bag + ILLEGAL ---------- */}
      <PhotoScene src="cathedral-range.jpg" from={S1[0]} to={S1[1]} credit="Photo: NPS / E.P. Menning, 1967 · Cathedral Range, Yosemite" focus="42% 50%" zoom={[1.06, 1.14]} origin="45% 40%" />
      {f < S1[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S1[0], S1[1]) }}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,8,26,0.7) 0%, rgba(20,8,26,0.25) 40%, rgba(20,8,26,0.15) 60%, rgba(20,8,26,0.6) 100%)" }} />
          <HangingBag />
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 250 }}>
            <div style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>Hang your food</div>
            <div style={{ fontSize: 120, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>in a tree?</div>
          </AbsoluteFill>
          <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 900 }}>
            <Stamp at={T.illegal} text="Illegal" size={170} rot={-8} />
          </AbsoluteFill>
          {f >= T.yose ? (
            <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 1100 }}>
              <div style={{ transform: `scale(${pop(f, T.yose).toFixed(3)})`, backgroundColor: C.gold, color: C.plum, fontSize: 64, borderRadius: 14, padding: "10px 30px 2px" }}>In Yosemite</div>
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ---------- S2 stakes: fine up to $5,000 ---------- */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S2[0], S2[1]), alignItems: "center", paddingTop: 430 }}>
          <Rise delay={T.brk} dist={18} style={{ fontSize: 76, color: C.cream, textShadow: SH, width: 940, lineHeight: 1 }}>
            Break the food rules
          </Rise>
          {f >= T.fine ? (
            <Rise delay={T.fine} dist={16} style={{ marginTop: 60, fontSize: 70, letterSpacing: "0.1em", color: C.muted, textShadow: SH }}>
              Fine: up to
            </Rise>
          ) : null}
          {f >= T.money ? (
            <Slam delay={T.money} style={{ marginTop: 6, fontSize: 280, lineHeight: 0.9, color: C.gold, textShadow: SH }}>
              $5,000
            </Slam>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ---------- S3a "Why so strict?" + a Yosemite bear in the trash (1944-45) ---------- */}
      <Print src="bear-trashcan-1944-crop.jpg" from={S3a[0]} to={S3a[1] + N} width={900} aspect={1885 / 1262} top={560} rot={-1.5} credit="Courtesy Yosemite National Park, YOSE-07943 · photo: 1944–45" zoom={[1.45, 1.7]} origin="37% 63%">
        <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 260 }}>
          <div style={{ opacity: interpolate(f, [T.car - 16, T.car - 8], [1, 0], clamp) }}>
            <Slam delay={T.why} style={{ fontSize: 150, lineHeight: 0.92, color: C.cream, textShadow: SH, width: 980 }}>
              Why so strict?
            </Slam>
          </div>
        </AbsoluteFill>
        {f >= T.why + 10 ? (
          <div style={{ position: "absolute", left: 100, top: 1085, transform: "rotate(-3deg)", opacity: interpolate(f, [T.car - 16, T.car - 8], [1, 0], clamp) }}>
            <div style={{ ...UP, display: "inline-block", backgroundColor: C.gold, color: C.plum, fontSize: 50, padding: "8px 22px 0", borderRadius: 10, transform: `scale(${pop(f, T.why + 10).toFixed(3)})` }}>Bear eating out of a trash can · 1944–45</div>
          </div>
        ) : null}
      </Print>

      {/* ---------- S3b bears break car windows ---------- */}
      {f >= S3b[0] && f < S3b[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S3b[0], S3b[1]), alignItems: "center", paddingTop: 300 }}>
          <Rise delay={T.car - 6} dist={16} style={{ fontSize: 110, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>Bears break</Rise>
          <Rise delay={T.windows - 4} dist={16} style={{ fontSize: 110, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>car windows</Rise>
          <Rise delay={T.windows + 10} dist={12} style={{ marginTop: 12, fontSize: 64, color: C.muted, textShadow: SH }}>to get food</Rise>
          <div style={{ marginTop: 70 }}>
            <Car at={T.windows} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ---------- S4 1998: about 1,600 bear incidents ---------- */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S4[0], S4[1]), alignItems: "center", paddingTop: 420 }}>
          <Rise delay={T.y1998} dist={18} style={{ fontSize: 70, letterSpacing: "0.12em", color: C.muted, textShadow: SH }}>
            Yosemite · 1998
          </Rise>
          <div style={{ marginTop: 20, fontSize: 70, color: C.cream, textShadow: SH, opacity: interpolate(f, [T.about - 4, T.about + 4], [0, 1], clamp) }}>About</div>
          <div style={{ fontSize: 290, lineHeight: 0.9, color: C.gold, textShadow: SH, fontVariantNumeric: "tabular-nums", opacity: interpolate(f, [T.about, T.about + 4], [0, 1], clamp) }}>
            {Math.round(interpolate(f, [T.about, T.num + 12], [0, 1600], clamp)).toLocaleString("en-US")}
          </div>
          <Rise delay={T.num + 10} dist={16} style={{ marginTop: 10, fontSize: 90, color: C.cream, textShadow: SH }}>
            bear incidents
          </Rise>
          <Rise delay={T.num + 16} dist={10} style={{ marginTop: 18, fontFamily: BODY, fontWeight: 500, fontSize: 34, textTransform: "none", color: C.muted, width: 820, lineHeight: 1.3 }}>
            The park's highest year (NPS)
          </Rise>
        </AbsoluteFill>
      ) : null}

      {/* ---------- S5 head fake: keep it in your tent? NO. NEVER. ---------- */}
      {f >= S5[0] && f < S5[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S5[0], S5[1]), alignItems: "center", paddingTop: 260 }}>
          <div style={{ fontSize: 100, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 980 }}>Keep your food</div>
          <div style={{ fontSize: 100, lineHeight: 0.95, color: C.gold, textShadow: SH, width: 980 }}>in your tent?</div>
          <div style={{ marginTop: 60, position: "relative" }}>
            <Tent />
            {f >= T.no ? (
              <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", left: 0, top: 0 }}>
                <line x1={140} y1={80} x2={140 + 480 * interpolate(f, [T.no, T.no + 5], [0, 1], clamp)} y2={80 + 440 * interpolate(f, [T.no, T.no + 5], [0, 1], clamp)} stroke={RED} strokeWidth={34} strokeLinecap="round" />
                {f >= T.no + 4 ? (
                  <line x1={620} y1={80} x2={620 - 480 * interpolate(f, [T.no + 4, T.no + 9], [0, 1], clamp)} y2={80 + 440 * interpolate(f, [T.no + 4, T.no + 9], [0, 1], clamp)} stroke={RED} strokeWidth={34} strokeLinecap="round" />
                ) : null}
              </svg>
            ) : null}
          </div>
          <div style={{ position: "absolute", top: 1080, left: 0, right: 0, textAlign: "center" }}>
            <Stamp at={T.never} text="Never" size={150} rot={-6} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ---------- S6 re-hook: overnight in the wilderness -> bear can (photo: Yosemite, USGS, hands + canister only) ---------- */}
      <Print src="bear-canister-crop.jpg" from={S6[0]} to={S6[1]} width={640} aspect={695 / 890} top={380} rot={1.2} color credit="Photo: USGS · storing food in a bear canister, Yosemite (cropped)" zoom={[1.0, 1.08]}>
        <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 196 }}>
          <Rise delay={T.sleep} dist={14} style={{ fontSize: 66, lineHeight: 1, color: C.cream, textShadow: SH, width: 980 }}>
            Overnight in the wilderness?
          </Rise>
        </AbsoluteFill>
        {f >= T.can - 2 ? (
          <div style={{ position: "absolute", left: 140, top: 470, transform: `rotate(-4deg) scale(${pop(f, T.can - 2).toFixed(3)})`, transformOrigin: "0% 50%" }}>
            <div style={{ ...UP, display: "inline-block", backgroundColor: C.gold, color: C.plum, fontSize: 84, padding: "8px 28px 0", borderRadius: 12, lineHeight: 1 }}>Bear can</div>
            <div style={{ ...UP, marginTop: 8, display: "block", width: "fit-content", backgroundColor: "rgba(20,8,26,0.88)", color: C.cream, fontSize: 50, padding: "6px 20px 2px", borderRadius: 10 }}>Required</div>
          </div>
        ) : null}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", gap: 22 }}>
          <Chip at={T.food} label="Food" />
          <Chip at={T.trash} label="Trash" />
          <Chip at={T.sun} label="Sunscreen" />
        </div>
      </Print>

      {/* ---------- S7 payoff: 100+ ft from camp, pots on top = bear alarm ---------- */}
      {f >= S7[0] && f < S7[1] ? (
        <AbsoluteFill style={{ ...UP, opacity: fade(f, S7[0], S7[1]), alignItems: "center", paddingTop: 230 }}>
          {f < T.pots ? (
            <>
              <Rise delay={T.set} dist={16} style={{ fontSize: 66, letterSpacing: "0.08em", color: C.muted, textShadow: SH }}>
                NPS tip: set it on the ground
              </Rise>
              <Slam delay={T.hundred} style={{ marginTop: 6, fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
                100+ ft
              </Slam>
              <Rise delay={T.hundred + 6} dist={14} style={{ fontSize: 70, color: C.cream, textShadow: SH }}>
                from camp
              </Rise>
            </>
          ) : (
            <>
              <Rise delay={T.pots} dist={16} style={{ fontSize: 80, color: C.cream, textShadow: SH, width: 980 }}>
                Pots on top
              </Rise>
              {f >= T.alarm ? (
                <Slam delay={T.alarm} style={{ marginTop: 6, fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
                  = Bear alarm
                </Slam>
              ) : null}
            </>
          )}
          <div style={{ position: "absolute", top: 380, left: 0 }}>
            <CampDiagram />
          </div>
        </AbsoluteFill>
      ) : null}

      <CtaCard yt={yt} />
      <Captions words={yt ? BEAR_WORDS_YT : BEAR_WORDS} hideFrom={yt ? YT_CTA : T.cta} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
