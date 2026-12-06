import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, Vignette, clamp } from "../brand";
import { Backdrop, EndCard, Head } from "./cards";
import { Captions, fr } from "./story-kit";
import { TRIP_WORDS } from "./trip-pass-words";

// "Mount Whitney in one day? This plan has you hiking at 3 a.m." (calendar slot Sun Dec 6, 2026: inside-a-trip-pass, website video)
// STORY LOOP (practical version): the hook's question (why 3 a.m.?) stays open to the end. Stakes: a permit, even for a day hike;
// summer permits start with a lottery. Small questions answered fast: which days? (10 ranked dates), don't win? (backup plan).
// Then training, gear, the big day hour by hour. Head fake: "So you keep going until you reach the top? No." Re-hook: the
// turnaround rule. Payoff: "So you can head down by noon if storms are forecast." CTA (list first, Bryce Dec 1): free lottery reminder.
// Visuals: the real pages of the free sample Trip Pass PDF (trailbrief.app/sample/Trailbrief-Trip-Pass-Sample.pdf, rendered at
// 150 dpi). Only the spotlit part of each page is sharp; the rest is blurred, so the only readable text is what the facts file covers
// (the independent check flagged the page-2 intro sentence and the page-3 backup bullets, so those stay blurred).
// page3.png is not in the site repo's public/pages yet: render it from public/sample/Trailbrief-Trip-Pass-Sample.pdf with `pdftoppm -r 150 -f 3 -l 3 -png` (1275x1650, same as the other page images).
// Facts: trailbrief-media/videos/2026-12/2026-12-06-inside-a-trip-pass.facts.md. No photos, no AI images.

export const TRIP_FRAMES = 1290; // 43.0 s: narration ends 41.5 s

const T = {
  three: fr(3900),
  sample: fr(5100),
  permit: fr(7400),
  dayhike: fr(8900),
  lottery: fr(10200),
  which: fr(12600),
  ranks: fr(14200),
  mostly: fr(15800),
  dontWin: fr(17200),
  backup: fr(17800),
  train: fr(18900),
  every: fr(21300),
  gear: fr(22800),
  bigDay: fr(25600),
  keepGoing: fr(28800),
  no: fr(31200),
  ifNot: fr(32100),
  campTop: fr(34300),
  why: fr(36700),
  headDown: fr(38400),
  storms: fr(39900),
  cta: fr(41300),
};

// ---------- a page of the sample plan, seen through a camera window ----------
const PW = 1275; // page image size (letter at 150 dpi)
const PH = 1650;
const WX = 60; // window on screen
const WY = 585;
const WW = 960;
const WH = 690;
type Box = [number, number, number, number]; // x0, y0, x1, y1 in page px
type Key = { at: number; cam: [number, number, number]; spot: Box }; // cam = center x, center y, visible width (page px)
const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const MOVE = 22; // frames per camera move (slow and steady, no snap zooms)

const PageCam: React.FC<{ src: string; from: number; to: number; keys: Key[]; full?: boolean }> = ({ src, from, to, keys, full }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  let cam = [...keys[0].cam];
  let spot = [...keys[0].spot];
  keys.slice(1).forEach((k) => {
    const t = smooth(interpolate(frame, [k.at, k.at + MOVE], [0, 1], clamp));
    cam = cam.map((v, j) => v + (k.cam[j] - v) * t);
    spot = spot.map((v, j) => v + (k.spot[j] - v) * t);
  });
  const opacity = Math.min(interpolate(frame, [from, from + 14], [0, 1], clamp), interpolate(frame, [to - 14, to], [1, 0], clamp));
  const push = interpolate(frame, [from, to], [1, 1.035], clamp); // steady slow push-in
  const s = (WW / cam[2]) * push;
  const tx = WW / 2 - cam[0] * s;
  const ty = WH / 2 - cam[1] * s;
  const file = staticFile(`pages/${src}`);
  const [x0, y0, x1, y1] = spot;
  const pad = 10;
  return (
    <AbsoluteFill style={{ opacity }}>
      <div
        style={{
          position: "absolute",
          left: WX,
          top: WY,
          width: WW,
          height: WH,
          overflow: "hidden",
          borderRadius: 22,
          backgroundColor: "#DCD2CC",
          boxShadow: "0 30px 80px rgba(8,2,12,0.6)",
          border: `3px solid ${C.gold}66`,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, transformOrigin: "0 0", transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})` }}>
          <Img src={file} style={{ position: "absolute", left: 0, top: 0, width: PW, height: PH, filter: full ? "none" : "blur(5px) brightness(0.62) saturate(0.7)" }} />
          {full ? null : (
            <>
              <Img
                src={file}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: PW,
                  height: PH,
                  clipPath: `inset(${(y0 - pad).toFixed(1)}px ${(PW - x1 - pad).toFixed(1)}px ${(PH - y1 - pad).toFixed(1)}px ${(x0 - pad).toFixed(1)}px round 12px)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: x0 - pad - 5,
                  top: y0 - pad - 5,
                  width: x1 - x0 + 2 * pad + 10,
                  height: y1 - y0 + 2 * pad + 10,
                  borderRadius: 16,
                  border: `${(6 / s).toFixed(2)}px solid ${C.gold}`,
                  boxShadow: `0 0 ${(30 / s).toFixed(1)}px rgba(247,197,72,0.55)`,
                }}
              />
            </>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            right: 14,
            bottom: 14,
            padding: "6px 14px 4px",
            borderRadius: 999,
            backgroundColor: "rgba(42,22,51,0.88)",
            fontFamily: BODY,
            fontWeight: 600,
            fontSize: 24,
            color: C.cream,
          }}
        >
          Free sample plan · trailbrief.app/sample-plan
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- "Here's what's inside": the pages fan in ----------
const FAN_PAGES = ["page1.png", "page2.png", "page3.png", "page5.png", "page7.png", "page8.png"];
const Fan: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const opacity = Math.min(interpolate(frame, [from, from + 12], [0, 1], clamp), interpolate(frame, [to - 14, to], [1, 0], clamp));
  const n = FAN_PAGES.length;
  return (
    <AbsoluteFill style={{ opacity, perspective: 1800 }}>
      <div style={{ position: "absolute", left: 540, top: 960, transform: `scale(${interpolate(frame, [from, to], [0.98, 1.06], clamp).toFixed(4)})` }}>
        {FAN_PAGES.map((p, i) => {
          const enter = spring({ frame: frame - from - i * 3, fps, config: { damping: 16, stiffness: 120 } });
          const w = 360;
          const h = 466;
          const k = i - (n - 1) / 2;
          const tx = k * 118;
          const ty = Math.abs(k) * 26 + interpolate(enter, [0, 1], [1100, 0]);
          const rz = k * 6;
          const rx = interpolate(enter, [0, 1], [50, 0]);
          return (
            <div
              key={p}
              style={{
                position: "absolute",
                width: w,
                height: h,
                left: -w / 2,
                top: -h / 2,
                zIndex: i,
                transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotate(${rz.toFixed(2)}deg)`,
                borderRadius: 10,
                overflow: "hidden",
                boxShadow: "0 24px 60px rgba(12,4,16,0.55)",
                backgroundColor: "#fff",
              }}
            >
              <Img src={staticFile(`pages/${p}`)} style={{ width: w, height: h, display: "block" }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// page 1: title + trip stats; page 5: summit day; page 2: permit plan; page 3: ranked dates + backups; page 7: weeks; page 8: gear
const ROW_3AM: Box = [80, 745, 600, 818];
const ROW_SUMMIT: Box = [80, 982, 1190, 1048];
const NOON: Box = [598, 985, 1190, 1046];
const TURN: Box = [88, 1226, 1188, 1366];

export const TripPassStory: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Backdrop />
    {/* hook heads sit at top 300 so the kicker clears the Instagram grid crop (top 240 px) on the cover frame */}
    {/* hook: "Mount Whitney in one day?" on the plan's cover, then the 3:00 a.m. start in the summit-day table */}
    <PageCam
      src="page1.png"
      from={-14}
      to={T.three + 6}
      keys={[
        { at: 0, cam: [637, 430, 1275], spot: [70, 170, 1205, 665] },
        { at: 8, cam: [637, 410, 1160], spot: [70, 170, 1205, 665] },
      ]}
    />
    <PageCam src="page5.png" from={T.three - 8} to={T.sample + 6} keys={[{ at: 0, cam: [380, 790, 660], spot: ROW_3AM }]} />
    <Head from={-8} to={T.three} kicker="Mount Whitney" big="In one day?" bigSize={150} top={300} />
    <Head from={T.three} to={T.sample} kicker="This plan has you" big="Hiking at 3 a.m." bigSize={140} top={300} />

    {/* "It's our sample plan. Here's what's inside." */}
    <Fan from={T.sample - 6} to={T.permit + 6} />
    <Head from={T.sample} to={T.permit} kicker="Our sample plan" big="What's inside" bigSize={150} top={300} />

    {/* permit + lottery */}
    <PageCam
      src="page2.png"
      from={T.permit - 6}
      to={T.which + 6}
      keys={[{ at: 0, cam: [640, 565, 1150], spot: [86, 488, 1190, 580] }]}
    />
    <Head from={T.permit} to={T.lottery} big="You need a permit" bigSize={120} sub="even for a day hike" subAt={T.dayhike} top={230} />
    <Head from={T.lottery} to={T.which} kicker="Summer permits start with a" big="Lottery" bigSize={170} top={230} />

    {/* which days? ranked dates, then the backup plan */}
    <PageCam
      src="page3.png"
      from={T.which - 6}
      to={T.train + 6}
      keys={[
        { at: 0, cam: [637, 440, 1140], spot: [86, 305, 1190, 565] },
        { at: T.dontWin, cam: [637, 700, 1140], spot: [86, 582, 1190, 618] },
      ]}
    />
    <Head from={T.which} to={T.ranks} big="Which days?" bigSize={170} top={230} />
    <Head from={T.ranks} to={T.dontWin} kicker="The plan ranks" big="10 dates" bigSize={170} sub="mostly weekdays" subAt={T.mostly} top={200} />
    <Head from={T.dontWin} to={T.train} kicker="Don't win?" big="Backup plan" bigSize={160} top={230} />

    {/* training: pan down the week-by-week table */}
    <PageCam
      src="page7.png"
      from={T.train - 6}
      to={T.gear + 6}
      full
      keys={[
        { at: 0, cam: [637, 470, 1275], spot: [0, 0, 0, 0] },
        { at: T.train + 30, cam: [637, 1000, 1275], spot: [0, 0, 0, 0] },
      ]}
    />
    <Head from={T.train} to={T.gear} big="16 weeks of training" bigSize={120} sub="every week spelled out" subAt={T.every} top={230} />

    {/* gear */}
    <PageCam src="page8.png" from={T.gear - 6} to={T.bigDay + 6} keys={[{ at: 0, cam: [640, 400, 1220], spot: [86, 104, 1112, 202] }]} />
    <Head from={T.gear} to={T.bigDay} big="Gear list" bigSize={170} sub="built from what you already own" subAt={T.gear + 10} top={230} />

    {/* the big day, the head fake and the turnaround rule */}
    <PageCam
      src="page5.png"
      from={T.bigDay - 6}
      to={T.why + 6}
      keys={[
        { at: 0, cam: [637, 960, 1275], spot: [84, 708, 1190, 1215] },
        { at: T.keepGoing, cam: [637, 1015, 1100], spot: ROW_SUMMIT },
        { at: T.ifNot, cam: [637, 1295, 1150], spot: TURN },
      ]}
    />
    <Head from={T.bigDay} to={T.keepGoing} kicker="Summit day" big="Hour by hour" bigSize={160} top={230} />
    <Head from={T.keepGoing} to={T.no} kicker="So you keep going" big="To the top?" bigSize={170} top={230} />
    <Head from={T.no} to={T.ifNot} big="No." bigSize={280} top={200} />
    <Head from={T.ifNot} to={T.why} kicker="Not at Trail Camp by 8:30?" big="That's your top" bigSize={130} sub="for the day" subAt={T.campTop} top={210} />

    {/* payoff: why 3 a.m.? */}
    <PageCam
      src="page5.png"
      from={T.why - 6}
      to={T.cta + 4}
      keys={[
        { at: 0, cam: [380, 790, 660], spot: ROW_3AM },
        { at: T.headDown, cam: [880, 1015, 720], spot: NOON },
      ]}
    />
    <Head from={T.why} to={T.headDown} big="Why 3 a.m.?" bigSize={170} top={230} />
    <Head from={T.headDown} to={T.cta} big="Head down by noon" bigSize={130} sub="if storms are forecast" subAt={T.storms} top={210} />

    <EndCard from={T.cta} line1="Get the lottery" line2="reminder free" agencies="Recreation.gov, the U.S. Forest Service or the National Park Service" />
    <Captions words={TRIP_WORDS} hideFrom={T.cta} y={1310} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
