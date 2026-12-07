import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, Slam, Vignette, clamp } from "../brand";
import { Backdrop, EndCard, Head, SH } from "./cards";
import { Captions, fr } from "./story-kit";
import { CAL_WORDS } from "./permit-calendar-words";

// "Mount Whitney, Half Dome, the Wave. All three use a permit lottery." (calendar slot Mon Dec 7, 2026: free-permit-calendar, website video)
// STORY LOOP (practical version): big question "Would you know when to apply?" stays open to the end.
// Stakes: miss Whitney's lottery and you're stuck with leftovers. Small questions answered fast: Half Dome? (one big lottery a year),
// the Wave? (a new lottery every month). Head fake: "So you check every website, every week? No." Re-hook: 21 permits on one free
// calendar. Payoff: "we email you before the big ones open". CTA (list first, Bryce Dec 1): free lottery reminder.
// NO PERMIT DATES anywhere (official pages could not be re-read the same day: WebFetch served stored copies), so the year rings
// have no month labels and the site screenshots are blurred except the spotlit parts (heading, "Show all 21 permits", the signup form).
// Visuals: public-domain / Bryce's own photos (library), code-drawn year rings, and screenshots of trailbrief.app built from the site's
// main branch (commit 60035ef) with Playwright on Dec 7 (the site's own fonts). Facts: trailbrief-media/videos/2026-12/2026-12-07-free-permit-calendar.facts.md

export const CAL_FRAMES = 825; // 27.5 s: narration ends 26.4 s

const T = {
  halfDome: fr(1100),
  wave: fr(1900),
  all: fr(2900),
  lottery: fr(4100),
  ask: fr(5000),
  miss: fr(6800),
  leftovers: fr(8900),
  hd: fr(10100),
  once: fr(11700),
  tw: fr(12800),
  monthStart: fr(13700),
  monthEnd: fr(15700),
  check: fr(16200),
  no: fr(18900),
  put: fr(19800),
  free: fr(21700),
  email: fr(22700),
  before: fr(23700),
  cta: fr(25200),
};

const fade = (frame: number, from: number, to: number, n = 14) =>
  Math.min(interpolate(frame, [from, from + n], [0, 1], clamp), interpolate(frame, [to - n, to], [1, 0], clamp));

// ---------- photo card (library photos, credited) ----------
type Photo = { src: string; credit: string; pos: string; name: string };
const WHITNEY: Photo = { src: "library/trailbrief/whitney-east-crest.jpg", credit: "Photo: Bryce Bunting, 2023 · Trailbrief", pos: "50% 72%", name: "Mount Whitney" };
const HALFDOME: Photo = { src: "library/half-dome-sunset-2023.jpg", credit: "Photo: NPS, 2023", pos: "50% 10%", name: "Half Dome" };
const WAVE: Photo = { src: "library/the-wave-pool-blm-2012.jpg", credit: "Photo: Bob Wick / BLM, 2012", pos: "50% 42%", name: "The Wave" };

const Card: React.FC<{ p: Photo; y: number; h: number; enter: number; stampAt?: number; zoomFrom: number; zoomTo: number }> = ({ p, y, h, enter, stampAt, zoomFrom, zoomTo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - enter, fps, config: { damping: 18, stiffness: 140 } });
  const z = interpolate(frame, [zoomFrom, zoomTo], [1.0, 1.06], clamp);
  const stamp = stampAt === undefined ? 0 : spring({ frame: frame - stampAt, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: y,
        width: 940,
        height: h,
        borderRadius: 26,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(8,2,12,0.55)",
        border: `3px solid ${C.gold}55`,
        opacity: s,
        transform: `translateY(${((1 - s) * 70).toFixed(1)}px)`,
        backgroundColor: C.plum,
      }}
    >
      <Img src={staticFile(p.src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos, transform: `scale(${z.toFixed(4)})` }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,8,26,0) 45%, rgba(20,8,26,0.78) 100%)" }} />
      <div style={{ position: "absolute", left: 24, bottom: 20, backgroundColor: C.gold, color: C.plum, fontFamily: COND, fontWeight: 700, fontSize: 58, textTransform: "uppercase", padding: "6px 22px 0", borderRadius: 10 }}>{p.name}</div>
      <div style={{ position: "absolute", right: 18, bottom: 14, fontFamily: BODY, fontWeight: 500, fontSize: 20, color: "rgba(255,241,226,0.85)" }}>{p.credit}</div>
      {stampAt === undefined || frame < stampAt ? null : (
        <div
          style={{
            position: "absolute",
            right: 26,
            top: 22,
            padding: "8px 22px 2px",
            border: `5px solid ${C.gold}`,
            borderRadius: 12,
            backgroundColor: "rgba(20,8,26,0.72)",
            color: C.gold,
            fontFamily: COND,
            fontWeight: 700,
            fontSize: 62,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            transform: `rotate(-6deg) scale(${interpolate(stamp, [0, 1], [1.8, 1]).toFixed(3)})`,
            opacity: interpolate(frame - stampAt, [0, 3], [0, 1], clamp),
          }}
        >
          Lottery
        </div>
      )}
    </div>
  );
};

// Hook: three cards stack in as each name is said, then all three get a LOTTERY stamp
const HookCards: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const o = interpolate(frame, [to - 12, to], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Card p={WHITNEY} y={290} h={300} enter={from} stampAt={T.lottery} zoomFrom={from} zoomTo={to} />
      <Card p={HALFDOME} y={620} h={300} enter={T.halfDome - 2} stampAt={T.lottery + 3} zoomFrom={from} zoomTo={to} />
      <Card p={WAVE} y={950} h={300} enter={T.wave - 2} stampAt={T.lottery + 6} zoomFrom={from} zoomTo={to} />
    </AbsoluteFill>
  );
};

// ---------- year ring (12 ticks, no month labels on purpose: no permit dates in this video) ----------
type RingMode = "ask" | "miss" | "once" | "monthly";
const RingScene: React.FC<{
  from: number;
  to: number;
  mode: RingMode;
  photo?: Photo;
  cy: number;
  r: number;
  lines: string[];
  lines2?: string[];
  at2?: number;
}> = ({ from, to, mode, photo, cy, r, lines, lines2, at2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const o = fade(frame, from, to, 12);
  const grow = spring({ frame: frame - from, fps, config: { damping: 16, stiffness: 120 } });
  const cx = 540;
  const ang = (i: number) => (-90 + i * 30) * (Math.PI / 180);
  const pt = (deg: number, rr: number): [number, number] => [cx + rr * Math.cos((deg * Math.PI) / 180), cy + rr * Math.sin((deg * Math.PI) / 180)];
  // "miss": a short gold window at the top; a needle sweeps past it, then leftover dots appear around the rest of the ring
  const needleDeg = interpolate(frame, [from + 8, at2 ?? to], [-100, 150], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 2) });
  const closed = mode === "miss" && needleDeg > -58;
  const arc = (a0: number, a1: number, rr: number) => {
    const [x0, y0] = pt(a0, rr);
    const [x1, y1] = pt(a1, rr);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rr} ${rr} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  const showSecond = lines2 && at2 !== undefined && frame >= at2;
  const shown = showSecond ? lines2! : lines;
  const textAt = showSecond ? at2! : from + (mode === "ask" ? 4 : 9);
  const textOut = interpolate(frame, [to - 13, to - 7], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {photo ? <Card p={photo} y={220} h={400} enter={from - 4} zoomFrom={from} zoomTo={to} /> : null}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${cx} ${cy}) scale(${(0.85 + 0.15 * grow).toFixed(4)}) translate(${-cx} ${-cy})`} opacity={grow}>
          <circle cx={cx} cy={cy} r={r + 36} fill="rgba(20,8,26,0.55)" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,241,226,0.28)" strokeWidth={10} />
          {Array.from({ length: 12 }).map((_, i) => {
            const [x0, y0] = [cx + (r - 22) * Math.cos(ang(i)), cy + (r - 22) * Math.sin(ang(i))];
            const [x1, y1] = [cx + (r + 22) * Math.cos(ang(i)), cy + (r + 22) * Math.sin(ang(i))];
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke="rgba(255,241,226,0.45)" strokeWidth={5} strokeLinecap="round" />;
          })}
          {mode === "miss" ? (
            <>
              <path d={arc(-90, -60, r)} fill="none" stroke={closed ? "rgba(255,241,226,0.35)" : C.gold} strokeWidth={26} strokeLinecap="round" />
              {at2 !== undefined && frame >= at2
                ? [-25, 25, 60, 95, 130, 165, 205, 240].map((d, i) => {
                    const k = interpolate(frame, [at2 + i * 2, at2 + i * 2 + 8], [0, 1], clamp);
                    const [x, y] = pt(d, r);
                    return <circle key={i} cx={x} cy={y} r={9 * k} fill={C.cream} opacity={0.9} />;
                  })
                : null}
              {frame < (at2 ?? to) ? (
                <>
                  <line x1={pt(needleDeg, r - 34)[0]} y1={pt(needleDeg, r - 34)[1]} x2={pt(needleDeg, r + 34)[0]} y2={pt(needleDeg, r + 34)[1]} stroke={C.cream} strokeWidth={8} strokeLinecap="round" />
                  <circle cx={pt(needleDeg, r)[0]} cy={pt(needleDeg, r)[1]} r={12} fill={C.cream} />
                </>
              ) : null}
            </>
          ) : null}
          {mode === "once"
            ? (() => {
                const [x, y] = pt(-90, r);
                const pulse = 1 + 0.18 * Math.sin(((frame - from) / 30) * Math.PI * 2 * 1.2);
                const k = spring({ frame: frame - from - 6, fps, config: { damping: 10, stiffness: 200 } });
                return (
                  <>
                    <circle cx={x} cy={y} r={44 * pulse * k} fill={`${C.gold}44`} />
                    <circle cx={x} cy={y} r={28 * k} fill={C.gold} />
                  </>
                );
              })()
            : null}
          {mode === "monthly"
            ? Array.from({ length: 12 }).map((_, i) => {
                const t0 = T.monthStart + (i * (T.monthEnd - T.monthStart)) / 11;
                const k = spring({ frame: frame - t0, fps, config: { damping: 11, stiffness: 220 } });
                const [x, y] = pt(-90 + i * 30, r);
                return <circle key={i} cx={x} cy={y} r={24 * k} fill={C.gold} stroke={C.plum} strokeWidth={4} />;
              })
            : null}
        </g>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", left: cx - (r - 20), top: cy, width: 2 * r - 40, textAlign: "center", transform: "translateY(-50%)", opacity: textOut }}>
          {mode === "ask" ? (
            <Slam delay={from + 4} style={{ fontFamily: COND, fontWeight: 700, fontSize: 260, lineHeight: 1, color: C.gold, textShadow: SH }}>
              ?
            </Slam>
          ) : (
            shown.map((l, i) => (
              <Slam key={`${showSecond ? "b" : "a"}${i}`} delay={textAt + i * 3} from={1.4} style={{ fontFamily: COND, fontWeight: 700, fontSize: i === 0 ? 76 : 58, lineHeight: 1.02, textTransform: "uppercase", color: i === 0 ? C.gold : C.cream, textShadow: SH }}>
                {l}
              </Slam>
            ))
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- "every website, every week?" -> "No." ----------
const SITES = ["fs.usda.gov", "nps.gov", "blm.gov", "recreation.gov"];
const Tabs: React.FC<{ from: number; to: number; noAt: number }> = ({ from, to, noAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const o = fade(frame, from, to, 10);
  const pos: [number, number, number][] = [
    [110, 720, -5],
    [560, 820, 4],
    [150, 960, 3],
    [520, 1080, -4],
  ];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {SITES.map((s, i) => {
        const k = spring({ frame: frame - from - 6 - i * 6, fps, config: { damping: 12, stiffness: 200 } });
        const out = interpolate(frame, [noAt, noAt + 10], [0, 1], clamp);
        const wob = Math.sin((frame + i * 7) / 3) * 2 * (1 - out);
        const [x, y, rot] = pos[i];
        return (
          <div
            key={s}
            style={{
              position: "absolute",
              left: x,
              top: y,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 28px 14px",
              borderRadius: "22px 22px 8px 8px",
              backgroundColor: C.cream,
              color: C.plum,
              fontFamily: BODY,
              fontWeight: 700,
              fontSize: 46,
              boxShadow: "0 18px 40px rgba(8,2,12,0.5)",
              opacity: k * (1 - out),
              transform: `translate(${(out * (i % 2 ? 300 : -300)).toFixed(1)}px, ${((1 - k) * 60 + out * 120).toFixed(1)}px) rotate(${(rot + wob).toFixed(2)}deg) scale(${(0.6 + 0.4 * k).toFixed(3)})`,
            }}
          >
            <span style={{ width: 22, height: 22, borderRadius: 99, border: `4px solid ${C.sub}` }} />
            {s}
          </div>
        );
      })}
      {frame >= noAt ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 260 }}>
          <Slam delay={noAt} from={2.2} style={{ fontFamily: COND, fontWeight: 700, fontSize: 330, lineHeight: 1, color: C.gold, textShadow: SH, textTransform: "uppercase" }}>
            No.
          </Slam>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- a screenshot of trailbrief.app seen through a camera window (blurred except the spotlit box) ----------
const WX = 60;
const WY = 585;
const WW = 960;
const WH = 690;
type Box = [number, number, number, number];
type Key = { at: number; cam: [number, number, number]; spot: Box };
const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const MOVE = 22;
const SiteCam: React.FC<{ src: string; w: number; h: number; from: number; to: number; keys: Key[] }> = ({ src, w, h, from, to, keys }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  let cam = [...keys[0].cam];
  let spot = [...keys[0].spot];
  keys.slice(1).forEach((k) => {
    const t = smooth(interpolate(frame, [k.at, k.at + MOVE], [0, 1], clamp));
    cam = cam.map((v, j) => v + (k.cam[j] - v) * t);
    spot = spot.map((v, j) => v + (k.spot[j] - v) * t);
  });
  const opacity = fade(frame, from, to, 14);
  const push = interpolate(frame, [from, to], [1, 1.035], clamp);
  const s = (WW / cam[2]) * push;
  const tx = WW / 2 - cam[0] * s;
  const ty = WH / 2 - cam[1] * s;
  const file = staticFile(src);
  const [x0, y0, x1, y1] = spot;
  const pad = 10;
  return (
    <AbsoluteFill style={{ opacity }}>
      <div style={{ position: "absolute", left: WX, top: WY, width: WW, height: WH, overflow: "hidden", borderRadius: 22, backgroundColor: "#DCD2CC", boxShadow: "0 30px 80px rgba(8,2,12,0.6)", border: `3px solid ${C.gold}66` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0", transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})` }}>
          <Img src={file} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, filter: "blur(7px) brightness(0.62) saturate(0.7)" }} />
          <Img
            src={file}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: w,
              height: h,
              clipPath: `inset(${(y0 - pad).toFixed(1)}px ${(w - x1 - pad).toFixed(1)}px ${(h - y1 - pad).toFixed(1)}px ${(x0 - pad).toFixed(1)}px round 12px)`,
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
        </div>
        <div style={{ position: "absolute", right: 14, bottom: 14, padding: "6px 14px 4px", borderRadius: 999, backgroundColor: "rgba(42,22,51,0.88)", fontFamily: BODY, fontWeight: 600, fontSize: 26, color: C.cream }}>
          trailbrief.app · free permit calendar
        </div>
      </div>
    </AbsoluteFill>
  );
};

// calendar.png: the homepage's "The permit calendar" section (1650x2123, 1100 px wide at 1.5x); signup.png: the signup section on a phone (1075x1845, 430 px at 2.5x)
const BUTTON_21: Box = [665, 1790, 982, 1866];
const CAL_HEAD: Box = [32, 150, 1000, 342];
const SIGNUP_FORM: Box = [60, 740, 1015, 1335];

export const PermitCalendarStory: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Backdrop />

    {/* hook: Mount Whitney, Half Dome, the Wave -> all three use a permit lottery */}
    <HookCards from={0} to={T.ask + 10} />

    {/* big question: would you know when to apply? */}
    <RingScene from={T.ask - 2} to={T.miss + 8} mode="ask" cy={980} r={250} lines={[]} />
    <Head from={T.ask} to={T.miss} kicker="Would you know" big="When to apply?" bigSize={140} top={250} />

    {/* stakes: miss Whitney's lottery -> stuck with leftovers */}
    <RingScene from={T.miss - 4} to={T.hd + 8} mode="miss" photo={WHITNEY} cy={980} r={190} lines={["Miss it?"]} lines2={["Leftovers"]} at2={T.leftovers} />

    {/* Half Dome: one big lottery a year */}
    <RingScene from={T.hd - 4} to={T.tw + 8} mode="once" photo={HALFDOME} cy={980} r={190} lines={["1 big", "lottery", "a year"]} />

    {/* the Wave: a new lottery every month */}
    <RingScene from={T.tw - 4} to={T.check + 8} mode="monthly" photo={WAVE} cy={980} r={190} lines={["Every", "month"]} />

    {/* head fake: every website, every week? No. */}
    <Head from={T.check} to={T.no} kicker="Check every website" big="Every week?" bigSize={150} top={300} />
    <Tabs from={T.check - 2} to={T.put + 6} noAt={T.no} />

    {/* re-hook: 21 permits on one free calendar */}
    <SiteCam
      src="site/calendar.png"
      w={1650}
      h={2123}
      from={T.put - 6}
      to={T.email + 8}
      keys={[
        { at: 0, cam: [823, 1790, 720], spot: BUTTON_21 },
        { at: T.free - 6, cam: [550, 400, 1100], spot: CAL_HEAD },
      ]}
    />
    <Head from={T.put} to={T.email} kicker="We put" big="21 permits" bigSize={150} sub="on one free calendar" subAt={T.free} top={210} />

    {/* payoff: we email you before the big ones open */}
    <SiteCam src="site/signup.png" w={1075} h={1845} from={T.email - 6} to={T.cta + 6} keys={[{ at: 0, cam: [537, 1040, 1075], spot: SIGNUP_FORM }]} />
    <Head from={T.email} to={T.cta} big="We email you" bigSize={150} sub="before the big ones open" subAt={T.before} top={230} />

    <EndCard from={T.cta} line1="Get the lottery" line2="reminder free" agencies="Recreation.gov, the U.S. Forest Service, the National Park Service or the Bureau of Land Management" />
    <Captions words={CAL_WORDS} hideFrom={T.cta} y={1310} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
