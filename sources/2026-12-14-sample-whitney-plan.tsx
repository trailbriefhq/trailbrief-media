import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BODY, C, COND, Grain, Rise, Slam, Vignette, clamp } from "../brand";
import { Backdrop, EndCard, Head, SH } from "./cards";
import { Captions, PhotoScene, fr } from "./story-kit";
import { SAMPLE_WORDS } from "./sample-whitney-words";

// "22 miles. One day. Mount Whitney. Guess when you finish." (calendar slot Mon Dec 14, 2026: sample-whitney-plan, website video)
// STORY LOOP (practical version): the big question (when do you finish?) stays open to the very end.
// Stakes: 22 miles in one day. Small questions answered fast, stop by stop through the sample plan's summit-day table
// (3:00 a.m. Whitney Portal, 5:30 Outpost Camp, 7:30 Trail Camp, 11:30 the top). Head fake at the top: "So you're done? No.
// Only halfway." Re-hook: Recreation.gov says 12 to 14 hours up and back; our sample plan is slower. Payoff: 6:30 p.m., 15.5 hours.
// The 8:30 Trail Camp turnaround line is left out on purpose (Bryce cut it from the Dec 6 video).
// Visuals: Bryce's own 2023 Whitney photos (crest from the east; the summit hut), page 5 of the free sample PDF, and a
// code-drawn chart of the sample day (elevation against time of day, straight lines between the plan's stops).
// Facts: trailbrief-media/videos/2026-12/2026-12-14-sample-whitney-plan.facts.md. No AI images.

export const SAMPLE_FRAMES = 1322; // 44.1 s: narration ends 43.2 s

const T = {
  oneDay: fr(1470),
  mount: fr(2160),
  guess: fr(2950),
  here: fr(4025),
  hourBy: fr(5525),
  three: fr(6565),
  portal: fr(7295),
  lamps: fr(8065),
  five: fr(9155),
  outpost: fr(10015),
  headache: fr(10990),
  worse: fr(12890),
  seven: fr(14875),
  trailCamp: fr(15865),
  fill: fr(16695),
  last: fr(18045),
  eleven: fr(20015),
  top: fr(21035),
  feet: fr(21825),
  done: fr(25315),
  no: fr(26605),
  only: fr(27395),
  miles11: fr(28825),
  threePm: fr(30835),
  backAt: fr(31605),
  knees: fr(32735),
  recgov: fr(33755),
  twelve: fr(34855),
  upBack: fr(35955),
  ours: fr(36800),
  car: fr(39125),
  six: fr(40035),
  fifteen: fr(41105),
  cta: fr(43300),
};

// ---------- page 5 of the sample plan, seen through a camera window (from the Dec 6 Trip Pass video) ----------
const PW = 1275;
const PH = 1650;
const WX = 60;
const WY = 585;
const WW = 960;
const WH = 690;
type Box = [number, number, number, number];
const PageCam: React.FC<{ src: string; from: number; to: number; cam: [number, number, number]; spot: Box }> = ({ src, from, to, cam, spot }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const opacity = Math.min(interpolate(frame, [from, from + 14], [0, 1], clamp), interpolate(frame, [to - 14, to], [1, 0], clamp));
  const push = interpolate(frame, [from, to], [1, 1.035], clamp);
  const s = (WW / cam[2]) * push;
  const tx = WW / 2 - cam[0] * s;
  const ty = WH / 2 - cam[1] * s;
  const file = staticFile(`pages/${src}`);
  const [x0, y0, x1, y1] = spot;
  const pad = 10;
  return (
    <AbsoluteFill style={{ opacity }}>
      <div style={{ position: "absolute", left: WX, top: WY, width: WW, height: WH, overflow: "hidden", borderRadius: 22, backgroundColor: "#DCD2CC", boxShadow: "0 30px 80px rgba(8,2,12,0.6)", border: `3px solid ${C.gold}66` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, transformOrigin: "0 0", transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})` }}>
          <Img src={file} style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, filter: "blur(5px) brightness(0.62) saturate(0.7)" }} />
          <Img
            src={file}
            style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, clipPath: `inset(${y0 - pad}px ${PW - x1 - pad}px ${PH - y1 - pad}px ${x0 - pad}px round 12px)` }}
          />
          <div style={{ position: "absolute", left: x0 - pad - 5, top: y0 - pad - 5, width: x1 - x0 + 2 * pad + 10, height: y1 - y0 + 2 * pad + 10, borderRadius: 16, border: `${(6 / s).toFixed(2)}px solid ${C.gold}`, boxShadow: `0 0 ${(30 / s).toFixed(1)}px rgba(247,197,72,0.55)` }} />
        </div>
        <div style={{ position: "absolute", right: 14, bottom: 14, padding: "6px 14px 4px", borderRadius: 999, backgroundColor: "rgba(42,22,51,0.88)", fontFamily: BODY, fontWeight: 600, fontSize: 24, color: C.cream }}>
          Free sample plan · trailbrief.app/sample-plan
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- the sample day as a chart: elevation (up) against time of day (across) ----------
// Stops from the sample plan's summit-day table (page 5). Elevations: Whitney Portal 8,300 ft (Inyo NF), Outpost Camp 10,300 ft and
// Trail Camp 12,000 ft (Forest Service leaflet), summit 14,505 ft (NPS). Straight lines between stops, as the footnote says.
const H0 = 0; // hours after 3:00 a.m.
const STOPS: { h: number; ft: number; name: string; side: "below" | "above" | "right" | "left" }[] = [
  { h: 0, ft: 8300, name: "Whitney Portal", side: "right" },
  { h: 2.5, ft: 10300, name: "Outpost Camp", side: "right" },
  { h: 4.5, ft: 12000, name: "Trail Camp", side: "left" },
  { h: 8.5, ft: 14505, name: "The top · 14,505 ft", side: "above" },
  { h: 12, ft: 12000, name: "Trail Camp", side: "right" },
  { h: 15.5, ft: 8300, name: "Back at the car", side: "left" },
];
const X0 = 140;
const X1 = 940;
const Y0 = 1160; // 8,000 ft
const Y1 = 800; // 15,000 ft
const xOf = (h: number) => X0 + ((h - H0) / 15.5) * (X1 - X0);
const yOf = (ft: number) => Y0 - ((ft - 8000) / 7000) * (Y0 - Y1);
const ftAt = (h: number) => {
  for (let i = 1; i < STOPS.length; i++) {
    if (h <= STOPS[i].h) {
      const a = STOPS[i - 1];
      const b = STOPS[i];
      return a.ft + ((b.ft - a.ft) * (h - a.h)) / (b.h - a.h);
    }
  }
  return STOPS[STOPS.length - 1].ft;
};
// where the dot is (hours after 3 a.m.) at each moment of the narration
const MOVES: [number, number][] = [
  [T.three, 0],
  [T.five, 0],
  [T.five + 22, 2.5],
  [T.seven, 2.5],
  [T.seven + 22, 4.5],
  [T.eleven, 4.5],
  [T.eleven + 26, 8.5],
  [T.threePm, 8.5],
  [T.threePm + 26, 12],
  [T.car, 12],
  [T.six + 4, 15.5],
];
const hourAt = (frame: number) =>
  interpolate(
    frame,
    MOVES.map((m) => m[0]),
    MOVES.map((m) => m[1]),
    { ...clamp, easing: Easing.inOut(Easing.cubic) },
  );
const TICKS: [number, string][] = [
  [0, "3 AM"],
  [3, "6 AM"],
  [6, "9 AM"],
  [9, "NOON"],
  [12, "3 PM"],
  [15, "6 PM"],
];

const DayChart: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const opacity = Math.min(interpolate(frame, [from, from + 15], [0, 1], clamp), interpolate(frame, [to - 15, to], [1, 0], clamp));
  const h = hourAt(frame);
  // line drawn up to the dot
  const pts: [number, number][] = [];
  STOPS.forEach((s) => {
    if (s.h <= h) pts.push([xOf(s.h), yOf(s.ft)]);
  });
  const dot: [number, number] = [xOf(h), yOf(ftAt(h))];
  pts.push(dot);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const band = interpolate(frame, [T.twelve - 4, T.twelve + 10], [0, 1], clamp);
  const pulse = 1 + 0.12 * Math.sin(frame / 5);
  return (
    <AbsoluteFill style={{ opacity }}>
      <div style={{ position: "absolute", left: 60, top: 690, width: 960, height: 590, borderRadius: 28, backgroundColor: "rgba(20,8,26,0.58)", border: `3px solid ${C.gold}40` }} />
      <div style={{ position: "absolute", left: 92, top: 712, fontFamily: COND, fontWeight: 700, fontSize: 30, letterSpacing: "0.14em", color: C.gold, textTransform: "uppercase" }}>
        From our free sample plan
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* faint elevation lines */}
        {[9000, 10000, 11000, 12000, 13000, 14000, 15000].map((ft) => (
          <line key={ft} x1={X0 - 20} x2={X1 + 20} y1={yOf(ft)} y2={yOf(ft)} stroke="rgba(255,241,226,0.08)" strokeWidth={2} />
        ))}
        {/* Recreation.gov's 12 to 14 hours, measured from the same 3 a.m. start */}
        {band > 0 ? (
          <g opacity={band}>
            <rect x={xOf(12)} y={Y1 - 20} width={xOf(14) - xOf(12)} height={Y0 - Y1 + 20} fill="rgba(247,197,72,0.16)" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" rx={10} />
            <text x={(xOf(12) + xOf(14)) / 2} y={Y1 + 14} textAnchor="middle" fill={C.gold} style={{ fontFamily: COND, fontWeight: 700, fontSize: 30 }}>
              12–14 HRS
            </text>
          </g>
        ) : null}
        {/* time axis */}
        <line x1={X0} x2={X1} y1={Y0 + 18} y2={Y0 + 18} stroke="rgba(255,241,226,0.35)" strokeWidth={3} />
        {TICKS.map(([th, label]) => (
          <g key={label}>
            <line x1={xOf(th)} x2={xOf(th)} y1={Y0 + 10} y2={Y0 + 26} stroke="rgba(255,241,226,0.5)" strokeWidth={3} />
            <text x={xOf(th)} y={Y0 + 58} textAnchor="middle" fill="rgba(255,241,226,0.75)" style={{ fontFamily: COND, fontWeight: 600, fontSize: 28 }}>
              {label}
            </text>
          </g>
        ))}
        {/* the day so far */}
        <path d={d} fill="none" stroke={C.gold} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        {STOPS.map((s, i) => {
          if (s.h > h + 0.01) return null;
          const x = xOf(s.h);
          const y = yOf(s.ft);
          const show = i === 4 ? frame >= T.backAt && frame < T.twelve - 4 : true;
          const lab = interpolate(frame, [MOVES.find((m) => m[1] === s.h && m[0] >= T.three)?.[0] ?? 0, (MOVES.find((m) => m[1] === s.h && m[0] >= T.three)?.[0] ?? 0) + 10], [0, 1], clamp);
          const tx = s.side === "right" ? x + 22 : s.side === "left" ? x - 22 : x;
          const ty = s.side === "above" ? y - 26 : s.side === "below" ? y + 44 : y + 10;
          const anchor = s.side === "right" ? "start" : s.side === "left" ? "end" : "middle";
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={10} fill={C.cream} stroke={C.plum} strokeWidth={3} />
              {show ? (
                <text x={tx} y={ty} textAnchor={anchor} fill={C.cream} opacity={lab} style={{ fontFamily: COND, fontWeight: 700, fontSize: 34, textTransform: "uppercase" }}>
                  {s.name}
                </text>
              ) : null}
            </g>
          );
        })}
        <circle cx={dot[0]} cy={dot[1]} r={26 * pulse} fill="rgba(247,197,72,0.25)" />
        <circle cx={dot[0]} cy={dot[1]} r={15} fill={C.gold} stroke={C.plum} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 92, top: 1224, width: 900, fontFamily: BODY, fontWeight: 500, fontSize: 20, lineHeight: 1.25, color: "rgba(255,241,226,0.72)" }}>
        Sample plan for a made-up group: target times, not a real hike. Line drawn straight between stops.
      </div>
    </AbsoluteFill>
  );
};

// ---------- the clock: time, then the place, then what to do there ----------
const Clock: React.FC<{ from: number; to: number; time: string; place?: string; placeAt?: number; tips?: { text: string; at: number; gold?: boolean; size?: number }[] }> = ({ from, to, time, place, placeAt, tips = [] }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const out = interpolate(frame, [to - 6, to], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out, alignItems: "center", paddingTop: 236, fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" }}>
      <Slam delay={from} style={{ fontSize: 150, lineHeight: 0.92, color: C.gold, textShadow: SH, width: 980 }}>
        {time}
      </Slam>
      {place ? (
        <Rise delay={placeAt ?? from + 6} dist={20} style={{ marginTop: 14, fontSize: 66, lineHeight: 1.02, color: C.cream, textShadow: SH, width: 940 }}>
          {place}
        </Rise>
      ) : null}
      {tips.map((t) => (
        <Rise key={t.text} delay={t.at} dist={16} style={{ marginTop: 10, fontSize: t.size ?? 52, lineHeight: 1.05, color: t.gold ? C.gold : C.muted, textShadow: SH, width: 940 }}>
          {t.text}
        </Rise>
      ))}
    </AbsoluteFill>
  );
};

// page 5 spotlight: the TARGET and WHERE columns of the summit-day table (times and places only)
const TABLE: Box = [80, 708, 600, 1215];
const CREST_CREDIT = "Photo: the Mt. Whitney crest from the east, 2023 · Trailbrief";
const HUT_CREDIT = "Photo: Whitney's summit hut, 2023 · Trailbrief";

export const SampleWhitneyDay: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Backdrop />

    {/* hook over the Whitney crest (Bryce's photo, 2023). Heads sit at top 300 so the kicker clears the grid crop on the cover */}
    <PhotoScene src="trailbrief/whitney-east-crest.jpg" from={-15} to={T.here + 10} credit={CREST_CREDIT} color focus="50% 62%" zoom={[1.0, 1.06]} origin="50% 70%" />
    <Head from={-8} to={T.here} kicker="22 miles · one day" big="Mount Whitney" bigSize={150} sub="Guess when you finish" subAt={T.guess} top={300} />

    {/* "Here's our sample plan, hour by hour." page 5, times and places readable */}
    <PageCam src="page5.png" from={T.here - 8} to={T.three + 12} cam={[345, 962, 735]} spot={TABLE} />
    <Head from={T.here} to={T.three} kicker="Our sample plan" big="Hour by hour" bigSize={150} top={250} />

    {/* the day, stop by stop */}
    <DayChart from={T.three - 4} to={T.eleven + 40} />
    <Clock from={T.three} to={T.five} time="3:00 A.M." place="Whitney Portal" placeAt={T.portal} tips={[{ text: "Headlamps on", at: T.lamps }]} />
    <Clock
      from={T.five}
      to={T.seven}
      time="5:30 A.M."
      place="Outpost Camp · mile 3.8"
      placeAt={T.outpost}
      tips={[
        { text: "Headache? Slow down", at: T.headache },
        { text: "Worse? Turn back", at: T.worse, gold: true },
      ]}
    />
    <Clock
      from={T.seven}
      to={T.eleven}
      time="7:30 A.M."
      place="Trail Camp · mile 6"
      placeAt={T.trailCamp}
      tips={[
        { text: "Fill up (filter it first)", at: T.fill },
        { text: "Last easy water on the way up", at: T.last, gold: true },
      ]}
    />

    {/* the top: Bryce's photo of the summit hut (2023) */}
    <PhotoScene src="trailbrief/whitney-summit-hut.jpg" from={T.eleven + 26} to={T.done + 14} credit={HUT_CREDIT} color framed tag="The top" sub="14,505 ft" subAt={T.feet} zoom={[1.0, 1.05]} />
    <Clock from={T.eleven} to={T.done - 2} time="11:30 A.M." />

    {/* head fake */}
    <DayChart from={T.done - 6} to={T.cta + 6} />
    <Head from={T.done} to={T.no} big="Done?" bigSize={170} top={300} />
    <Head from={T.no} to={T.only} big="No." bigSize={200} top={290} />
    <Head from={T.only} to={T.threePm} big="Only halfway" bigSize={150} sub="11 miles back down" subAt={T.miles11} top={270} />

    <Clock from={T.threePm} to={T.recgov} time="3:00 P.M." place="Back at Trail Camp" placeAt={T.backAt} tips={[{ text: "Rest your knees", at: T.knees }]} />

    {/* re-hook: the official estimate, then the payoff */}
    <Head from={T.recgov} to={T.ours} kicker="Recreation.gov says" big="12–14 hours" bigSize={150} sub="up and back" subAt={T.upBack} sub2="(shown from our 3 a.m. start)" sub2At={T.twelve + 8} top={250} />
    <Head from={T.ours} to={T.car} kicker="Our sample plan" big="Is slower" bigSize={160} top={280} />
    <Head from={T.car} to={T.six} big="Back at the car?" bigSize={140} top={300} />
    <Clock from={T.six} to={T.cta} time="6:30 P.M." tips={[{ text: "15½ hours", at: T.fifteen, gold: true, size: 110 }]} />

    <EndCard from={T.cta} line1="See the whole sample plan" line2="free" agencies="Recreation.gov, the U.S. Forest Service or the National Park Service" />
    <Captions words={SAMPLE_WORDS} hideFrom={T.cta} y={1310} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
