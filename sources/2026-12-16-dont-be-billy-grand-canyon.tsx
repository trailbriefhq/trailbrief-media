import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, Slam, Rise, Vignette, clamp } from "../brand";
import { Backdrop, EndCard, Head, SH } from "./cards";
import { Captions, PhotoScene, fr } from "./story-kit";
import { BILLY_WORDS } from "./billy-words";
import { BILLY_WORDS_COMMENT } from "./billy-words-comment";
import { LogoMark } from "../brand";

// "Don't be Billy" (extra video requested by Bryce, Dec 16, 2026; goal: free reminder-list signups).
// STORY LOOP: big question = will Billy make his Grand Canyon trip? Stakes = camp inside the canyon in May, boots and pack
// ready; smaller question "Permit?" answered (you need one below the rim); the lottery closed Jan 1; queue: winners book
// first (park: they usually get the best spots), then everyone who entered, then everyone else, all before Billy (April).
// Head fake: Billy's trip is lost -> reversal "Don't be Billy": the May lottery is open now. CTA: free lottery reminders.
// Billy is a made-up, faceless figure drawn in code (said on screen). Facts: NPS Grand Canyon backcountry pages, re-read
// Dec 16, 2026 (trailbrief-media/videos/2026-12/<date>-dont-be-billy-grand-canyon.facts.md).

const ms = (i: number) => BILLY_WORDS[i][1];
const T = {
  billy: fr(ms(2)),
  hes: fr(ms(3)),
  wants: fr(ms(11)),
  boots: fr(ms(20)),
  ready1: fr(ms(21)),
  pack: fr(ms(22)),
  ready2: fr(ms(23)),
  permit: fr(ms(24)),
  april: fr(ms(25)),
  toCamp: fr(ms(32)),
  lottery: fr(ms(41)),
  closed: fr(ms(47)),
  winners: fr(ms(50)),
  best: fr(ms(57)),
  then: fr(ms(65)),
  lost: fr(ms(70)),
  all: fr(ms(74)),
  dont: fr(ms(77)),
  mayOpen: fr(ms(80)),
  until: fr(ms(87)),
  get: fr(ms(90)),
  end: fr(BILLY_WORDS[BILLY_WORDS.length - 1][2]),
};
export const BILLY_FRAMES = T.end + 24;
// Instagram / TikTok / Facebook cut: "Follow, then comment BILLY" ending (Bryce, Dec 16: "follow and then comment billy"; the free permit calendar goes out by DM)
export const BILLY_COMMENT_FRAMES = fr(BILLY_WORDS_COMMENT[BILLY_WORDS_COMMENT.length - 1][2]) + 30;

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fade = (f: number, from: number, to: number, n = 10) =>
  Math.min(interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);

// ---------- Billy: a faceless code-drawn hiker (no face, no real person) ----------
const Billy: React.FC<{ x: number; y: number; s?: number; walk?: boolean; slump?: number; flip?: boolean; opacity?: number }> = ({
  x,
  y,
  s = 1,
  walk = false,
  slump = 0,
  flip = false,
  opacity = 1,
}) => {
  const f = useCurrentFrame();
  const ph = walk ? Math.sin(f * 0.45) : 0;
  const bob = walk ? Math.abs(Math.sin(f * 0.45)) * -6 : 0;
  const lean = slump * 14;
  const line = C.plum;
  return (
    <svg
      width={220 * s}
      height={360 * s}
      viewBox="-110 -40 220 360"
      style={{ position: "absolute", left: x - 110 * s, top: y - 320 * s, opacity, transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}
    >
      <g transform={`translate(0 ${bob + slump * 18}) rotate(${lean} 0 200)`}>
        {/* legs */}
        <line x1={-12} y1={200} x2={-12 + ph * 26} y2={290} stroke={line} strokeWidth={30} strokeLinecap="round" />
        <line x1={12} y1={200} x2={12 - ph * 26} y2={290} stroke={line} strokeWidth={30} strokeLinecap="round" />
        <line x1={-12} y1={200} x2={-12 + ph * 26} y2={290} stroke={C.cream} strokeWidth={20} strokeLinecap="round" />
        <line x1={12} y1={200} x2={12 - ph * 26} y2={290} stroke={C.cream} strokeWidth={20} strokeLinecap="round" />
        {/* boots */}
        <ellipse cx={-6 + ph * 26} cy={296} rx={22} ry={11} fill={C.sub} stroke={line} strokeWidth={5} />
        <ellipse cx={18 - ph * 26} cy={296} rx={22} ry={11} fill={C.sub} stroke={line} strokeWidth={5} />
        {/* backpack */}
        <rect x={-62} y={92} width={50} height={104} rx={16} fill={C.amber} stroke={line} strokeWidth={6} />
        <rect x={-58} y={80} width={40} height={22} rx={8} fill={C.sub} stroke={line} strokeWidth={5} />
        {/* body */}
        <rect x={-30} y={86} width={62} height={124} rx={26} fill={C.gold} stroke={line} strokeWidth={6} />
        {/* arm */}
        <line x1={20} y1={110} x2={34 - ph * 14} y2={182} stroke={line} strokeWidth={24} strokeLinecap="round" />
        <line x1={20} y1={110} x2={34 - ph * 14} y2={182} stroke={C.gold} strokeWidth={14} strokeLinecap="round" />
        {/* head: plain, faceless */}
        <circle cx={2} cy={46} r={36} fill={C.cream} stroke={line} strokeWidth={6} />
        {/* cap */}
        <path d="M -34 40 Q 2 -6 38 40 Z" fill={C.amber} stroke={line} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 30 38 L 62 42" stroke={line} strokeWidth={8} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// ---------- small pieces ----------
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ borderRadius: 34, backgroundColor: "rgba(20,8,26,0.8)", border: `3px solid ${C.gold}55`, boxShadow: "0 30px 80px rgba(8,2,12,0.5)", ...style }}>{children}</div>
);

const Check: React.FC<{ label: string; at: number; ok: boolean }> = ({ label, at, ok }) => {
  const f = useCurrentFrame();
  const on = interpolate(f, [at - 2, at + 4], [0, 1], clamp);
  const blink = ok ? 1 : 0.55 + 0.45 * Math.round((Math.sin(f * 0.5) + 1) / 2);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "18px 34px", opacity: interpolate(f, [at - 8, at], [0.35, 1], clamp) }}>
      <div
        style={{
          width: 108,
          height: 108,
          borderRadius: 22,
          border: `6px solid ${ok ? C.gold : "#FF6B5B"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 92,
          color: ok ? C.gold : "#FF6B5B",
          transform: `scale(${pop(f, at).toFixed(3)})`,
          opacity: ok ? 1 : blink,
        }}
      >
        {on > 0.5 ? (ok ? "✓" : "?") : ""}
      </div>
      <div style={{ ...UP, textAlign: "left", fontSize: 104, color: C.cream }}>{label}</div>
    </div>
  );
};

const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number }> = ({ at, text, color = "#FF6B5B", rot = -9, size = 120 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 9], [2.2, 0.94, 1], clamp);
  return (
    <div
      style={{
        ...UP,
        display: "inline-block",
        fontSize: size,
        color,
        border: `9px solid ${color}`,
        borderRadius: 18,
        padding: "10px 34px 0",
        transform: `rotate(${rot}deg) scale(${s.toFixed(3)})`,
        opacity: interpolate(f, [at, at + 4], [0, 0.95], clamp),
        backgroundColor: "rgba(20,8,26,0.35)",
      }}
    >
      {text}
    </div>
  );
};

// queue row: date pill + who
const Row: React.FC<{ at: number; date: string; who: string; note?: string; hot?: boolean; billy?: boolean }> = ({ at, date, who, note, hot, billy }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at - 2) return <div style={{ height: billy ? 200 : 150 }} />;
  const s = spring({ frame: f - at, fps, config: { damping: 15, stiffness: 190, mass: 0.6 } });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 26, height: billy ? 200 : 150, opacity: s, transform: `translateX(${((1 - s) * 120).toFixed(1)}px)` }}>
      <div
        style={{
          ...UP,
          width: 250,
          flexShrink: 0,
          fontSize: 74,
          padding: "14px 0 6px",
          borderRadius: 18,
          backgroundColor: billy ? "#FF6B5B" : hot ? C.gold : "rgba(255,241,226,0.14)",
          color: billy || hot ? C.plum : C.cream,
        }}
      >
        {date}
      </div>
      <div style={{ textAlign: "left" }}>
        <div style={{ ...UP, textAlign: "left", fontSize: 70, lineHeight: 0.98, color: billy ? "#FF8F82" : C.cream }}>{who}</div>
        {note ? <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 32, color: C.muted, marginTop: 6 }}>{note}</div> : null}
      </div>
    </div>
  );
};

const Tent: React.FC<{ taken: boolean; at: number }> = ({ taken, at }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at, at + 6], [0, 1], clamp);
  return (
    <svg width={96} height={78} viewBox="0 0 96 78">
      <path d="M 8 72 L 48 8 L 88 72 Z" fill={taken ? C.gold : "none"} stroke={C.gold} strokeWidth={6} strokeLinejoin="round" opacity={taken ? 0.25 + 0.75 * x : 1} />
      <path d="M 48 72 L 48 36" stroke={C.plum} strokeWidth={5} opacity={taken ? x : 0} />
    </svg>
  );
};

const PHOTO1 = "grand-canyon-bright-angel-2020.jpg";
const CREDIT1 = "Photo: NPS / Michael Quinn, 2020 · Grand Canyon from the Bright Angel Trailhead";
const PHOTO2 = "grand-canyon-south-kaibab-sunset.jpg";
const CREDIT2 = "Photo: USGS / Thomas M. Gushue, 2011 · South Kaibab Trail at sunset";

const CommentCard: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  if (f < from - 4) return null;
  const scrim = interpolate(f, [from - 4, from + 8], [0, 0.95], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: scrim }} />
      <AbsoluteFill style={{ ...UP, alignItems: "center", justifyContent: "center", paddingBottom: 300 }}>
        <Rise delay={from} dist={30}>
          <LogoMark size={200} />
        </Rise>
        <Rise delay={from + 2} dist={20} style={{ marginTop: 34, fontSize: 70, color: C.cream }}>
          Follow + comment
        </Rise>
        <Slam delay={from + 6} from={1.6} style={{ marginTop: 10 }}>
          <div style={{ backgroundColor: C.gold, color: C.plum, borderRadius: 26, padding: "16px 60px 4px", fontSize: 190, lineHeight: 1, letterSpacing: "0.04em" }}>BILLY</div>
        </Slam>
        <Rise delay={from + 14} dist={18} style={{ marginTop: 26, fontSize: 64, lineHeight: 1.05, color: C.cream, width: 900 }}>
          We'll DM you the free permit calendar
        </Rise>
        <Rise delay={from + 22} dist={10} style={{ marginTop: 40, fontFamily: BODY, fontWeight: 500, fontSize: 28, textTransform: "none", color: C.muted, lineHeight: 1.4, width: 840 }}>
          Or get it at trailbrief.app. Independent planning service. You apply yourself.
          <br />
          Not affiliated with the National Park Service or Recreation.gov.
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BillyStoryComment: React.FC = () => <BillyStory cta="comment" />;

export const BillyStory: React.FC<{ cta?: "link" | "comment" }> = ({ cta = "link" }) => {
  const f = useCurrentFrame();

  // scene bounds
  const S1 = [0, T.boots - 6];
  const S2 = [T.boots - 6, T.april];
  const S3 = [T.april, T.lottery];
  const S4 = [T.lottery, T.winners];
  const S5 = [T.winners, T.dont];
  const S6 = [T.dont, T.get + 2];

  // Billy walking in along the bottom in scene 1
  const walkX = interpolate(f, [0, 70], [-120, 300], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: C.plum }}>
      <Backdrop />

      {/* ---------- S1: the canyon (whole, recognizable), Billy walks in ---------- */}
      <PhotoScene src={PHOTO1} from={S1[0]} to={S1[1] + 15} credit={CREDIT1} color focus="58% 50%" zoom={[1.0, 1.12]} origin="62% 55%" />
      {f < S1[1] + 15 ? (
        <AbsoluteFill style={{ opacity: fade(f, -10, S1[1] + 15, 12) }}>
          <Head from={0} to={T.wants} big="This is Billy." bigSize={170} sub="He's about to miss his Grand Canyon trip" subAt={T.hes} top={300} />
          <Head from={T.wants} to={S1[1] + 15} kicker="His plan" big="Camp inside the canyon" bigSize={140} sub="Trip: May" subAt={T.wants + 30} top={300} />
          <Billy x={walkX} y={1180} s={0.95} walk={f < 70} />
          <div style={{ position: "absolute", right: 70, top: 1130, padding: "8px 16px", borderRadius: 10, backgroundColor: "rgba(20,8,26,0.7)", fontFamily: BODY, fontWeight: 700, fontSize: 28, color: C.cream, textShadow: SH, opacity: interpolate(f, [12, 22], [0, 1], clamp) }}>
            Billy is made up. The lottery dates are real.
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ---------- S2: checklist ---------- */}
      {f >= S2[0] && f < S2[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S2[0], S2[1], 8), alignItems: "center", paddingTop: 420 }}>
          <Rise delay={S2[0]} dist={16} style={{ ...UP, fontSize: 60, letterSpacing: "0.14em", color: C.muted, textShadow: SH }}>
            Billy's May trip
          </Rise>
          <Card style={{ marginTop: 30, width: 760, padding: "26px 10px" }}>
            <Check label="Boots" at={T.ready1} ok />
            <Check label="Pack" at={T.ready2} ok />
            <Check label="Permit" at={T.permit} ok={false} />
          </Card>
          <Billy x={870} y={1250} s={0.8} slump={interpolate(f, [T.permit, T.permit + 10], [0, 0.4], clamp)} flip />
        </AbsoluteFill>
      ) : null}

      {/* ---------- S3: April, he looks it up ---------- */}
      {f >= S3[0] && f < S3[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S3[0], S3[1], 8), alignItems: "center", paddingTop: 300 }}>
          <Card style={{ width: 520, padding: 0, overflow: "hidden", transform: `rotate(-3deg) scale(${pop(f, S3[0]).toFixed(3)})` }}>
            <div style={{ ...UP, backgroundColor: "#FF6B5B", color: C.plum, fontSize: 64, padding: "16px 0 6px" }}>April</div>
            <div style={{ ...UP, fontSize: 210, color: C.cream, padding: "18px 0 6px", lineHeight: 1 }}>2027</div>
          </Card>
          <Rise delay={S3[0] + 8} dist={14} style={{ ...UP, marginTop: 34, fontSize: 64, color: C.muted, textShadow: SH, width: 900 }}>
            Billy finally looks it up
          </Rise>
          {f >= T.toCamp ? (
            <div style={{ marginTop: 40 }}>
              <Slam delay={T.toCamp} style={{ ...UP, fontSize: 92, lineHeight: 1, color: C.cream, textShadow: SH, width: 960 }}>
                Camp below the rim?
              </Slam>
              <Slam delay={T.toCamp + 30} style={{ ...UP, marginTop: 12, fontSize: 120, lineHeight: 1, color: C.gold, textShadow: SH, width: 960 }}>
                You need a permit
              </Slam>
            </div>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ---------- S4: the lottery closed ---------- */}
      {f >= S4[0] && f < S4[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S4[0], S4[1], 8), alignItems: "center", paddingTop: 440 }}>
          <Card style={{ width: 900, padding: "40px 30px 50px", ...UP }}>
            <div style={{ fontSize: 56, color: C.muted, letterSpacing: "0.1em" }}>Grand Canyon backcountry</div>
            <div style={{ fontSize: 120, color: C.cream, lineHeight: 1 }}>Lottery for</div>
            <div style={{ fontSize: 150, color: C.gold, lineHeight: 1 }}>May trips</div>
            <div style={{ marginTop: 26, fontFamily: BODY, fontWeight: 700, textTransform: "none", fontSize: 40, color: C.cream }}>Closed Jan 1 · 5 PM MST</div>
          </Card>
          <div style={{ marginTop: -150 }}>
            <Stamp at={T.closed} text="Closed" size={170} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* ---------- S5: the line Billy is at the end of ---------- */}
      {f >= S5[0] && f < S5[1] ? (
        <AbsoluteFill style={{ opacity: fade(f, S5[0], S5[1], 8), paddingTop: 220, paddingLeft: 80 }}>
          <Rise delay={S5[0]} dist={14} style={{ ...UP, textAlign: "left", fontSize: 54, letterSpacing: "0.12em", color: C.muted, textShadow: SH, marginBottom: 14 }}>
            Who books May trips
          </Rise>
          <Row at={T.winners} date="Jan 5" who="Lottery winners" note="Up to 750 win a time to book · from 8 AM MST" hot />
          <div style={{ display: "flex", gap: 10, marginLeft: 276, marginTop: -16, marginBottom: 6, opacity: interpolate(f, [T.best - 6, T.best], [0, 1], clamp) }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Tent key={i} taken={i < 4} at={T.best + i * 3} />
            ))}
            <div style={{ ...UP, fontSize: 40, color: C.gold, alignSelf: "center", marginLeft: 8 }}>Most wanted spots</div>
          </div>
          <Row at={T.then + 4} date="Jan 20" who="Entered, didn't win" note="From Jan 20, 8 AM MST" />
          <Row at={T.lost + 14} date="Feb 1" who="Everyone else" />
          <Row at={T.all} date="April" who="Billy" billy />
          {f >= T.all ? <Billy x={720} y={1150} s={0.62} slump={interpolate(f, [T.all + 10, T.all + 22], [0, 1], clamp)} /> : null}
        </AbsoluteFill>
      ) : null}

      {/* ---------- S6: reversal: don't be Billy (open now) ---------- */}
      <PhotoScene src={PHOTO2} from={S6[0]} to={S6[1] + 8} credit={CREDIT2} color focus="45% 50%" zoom={[1.04, 1.12]} />
      {f >= S6[0] && f < S6[1] + 8 ? (
        <AbsoluteFill style={{ opacity: fade(f, S6[0], S6[1] + 8, 8), alignItems: "center", paddingTop: 250 }}>
          <Slam delay={T.dont} style={{ ...UP, fontSize: 170, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
            Don't be Billy.
          </Slam>
          {f >= T.mayOpen ? (
            <Card style={{ marginTop: 40, width: 900, padding: "34px 30px 40px", ...UP, transform: `scale(${pop(f, T.mayOpen).toFixed(3)})` }}>
              <div style={{ fontSize: 54, color: C.muted, letterSpacing: "0.08em" }}>May 2027 trips</div>
              <div style={{ marginTop: 8, display: "inline-block", backgroundColor: "#7BD88F", color: C.plum, fontSize: 96, borderRadius: 16, padding: "10px 36px 0" }}>Lottery open now</div>
              <div style={{ marginTop: 18, fontSize: 70, color: C.cream, opacity: interpolate(f, [T.until - 4, T.until + 4], [0, 1], clamp) }}>Dec 16 – Jan 1, 5 PM MST</div>
              <div style={{ marginTop: 10, fontFamily: BODY, fontWeight: 500, textTransform: "none", fontSize: 34, color: C.muted, opacity: interpolate(f, [T.until + 6, T.until + 14], [0, 1], clamp) }}>
                $10 to enter on Recreation.gov
              </div>
              <div style={{ marginTop: 18, fontFamily: BODY, fontWeight: 500, textTransform: "none", fontSize: 28, lineHeight: 1.3, color: C.muted, opacity: interpolate(f, [T.until + 4, T.until + 12], [0, 1], clamp) }}>
                Some canyon campgrounds are closed after flooding. Check NPS before you enter.
              </div>
            </Card>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* ---------- end card ---------- */}
      {cta === "comment" ? (
        <CommentCard from={T.get} />
      ) : (
        <EndCard from={T.get} line1="Free lottery" line2="reminders" agencies="the National Park Service or Recreation.gov" />
      )}

      <Captions words={cta === "comment" ? BILLY_WORDS_COMMENT : BILLY_WORDS} hideFrom={T.get} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
