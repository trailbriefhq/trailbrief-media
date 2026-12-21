// "Would you trust AI to plan your Mount Whitney hike?" (slot 2026-12-21, slug how-a-trip-pass-is-made). Made by the scheduled run Dec 21, 2026.
// Website video (the week's website slot). Register in tools/videos/src/Root.tsx as "TripPass" (yt false) and "TripPassYT" (yt true).
// Words: sources/2026-12-21-trip-pass-words.ts and -words-yt.ts -> copy to src/stories/tp-words.ts and tp-words-yt.ts.
// STORY LOOP (practical question): big question = would you trust AI to plan your hike? Stakes = one wrong permit date and you
// could miss the lottery. Smaller questions: how does a plan get made (trip form -> AI draft). Head fake: "Then it goes straight
// to you? No." Re-hook + payoff: Bryce checks every permit date on the official pages and looks over every plan himself before
// it's sent ("AI drafts. A person checks."). Then the standard CTA (Dec 16): keyword WHITNEY / YouTube trailbrief.app/free.
// Visuals: Bryce's own 2023 photo of the Mt. Whitney crest (hook), code drawings in between (lottery window, step tracker,
// a simplified copy of the site's own trip form, a draft page, the check list), and real pages of the free sample plan.
// Facts: the site's FAQ, Terms and /start/ page (see videos/2026-12/2026-12-21-how-a-trip-pass-is-made.facts.md).
import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, SH } from "./cards";
import { Captions, fr, Word } from "./story-kit";
import { TP_WORDS } from "./tp-words";
import { TP_WORDS_YT } from "./tp-words-yt";

const W = TP_WORDS as Word[];
const t = (i: number) => fr(W[i][1]);
const T = {
  mount: t(7),
  one: t(10),
  miss: t(17),
  lottery: t(19),
  heres: t(20),
  made: t(26),
  you: t(27),
  trip: t(32),
  two: t(36),
  ai: t(38),
  look: t(40),
  write: t(44),
  draft: t(47),
  then: t(48),
  straight: t(51),
  no: t(54),
  bryce: t(55),
  checks: t(59),
  every: t(60),
  official: t(65),
  pages: t(66),
  then2: t(67),
  looks: t(69),
  every2: t(71),
  plan: t(72),
  himself: t(73),
  sent: t(76),
  cta: t(77),
  free: t(84),
};
const IG_END = fr(W[W.length - 1][2]);
const YT_CTA = fr((TP_WORDS_YT as Word[])[77][1]);
const YT_END = fr((TP_WORDS_YT as Word[])[TP_WORDS_YT.length - 1][2]);
export const TRIPPASS_FRAMES = IG_END + 30;
export const TRIPPASS_YT_FRAMES = YT_END + 30;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const N = 14; // ~0.5 s crossfades
const fade = (f: number, from: number, to: number, n = N) =>
  Math.min(from <= 0 ? 1 : interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);
const RED = "#FF6B5B";
const INK = C.plum;
// content column: x 70-930 (center 500)
const COL: React.CSSProperties = { position: "absolute", left: 70, width: 860 };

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
        backgroundColor: "rgba(20,8,26,0.7)",
      }}
    >
      {text}
    </div>
  );
};

const Pill: React.FC<{ at: number; children: React.ReactNode; size?: number; dark?: boolean; color?: string }> = ({ at, children, size = 60, dark = false, color }) => {
  const f = useCurrentFrame();
  if (f < at - 1) return null;
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        lineHeight: 1,
        backgroundColor: dark ? "rgba(20,8,26,0.88)" : color ?? C.gold,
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

const Note: React.FC<{ text: string; top?: number }> = ({ text, top = 1418 }) => (
  <div style={{ position: "absolute", left: 70, top, fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "rgba(255,241,226,0.82)", textShadow: "0 2px 8px rgba(8,2,12,0.9)" }}>{text}</div>
);

// ---------- S1: Bryce's own photo of the Mt. Whitney crest (portrait 768x1024), framed, slow zoom ----------
const CrestPhoto: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [from, to], [1.0, 1.06], clamp);
  const file = staticFile("library/trailbrief/whitney-east-crest.jpg");
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={file} style={{ position: "absolute", left: -300, top: -200, width: 1680, height: 2320, objectFit: "cover", filter: "blur(30px) brightness(0.5)" }} />
      <div style={{ position: "absolute", left: 90, top: 610, width: 820, height: 940, overflow: "hidden", borderRadius: 18, boxShadow: "0 30px 80px rgba(8,2,12,0.7)" }}>
        <Img src={file} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%", transform: `scale(${z.toFixed(4)})`, transformOrigin: "50% 65%", filter: "saturate(1.05) contrast(1.04)" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- S2 drawing: a lottery window on a year strip, and a "wrong date" pin that lands outside it ----------
const WindowStrip: React.FC = () => {
  const f = useCurrentFrame();
  const x0 = 100;
  const cell = 66.6; // 12 cells across 800 px
  const winA = 1, winB = 2; // the window: one cell
  const pinX = interpolate(f, [T.one + 6, T.miss], [x0 + cell * 1.5, x0 + cell * 4.5], { ...clamp, easing: (v) => 1 - Math.pow(1 - v, 3) });
  const drop = interpolate(f, [T.miss - 4, T.miss + 4], [-40, 0], clamp);
  const missed = f >= T.lottery;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const on = i >= winA && i < winB;
        const o = interpolate(f, [T.one - 6 + i, T.one + i], [0, 1], clamp);
        return (
          <rect key={i} x={x0 + i * cell + 3} y={820} width={cell - 6} height={150} rx={12} fill={on ? C.gold : "rgba(255,241,226,0.14)"} stroke={on ? C.gold : "rgba(255,241,226,0.35)"} strokeWidth={3} opacity={o} />
        );
      })}
      <text x={x0 + cell * 1.5} y={1030} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={40} fill={C.gold} opacity={interpolate(f, [T.one + 4, T.one + 10], [0, 1], clamp)}>
        LOTTERY WINDOW
      </text>
      <g transform={`translate(${pinX.toFixed(1)} ${(800 + drop).toFixed(1)})`} opacity={interpolate(f, [T.one + 6, T.one + 10], [0, 1], clamp)}>
        <path d="M 0 0 C -34 -40 -34 -92 0 -104 C 34 -92 34 -40 0 0 Z" fill={missed ? RED : C.cream} stroke="#14081A" strokeWidth={4} />
        <circle cx={0} cy={-66} r={14} fill="#14081A" />
        <text x={0} y={-124} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={40} fill={missed ? RED : C.cream}>
          WRONG DATE
        </text>
      </g>
    </svg>
  );
};

// ---------- Step tracker (S3-S8): 1 you -> 2 AI draft -> 3 a person checks (hidden until "No.") ----------
const Tracker: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const o = fade(f, from, to);
  const nodes = [
    { x: 180, n: "1", label: "You", sub: "Trip form", at: from + 2, lit: T.you },
    { x: 500, n: "2", label: "AI", sub: "First draft", at: from + 6, lit: T.ai },
    { x: 820, n: "3", label: f >= T.no + 2 ? "A person" : "???", sub: f >= T.no + 2 ? "Checks it" : "", at: from + 10, lit: T.no + 2 },
  ];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1].map((i) => {
          const a = nodes[i], b = nodes[i + 1];
          const prog = interpolate(f, [b.lit - 8, b.lit], [0, 1], clamp);
          return (
            <g key={i}>
              <line x1={a.x + 50} y1={250} x2={b.x - 50} y2={250} stroke="rgba(255,241,226,0.3)" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
              <line x1={a.x + 50} y1={250} x2={a.x + 50 + (b.x - a.x - 100) * prog} y2={250} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            </g>
          );
        })}
        {nodes.map((nd) => {
          const lit = f >= nd.lit;
          const s = pop(f, nd.at);
          const s2 = lit ? interpolate(f, [nd.lit, nd.lit + 4, nd.lit + 8], [1, 1.25, 1], clamp) : 1;
          return (
            <g key={nd.n} transform={`translate(${nd.x} 250) scale(${(s * s2).toFixed(3)})`}>
              <circle r={46} fill={lit ? C.gold : "rgba(20,8,26,0.8)"} stroke={lit ? C.gold : "rgba(255,241,226,0.55)"} strokeWidth={5} />
              <text y={17} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={52} fill={lit ? C.plum : C.cream}>
                {nd.n}
              </text>
            </g>
          );
        })}
      </svg>
      {nodes.map((nd) => {
        const lit = f >= nd.lit;
        return (
          <div key={nd.n} style={{ ...UP, position: "absolute", top: 312, left: nd.x - 150, width: 300, opacity: interpolate(f, [nd.at, nd.at + 6], [0, 1], clamp) }}>
            <div style={{ fontSize: 46, lineHeight: 1, color: lit ? C.gold : C.cream, textShadow: SH }}>{nd.label}</div>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 26, textTransform: "none", color: C.muted, marginTop: 6 }}>{nd.sub}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- S4: a simplified copy of the site's own trip form (step 1 of 2) ----------
const typed = (f: number, text: string, a: number, b: number) => text.slice(0, Math.round(interpolate(f, [a, b], [0, text.length], clamp)));
const Field: React.FC<{ label: string; value: string; caret: boolean }> = ({ label, value, caret }) => (
  <div style={{ marginTop: 26 }}>
    <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.sub }}>{label}</div>
    <div style={{ marginTop: 8, height: 78, borderRadius: 14, border: "3px solid #E4D6DE", display: "flex", alignItems: "center", padding: "0 22px", fontFamily: BODY, fontWeight: 600, fontSize: 36, color: INK }}>
      {value}
      {caret ? <span style={{ display: "inline-block", width: 3, height: 40, backgroundColor: INK, marginLeft: 3 }} /> : null}
    </div>
  </div>
);
const FormCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = T.you + 4;
  const v1 = typed(f, "Mt. Whitney day hike", a, a + 22);
  const v2 = typed(f, "July 2027 + backups", a + 24, a + 44);
  const v3 = typed(f, "2", a + 48, a + 50);
  const blink = Math.floor(f / 8) % 2 === 0;
  const caretAt = f < a + 23 ? 1 : f < a + 46 ? 2 : 3;
  return (
    <div style={{ position: "absolute", left: 120, top: 470, width: 760, backgroundColor: "#FFFFFF", borderRadius: 28, padding: "40px 46px 44px", boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
      <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.sub, textTransform: "uppercase" }}>Trip Pass · Step 1 of 2</div>
      <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 64, lineHeight: 1, color: INK, marginTop: 10 }}>Tell us about your trip.</div>
      <Field label="What's the trip?" value={v1} caret={blink && caretAt === 1} />
      <Field label="Target dates" value={v2} caret={blink && caretAt === 2} />
      <Field label="Group size" value={v3} caret={blink && caretAt === 3} />
      <div style={{ marginTop: 30, height: 80, borderRadius: 16, backgroundColor: INK, color: C.gold, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontWeight: 700, fontSize: 36, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Continue
      </div>
    </div>
  );
};

// ---------- S5/S6: the AI's first draft (a page filling in) ----------
const SECTIONS = ["Permit plan", "Summit day", "Training", "Gear list"];
const DraftDoc: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => {
  const f = useCurrentFrame();
  const start = T.ai + 6;
  const end = T.draft;
  const per = (end - start) / SECTIONS.length;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 620, transform: `scale(${scale.toFixed(3)})`, transformOrigin: "0 0", backgroundColor: "#FFFFFF", borderRadius: 24, padding: "34px 40px 40px", boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 46, color: INK }}>Mt. Whitney day hike</div>
        <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 28, letterSpacing: "0.1em", color: C.plum, backgroundColor: C.amber, borderRadius: 10, padding: "6px 14px 2px" }}>AI DRAFT</div>
      </div>
      {SECTIONS.map((s, i) => {
        const s0 = start + i * per;
        const o = interpolate(f, [s0, s0 + 4], [0, 1], clamp);
        return (
          <div key={s} style={{ marginTop: 26, opacity: o }}>
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 32, letterSpacing: "0.06em", color: C.sub, textTransform: "uppercase" }}>{s}</div>
            {[0.92, 0.78, 0.6].map((w, k) => {
              const g = interpolate(f, [s0 + 2 + k * 3, s0 + 8 + k * 3], [0, w], clamp);
              return <div key={k} style={{ marginTop: 12, height: 16, width: `${(g * 100).toFixed(1)}%`, borderRadius: 8, backgroundColor: "#E4D6DE" }} />;
            })}
          </div>
        );
      })}
    </div>
  );
};

const Envelope: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = C.cream }) => (
  <svg width={160} height={112} style={{ position: "absolute", left: x - 80, top: y - 56 }} viewBox="0 0 160 112">
    <rect x={4} y={4} width={152} height={104} rx={12} fill={color} stroke="#14081A" strokeWidth={5} />
    <path d="M 8 12 L 80 64 L 152 12" fill="none" stroke="#14081A" strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

// ---------- S7: every permit date, checked on the official pages ----------
const CHECKS = ["Lottery window", "Results day", "Pay-by deadline"];
const CheckCard: React.FC = () => {
  const f = useCurrentFrame();
  const ats = [T.every, fr((W[62][1] + W[63][1]) / 2), T.official];
  return (
    <div style={{ position: "absolute", left: 110, top: 610, width: 780, backgroundColor: "#FFFFFF", borderRadius: 28, padding: "36px 42px 40px", boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
      <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 58, lineHeight: 1, color: INK, textTransform: "uppercase" }}>Every permit date</div>
      <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.sub, marginTop: 8 }}>checked on the official pages</div>
      {CHECKS.map((c, i) => {
        const on = f >= ats[i];
        return (
          <div key={c} style={{ marginTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between", height: 92, borderRadius: 16, backgroundColor: on ? "#FFF6DA" : "#F6EEF2", padding: "0 24px", border: on ? `3px solid ${C.gold}` : "3px solid transparent" }}>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 36, color: INK }}>{c}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, transform: `scale(${on ? pop(f, ats[i]).toFixed(3) : 0})` }}>
              <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: "0.06em", color: C.sub, textTransform: "uppercase" }}>Official page</div>
              <svg width={56} height={56} viewBox="0 0 56 56">
                <circle cx={28} cy={28} r={26} fill={C.gold} />
                <path d="M 15 29 L 24 38 L 41 19" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- S8: real pages of the free sample plan, each reviewed ----------
// pages with no permit dates on them (page 1 and 2 show lottery dates, so they are left out)
const PAGES = ["page5.png", "page6.png", "page7.png", "page8.png"];
const PageGrid: React.FC = () => {
  const f = useCurrentFrame();
  const ats = [T.looks, T.every2, T.plan, T.himself];
  return (
    <>
      {PAGES.map((p, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 170 + col * 350;
        const y = 545 + row * 380;
        const appear = interpolate(f, [T.then2 - 10 + i * 3, T.then2 - 2 + i * 3], [0, 1], clamp);
        const on = f >= ats[i];
        return (
          <div key={p} style={{ position: "absolute", left: x, top: y, width: 300, height: 388 * 0.9, opacity: appear, transform: `translateY(${((1 - appear) * 30).toFixed(1)}px) rotate(${(col ? 2 : -2) * (row ? -1 : 1)}deg)` }}>
            <Img src={staticFile(`pages/${p}`)} style={{ width: 300, height: 388, objectFit: "cover", objectPosition: "50% 0%", borderRadius: 10, boxShadow: "0 18px 50px rgba(8,2,12,0.7)", filter: "blur(1.2px)", clipPath: "inset(0 0 10% 0 round 10px)" }} />
            {on ? (
              <svg width={96} height={96} viewBox="0 0 56 56" style={{ position: "absolute", right: -26, top: -26, transform: `scale(${pop(f, ats[i]).toFixed(3)})` }}>
                <circle cx={28} cy={28} r={26} fill={C.gold} stroke="#14081A" strokeWidth={2} />
                <path d="M 15 29 L 24 38 L 41 19" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

// ---------- The standard CTA card (Dec 16): logo, keyword + the free kit, then the not-affiliated line ----------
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
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 120, paddingRight: 80 }}>
        <Rise delay={at} dist={24}>
          <LogoMark size={170} />
        </Rise>
        {yt ? (
          <>
            <Rise delay={at + 4} dist={14} style={{ marginTop: 30, fontSize: 48, color: C.cream, letterSpacing: "0.04em", width: 840 }}>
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
              WHITNEY
            </div>
            <Rise delay={T.free} dist={14} style={{ marginTop: 26, fontSize: 48, color: C.cream, letterSpacing: "0.04em", width: 840 }}>
              Get the free 2027 Permit Cheat Sheet
            </Rise>
            <Rise delay={T.free + 4} dist={10} style={{ marginTop: 14, fontFamily: BODY, fontWeight: 600, fontSize: 38, textTransform: "none", color: C.gold }}>
              or trailbrief.app/free
            </Rise>
          </>
        )}
        <Rise delay={at + 10} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 27, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 800 }}>
          Independent planning service. You apply yourself. Not affiliated with Recreation.gov, the U.S. Forest Service or the National Park Service.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const TripPassStoryYT: React.FC = () => <TripPassStory yt />;

export const TripPassStory: React.FC<{ yt?: boolean }> = ({ yt = false }) => {
  const f = useCurrentFrame();
  const ctaAt = yt ? YT_CTA : T.cta;

  const S1 = [0, T.one + 6];
  const S2 = [T.one - 8, T.heres + 6];
  const TR = [T.heres - 4, ctaAt + 6];
  const S3 = [T.heres - 4, T.you + 6];
  const S4 = [T.you - 6, T.ai + 6];
  const S5 = [T.ai - 6, T.bryce + 20];
  const S7 = [T.bryce + 18, T.then2 + 6];
  const S8 = [T.then2 - 10, ctaAt + 8];

  // S6 motion: the draft shrinks left, an envelope heads for "you", then stops on "No."
  const shrink = interpolate(f, [T.then, T.then + 10], [0, 1], { ...clamp, easing: (v) => v * v * (3 - 2 * v) });
  const envX = interpolate(f, [T.then + 6, T.no], [360, 640], clamp);
  const envBack = interpolate(f, [T.no + 2, T.no + 12], [0, 1], clamp);
  const shake = f >= T.no && f < T.no + 10 ? Math.sin((f - T.no) * 2.4) * 10 * (1 - (f - T.no) / 10) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* S1 hook: Bryce's own photo of the Mt. Whitney crest */}
      {f < S1[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S1[0], S1[1]) }}>
          <CrestPhoto from={S1[0]} to={S1[1]} />
          <div style={{ position: "absolute", top: 634, left: 112 }}>
            <Pill at={T.mount} size={36} dark>Mt. Whitney crest, from the east</Pill>
          </div>
          <Note text="Photo: the Mt. Whitney crest from the east, 2023 · Trailbrief" />
          <div style={{ ...COL, ...UP, top: 262 }}>
            <div style={{ fontSize: 94, lineHeight: 0.95, color: C.cream, textShadow: SH }}>Would you trust AI</div>
            <div style={{ fontSize: 62, lineHeight: 1.0, color: C.cream, textShadow: SH, marginTop: 6 }}>to plan your</div>
            <div style={{ fontSize: 94, lineHeight: 0.95, color: C.gold, textShadow: SH, marginTop: 4 }}>Mount Whitney hike?</div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S2 stakes (drawing): one wrong date and you could miss the lottery */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S2[0], S2[1]) }}>
          <div style={{ ...COL, ...UP, top: 300 }}>
            <Slam delay={T.one} style={{ fontSize: 104, lineHeight: 0.95, color: C.cream, textShadow: SH }}>
              One wrong
            </Slam>
            <Slam delay={T.one + 4} style={{ fontSize: 104, lineHeight: 0.95, color: C.gold, textShadow: SH }}>
              permit date
            </Slam>
          </div>
          <WindowStrip />
          <div style={{ ...COL, top: 1110, textAlign: "center" }}>
            <Stamp at={T.lottery} text="Missed?" size={110} rot={-6} />
          </div>
          <Note text="Drawing" />
        </AbsoluteFill>
      ) : null}

      {/* Step tracker, S3 to S8 */}
      {f >= TR[0] && f < TR[1] ? <Tracker from={TR[0]} to={TR[1]} /> : null}

      {/* S3: how a Trip Pass gets made */}
      {f >= S3[0] && f < S3[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S3[0], S3[1]) }}>
          <div style={{ ...COL, ...UP, top: 640 }}>
            <Slam delay={T.heres} style={{ fontSize: 120, lineHeight: 0.92, color: C.cream, textShadow: SH }}>
              How a Trip Pass
            </Slam>
            <Slam delay={T.heres + 5} style={{ fontSize: 120, lineHeight: 0.92, color: C.gold, textShadow: SH }}>
              gets made
            </Slam>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* S4: the trip form (step 1), about 2 minutes */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S4[0], S4[1]) }}>
          <FormCard />
          <div style={{ position: "absolute", top: 440, left: 560 }}>
            <Pill at={T.two} size={44}>Step 1: about 2 min</Pill>
          </div>
          <Note text="The trip form at trailbrief.app (simplified)" />
        </AbsoluteFill>
      ) : null}

      {/* S5 + S6: the AI draft, then "straight to you? No." */}
      {f >= S5[0] && f < S5[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S5[0], S5[1], 8) }}>
          <DraftDoc x={interpolate(shrink, [0, 1], [190, 80])} y={interpolate(shrink, [0, 1], [470, 640])} scale={interpolate(shrink, [0, 1], [1, 0.5])} />
          {f < T.then ? (
            <div style={{ position: "absolute", top: 1180, left: 0, width: 1000, textAlign: "center", opacity: interpolate(f, [T.look, T.look + 4, T.write, T.write + 6], [0, 1, 1, 0], clamp) }}>
              <Pill at={T.look} size={40} dark>Looks things up</Pill>
            </div>
          ) : null}
          {f >= T.then + 4 ? (
            <>
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: interpolate(f, [T.then + 4, T.then + 10], [0, 1], clamp) }}>
                <line x1={420} y1={860} x2={700} y2={860} stroke="rgba(255,241,226,0.4)" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
                <path d="M 700 840 L 730 860 L 700 880" fill="none" stroke="rgba(255,241,226,0.4)" strokeWidth={6} strokeLinecap="round" />
                <circle cx={820} cy={860} r={82} fill="rgba(20,8,26,0.85)" stroke={C.cream} strokeWidth={5} />
                <text x={820} y={878} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={50} fill={C.cream}>
                  YOU
                </text>
              </svg>
              <Envelope x={envX - envBack * 220 + shake} y={860} color={f >= T.no ? "#F3D9D5" : C.cream} />
              <div style={{ ...COL, ...UP, top: 470 }}>
                <Slam delay={T.straight - 4} style={{ fontSize: 96, lineHeight: 0.95, color: C.cream, textShadow: SH }}>
                  Straight to you?
                </Slam>
              </div>
              <div style={{ ...COL, top: 1010, textAlign: "center" }}>
                <Stamp at={T.no} text="No." size={150} rot={-8} />
              </div>
            </>
          ) : null}
          {f < T.then ? <Note text="Drawing" /> : null}
        </AbsoluteFill>
      ) : null}

      {/* S7: Bryce checks every permit date on the official pages */}
      {f >= S7[0] && f < S7[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S7[0], S7[1], 10) }}>
          <div style={{ ...COL, top: 500, textAlign: "center" }}>
            <Pill at={T.bryce + 22} size={46} dark>Bryce Bunting · runs Trailbrief</Pill>
          </div>
          <CheckCard />
          <div style={{ ...COL, top: 1170, textAlign: "center", fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.muted, textShadow: SH, opacity: interpolate(f, [T.official, T.official + 8], [0, 1], clamp) }}>
            Plans can still have mistakes.
            <br />
            Always confirm on the official page.
          </div>
          <Note text="Drawing" />
        </AbsoluteFill>
      ) : null}

      {/* S8: real sample-plan pages, each looked over; payoff */}
      {f >= S8[0] && f < S8[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S8[0], S8[1]) }}>
          <div style={{ ...COL, top: 470, textAlign: "center" }}>
            <Pill at={T.then2} size={40} dark>Every plan, before it's sent</Pill>
          </div>
          <PageGrid />
          {f >= T.himself - 2 ? (
            <AbsoluteFill style={{ backgroundColor: "#14081A", opacity: interpolate(f, [T.himself - 2, T.himself + 6], [0, 0.55], clamp) }} />
          ) : null}
          <div style={{ ...COL, ...UP, top: 760 }}>
            {f >= T.himself ? (
              <>
                <Slam delay={T.himself} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH }}>
                  AI drafts.
                </Slam>
                <Slam delay={T.himself + 8} style={{ fontSize: 120, lineHeight: 0.95, color: C.gold, textShadow: SH }}>
                  A person checks.
                </Slam>
              </>
            ) : null}
          </div>
          <Note text="Pages from the free sample plan · trailbrief.app/sample-plan" />
        </AbsoluteFill>
      ) : null}

      <CtaCard yt={yt} />
      <Captions words={yt ? (TP_WORDS_YT as Word[]) : W} hideFrom={ctaAt} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
