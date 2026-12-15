import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, COND, Grain, Slam, Topo, Vignette, clamp } from "../brand";
import { EndCard, Head, SH } from "./cards";
import { Captions, fr } from "./story-kit";
import { GC_WORDS } from "./gc-words";

// "Want to camp inside the Grand Canyon in May?" (calendar slot Tue Dec 15, 2026: grand-canyon-may-lottery, permit video)
// STORY LOOP (practical): hook = camp inside the canyon in May?; stakes = up to 750 win an early time and the park says the
// most wanted spots are usually gone by then; smaller question "Do you pick your campsite when you enter? No."; then the
// dates and the $10; head fake "Didn't win? It's not over."; payoff = everyone who entered can book what's left from Jan 20.
// CTA: free lottery reminder (U.S. permit video). Facts: NPS Grand Canyon backcountry pages + Recreation.gov, re-read Dec 15, 2026
// (trailbrief-media/videos/2026-12/2026-12-15-grand-canyon-may-lottery.facts.md).
// The only photo is USGS's public-domain "Grand Canyon South Kaibab Trail at sunset" (library).

const T = {
  permit: fr(2900),
  opens: fr(3800),
  dec16: fr(4800),
  up: fr(6300),
  n750: fr(6600),
  book: fr(8700),
  park: fr(9700),
  wanted: fr(10800),
  gone: fr(12000),
  ask: fr(13100),
  no: fr(15100),
  justEnter: fr(15700),
  last: fr(16800),
  jan1: fr(17600),
  costs: fr(18800),
  ten: fr(19400),
  winLose: fr(20200),
  winners: fr(21300),
  jan5: fr(23600),
  didnt: fr(24900),
  over: fr(25700),
  everyone: fr(26800),
  left: fr(28000),
  jan20: fr(28700),
  end: fr(30200),
};
export const GC_FRAMES = 956; // 31.9 s: narration ends 30.6 s

const UP: React.CSSProperties = { fontFamily: COND, fontWeight: 700, textTransform: "uppercase", textAlign: "center" };
const fade = (f: number, from: number, to: number, n = 10) =>
  Math.min(interpolate(f, [from, from + n], [0, 1], clamp), interpolate(f, [to - n, to], [1, 0], clamp));
const pop = (f: number, at: number) => interpolate(f, [at, at + 5, at + 9], [0, 1.18, 1], clamp);
const PHOTO = "library/grand-canyon-south-kaibab-sunset.jpg";
const CREDIT = "Photo: USGS / Thomas M. Gushue, 2011 · South Kaibab Trail at sunset";

// photo is 2400x1800; full-bleed portrait crop: height 1920 -> width 2560
const PH = 1920;
const PW = (PH * 2400) / 1800;
const PX = 540 - PW * 0.46;

// ---------- backdrop: brand plum + a very dark, blurred copy of the canyon photo drifting under it ----------
const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.plum, overflow: "hidden" }}>
      <Img src={staticFile("library/gc-blur.jpg")} style={{ position: "absolute", left: -900, top: -100, height: 2150, width: 2867, transform: `translateX(${(-f * 0.25).toFixed(1)}px)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,22,51,0.66) 0%, rgba(42,22,51,0.5) 45%, rgba(42,22,51,0.9) 85%)" }} />
      <Topo opacity={0.35} />
    </AbsoluteFill>
  );
};

const CreditLine: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <div style={{ position: "absolute", left: 70, top: 1450, maxWidth: 900, opacity: from === 0 ? interpolate(f, [to - 8, to], [1, 0], clamp) : fade(f, from, to, 8), fontFamily: BODY, fontWeight: 500, fontSize: 25, color: "rgba(255,241,226,0.9)", textShadow: "0 2px 8px rgba(20,8,26,1)" }}>
      {CREDIT}
    </div>
  );
};

// ---------- hook: the canyon, full screen; dims under the "lottery opens Dec 16" card ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const to = T.up + 8;
  if (f >= to) return null;
  const z = interpolate(f, [0, to], [1.0, 1.09], clamp);
  const dim = interpolate(f, [T.permit - 4, T.permit + 10], [0, 0.7], clamp);
  const op = interpolate(f, [to - 12, to], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(PHOTO)} style={{ position: "absolute", left: PX, top: 0, width: PW, height: PH, filter: "brightness(1.12) saturate(1.08) contrast(1.04)", transform: `scale(${z.toFixed(4)})`, transformOrigin: "46% 52%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(20,8,26,0.55) 0%, rgba(20,8,26,0.15) 26%, rgba(20,8,26,0) 42%, rgba(42,22,51,0.1) 62%, ${C.plum} 92%)` }} />
      <AbsoluteFill style={{ backgroundColor: C.plum, opacity: dim }} />
    </AbsoluteFill>
  );
};

const HookText: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= T.permit + 2) return null;
  const op = interpolate(f, [T.permit - 6, T.permit + 2], [1, 0], clamp);
  const s = spring({ frame: f + 4, fps: 30, config: { damping: 14, stiffness: 200, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ ...UP, opacity: op, alignItems: "center", paddingTop: 250 }}>
      <div style={{ fontSize: 54, letterSpacing: "0.1em", color: C.plum, backgroundColor: C.cream, padding: "8px 28px 2px", borderRadius: 10 }}>Grand Canyon, Arizona</div>
      <div style={{ width: 960, marginTop: 30, fontSize: 132, lineHeight: 0.92, color: C.cream, textShadow: "0 8px 30px rgba(20,8,26,0.95), 0 2px 6px rgba(20,8,26,0.9)", transform: `scale(${interpolate(s, [0, 1], [1.2, 1]).toFixed(4)})` }}>
        Camp <span style={{ color: C.gold }}>inside</span> the canyon
        <br />
        in <span style={{ color: C.gold }}>May?</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- the permit + the opening day ----------
const OpensScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.permit - 2;
  const to = T.up + 4;
  if (f < from || f >= to) return null;
  const cal = spring({ frame: f - (T.opens - 4), fps, config: { damping: 14, stiffness: 170, mass: 0.7 } });
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <Head from={from + 2} to={to} kicker="You need a" big="Permit" bigSize={210} top={230} />
      {f >= T.opens - 4 ? (
        <div style={{ position: "absolute", left: 540 - 230, top: 640, width: 460, opacity: cal, transform: `translateY(${((1 - cal) * 60).toFixed(1)}px) rotate(-2deg)` }}>
          <div style={{ borderRadius: 30, overflow: "hidden", boxShadow: "0 30px 80px rgba(8,2,12,0.6)" }}>
            <div style={{ ...UP, backgroundColor: C.amber, color: C.plum, fontSize: 70, padding: "16px 0 6px", letterSpacing: "0.12em" }}>Dec</div>
            <div style={{ ...UP, backgroundColor: C.cream, color: C.plum, fontSize: 250, lineHeight: 1, padding: "26px 0 6px" }}>
              {f >= T.dec16 - 2 ? <Slam delay={T.dec16 - 2} from={1.6}>16</Slam> : <span style={{ opacity: 0 }}>16</span>}
            </div>
          </div>
          <svg width={460} height={40} style={{ position: "absolute", left: 0, top: -18 }}>
            {[110, 350].map((x) => <rect key={x} x={x - 12} y={0} width={24} height={40} rx={12} fill={C.sub} />)}
          </svg>
        </div>
      ) : null}
      {f >= T.dec16 ? (
        <div style={{ position: "absolute", left: 70, width: 940, top: 1080, ...UP }}>
          <Slam delay={T.dec16} from={1.4} style={{ fontSize: 84, color: C.gold, textShadow: SH }}>Lottery opens</Slam>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.cream, textTransform: "none", marginTop: 6, opacity: interpolate(f, [T.dec16 + 6, T.dec16 + 14], [0, 1], clamp) }}>
            For trips starting in May 2027
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- up to 750 win a time to book early; the most wanted spots go first ----------
const Dots: React.FC = () => {
  const f = useCurrentFrame();
  // 750 dots = 30 columns x 25 rows, one per lottery winner
  const cols = 30;
  const size = 18;
  const gap = 7;
  const x0 = 540 - (cols * size + (cols - 1) * gap) / 2;
  const lit = interpolate(f, [T.n750, T.n750 + 26], [0, 750], { ...clamp, easing: Easing.out(Easing.cubic) });
  const dim = interpolate(f, [T.park, T.park + 10], [1, 0.16], clamp);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: dim }}>
      {Array.from({ length: 750 }).map((_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const on = i < lit;
        return <rect key={i} x={x0 + c * (size + gap)} y={545 + r * (size + gap)} width={size} height={size} rx={6} fill={on ? C.gold : "rgba(255,241,226,0.12)"} />;
      })}
    </svg>
  );
};

const Tent: React.FC<{ x: number; y: number; taken: number; at: number }> = ({ x, y, taken, at }) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const col = taken > 0.5 ? "rgba(255,241,226,0.28)" : C.gold;
  return (
    <g transform={`translate(${x} ${y}) scale(${(inn * 1.05).toFixed(3)})`}>
      <path d="M-62 40 L0 -52 L62 40 Z" fill={col} stroke={C.plum} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-14 40 L0 6 L14 40 Z" fill={C.plum} />
      {taken > 0 ? (
        <g opacity={taken}>
          <line x1={-46} y1={-36} x2={46} y2={36} stroke={C.cream} strokeWidth={10} strokeLinecap="round" />
          <line x1={46} y1={-36} x2={-46} y2={36} stroke={C.cream} strokeWidth={10} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

const WinnersScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.up - 2;
  const to = T.ask + 4;
  if (f < from || f >= to) return null;
  const n = Math.round(interpolate(f, [T.n750, T.n750 + 26], [0, 750], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const tents = [180, 324, 468, 612, 756, 900];
  // six tents stand for "the most wanted spots": five are taken, one is left (drawing, not a count)
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      {f < T.park ? (
        <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 215, opacity: interpolate(f, [T.park - 6, T.park], [1, 0], clamp) }}>
          <div style={{ fontSize: 52, letterSpacing: "0.14em", color: C.cream, textShadow: SH }}>Up to</div>
          <div style={{ fontSize: 210, lineHeight: 0.9, color: C.gold, textShadow: SH }}>{n}</div>
          <div style={{ fontSize: 60, color: C.cream, textShadow: SH, opacity: interpolate(f, [T.book - 8, T.book], [0, 1], clamp) }}>win a time to book early</div>
        </AbsoluteFill>
      ) : (
        <Head from={T.park} to={to} kicker="The park says" big="Top spots" bigSize={190} sub="usually go by then" subAt={T.gone - 4} top={215} />
      )}
      <Dots />
      {f >= T.park ? (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {tents.map((x, i) => {
            const at = T.park + 4 + i * 3;
            const takeAt = T.wanted + 6 + i * 4.5;
            const taken = i === 5 ? 0 : interpolate(f, [takeAt, takeAt + 5], [0, 1], clamp);
            return <Tent key={i} x={x} y={860} taken={taken} at={at} />;
          })}
        </svg>
      ) : null}
      {f >= T.park ? (
        <div style={{ position: "absolute", left: 90, width: 900, top: 975, padding: "12px 18px", borderRadius: 16, backgroundColor: "rgba(20,8,26,0.78)", textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 30, lineHeight: 1.35, color: C.cream, opacity: interpolate(f, [T.wanted, T.wanted + 10], [0, 1], clamp) }}>
          For now, Bright Angel and Cottonwood campgrounds aren&rsquo;t in the lottery (closed after flash flooding).
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 70, width: 940, top: 1196, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 26, color: C.muted }}>
        {f >= T.park ? "Drawing, not a count · " : "One square per winner · "}Source: Grand Canyon National Park
      </div>
    </AbsoluteFill>
  );
};

// ---------- smaller question: do you pick your campsite? No. ----------
const AskScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = T.ask - 2;
  const to = T.last + 4;
  if (f < from || f >= to) return null;
  const card = spring({ frame: f - from, fps, config: { damping: 15, stiffness: 160 } });
  const strike = interpolate(f, [T.no + 2, T.no + 9], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      {f < T.no ? (
        <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 220 }}>
          <Slam delay={from + 2} style={{ fontSize: 120, lineHeight: 0.95, color: C.cream, textShadow: SH, width: 960 }}>
            Pick your <span style={{ color: C.gold }}>campsite</span>
            <br />
            when you enter?
          </Slam>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ ...UP, alignItems: "center", paddingTop: 190 }}>
          <Slam delay={T.no} from={2.2} style={{ fontSize: 300, lineHeight: 1, color: C.gold, textShadow: SH }}>No.</Slam>
          {f >= T.justEnter ? <Slam delay={T.justEnter} from={1.4} style={{ fontSize: 84, color: C.cream, textShadow: SH, marginTop: -6 }}>You just enter</Slam> : null}
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", left: 140, top: 700, width: 800, padding: "34px 44px 30px", borderRadius: 30, backgroundColor: "rgba(20,8,26,0.78)", border: `4px solid ${C.gold}66`, boxShadow: "0 30px 80px rgba(8,2,12,0.6)", opacity: card, transform: `translateY(${((1 - card) * 60).toFixed(1)}px) rotate(1.5deg)` }}>
        <div style={{ ...UP, fontSize: 52, letterSpacing: "0.18em", color: C.amber, textAlign: "left" }}>Lottery entry</div>
        {[
          ["Your name", true],
          ["Campsite", false],
          ["Trip plan", false],
        ].map(([label, ok], i) => (
          <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 26, paddingBottom: 12, borderBottom: "3px dashed rgba(255,241,226,0.3)" }}>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 48, color: ok ? C.cream : `rgba(255,241,226,${(0.85 - 0.45 * strike).toFixed(2)})` }}>{label as string}</div>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 54, color: ok ? C.gold : C.muted }}>{ok ? "✓" : f < T.no ? "?" : ""}</div>
            {!ok ? <div style={{ position: "absolute", left: -10, top: 30, height: 8, width: `${(strike * 104).toFixed(1)}%`, backgroundColor: C.gold, borderRadius: 4 }} /> : null}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- the timeline: Dec 16 -> Jan 1 -> Jan 5 -> Jan 20 -> Feb 1 ----------
const NODES: { d: string; l1: string; l2: string; at: number }[] = [
  { d: "Dec 16", l1: "Opens", l2: "", at: T.last },
  { d: "Jan 1", l1: "Last", l2: "day", at: T.jan1 },
  { d: "Jan 5", l1: "Winners", l2: "book", at: T.jan5 },
  { d: "Jan 20", l1: "All who", l2: "entered", at: T.jan20 },
  { d: "Feb 1", l1: "Everyone", l2: "else", at: T.jan20 + 16 },
];
const NX = (i: number) => 125 + i * 207.5;

const Timeline: React.FC<{ y: number }> = ({ y }) => {
  const f = useCurrentFrame();
  const reach = interpolate(
    f,
    [T.last, T.jan1, T.jan5 - 6, T.jan5, T.jan20 - 6, T.jan20, T.jan20 + 10, T.jan20 + 16],
    [0, 1, 1, 2, 2, 3, 3, 4],
    { ...clamp, easing: Easing.inOut(Easing.cubic) },
  );
  return (
    <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: y }}>
      <line x1={NX(0)} y1={110} x2={NX(4)} y2={110} stroke="rgba(255,241,226,0.22)" strokeWidth={12} strokeLinecap="round" />
      <line x1={NX(0)} y1={110} x2={NX(0) + (NX(4) - NX(0)) * (reach / 4)} y2={110} stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
      {NODES.map((n, i) => {
        const on = f >= n.at;
        const s = on ? pop(f, n.at - 3) || 1 : 1;
        const lab = on ? (i === 3 ? C.gold : C.muted) : "rgba(255,241,226,0.3)";
        return (
          <g key={n.d} transform={`translate(${NX(i)} 110)`}>
            <circle r={28 * s} fill={on ? (i === 3 ? C.gold : C.amber) : C.plum} stroke={on ? C.cream : "rgba(255,241,226,0.4)"} strokeWidth={6} />
            <text y={-50} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={60} fill={on ? C.cream : "rgba(255,241,226,0.4)"}>{n.d.toUpperCase()}</text>
            <text y={92} textAnchor="middle" fontFamily={COND} fontWeight={600} fontSize={44} fill={lab}>{n.l1.toUpperCase()}</text>
            <text y={138} textAnchor="middle" fontFamily={COND} fontWeight={600} fontSize={44} fill={lab}>{n.l2.toUpperCase()}</text>
          </g>
        );
      })}
    </svg>
  );
};

const DatesScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.last - 2;
  const to = T.didnt + 4;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <Head from={from + 2} to={T.costs} kicker="Last day to enter" big="Jan 1" bigSize={230} sub="5 PM Arizona time (MST)" subAt={T.jan1} top={215} />
      <Head from={T.costs} to={T.winners} kicker="It costs" big="$10" bigSize={250} sub="Win or lose" subAt={T.winLose} top={215} />
      <Head from={T.winners} to={to} kicker="Winners get" big="A set time" bigSize={170} sub="to book, from Jan 5" subAt={T.jan5} top={215} />
      <Timeline y={700} />
      <div style={{ position: "absolute", left: 70, width: 940, top: 1196, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 26, color: C.muted }}>
        {f >= T.costs ? "Not refunded · " : ""}Recreation.gov · Source: Grand Canyon National Park
      </div>
    </AbsoluteFill>
  );
};

// ---------- head fake: didn't win? it's not over ----------
const LostScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.didnt - 2;
  const to = T.everyone + 4;
  if (f < from || f >= to) return null;
  const back = interpolate(f, [T.over, T.over + 6], [0, 1], clamp);
  const z = 1.04 + 0.04 * back;
  return (
    <AbsoluteFill style={{ ...UP, opacity: fade(f, from, to, 6), alignItems: "center" }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(PHOTO)} style={{ position: "absolute", left: PX, top: 0, width: PW, height: PH, filter: `grayscale(${(1 - back).toFixed(2)}) brightness(${(0.42 + 0.62 * back).toFixed(2)}) saturate(${(1 + 0.08 * back).toFixed(2)})`, transform: `scale(${z.toFixed(4)})`, transformOrigin: "46% 52%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(20,8,26,0.5) 0%, rgba(20,8,26,0.1) 30%, rgba(20,8,26,0) 45%, rgba(42,22,51,0.15) 62%, ${C.plum} 92%)` }} />
      {f < T.over ? (
        <div style={{ position: "absolute", top: 330, width: 1080, opacity: interpolate(f, [T.over - 4, T.over], [1, 0], clamp) }}>
          <Slam delay={T.didnt} style={{ fontSize: 200, lineHeight: 0.95, color: C.cream, textShadow: SH }}>Didn&rsquo;t win?</Slam>
        </div>
      ) : (
        <div style={{ position: "absolute", top: 300, width: 1080 }}>
          <Slam delay={T.over} from={2.0} style={{ fontSize: 150, lineHeight: 0.95, color: C.gold, textShadow: SH }}>It&rsquo;s not over</Slam>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- payoff: everyone who entered can book what's left, from Jan 20 ----------
const PayoffScene: React.FC = () => {
  const f = useCurrentFrame();
  const from = T.everyone - 2;
  const to = T.end + 6;
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ opacity: fade(f, from, to, 8) }}>
      <Head from={from + 2} to={to} kicker="Everyone who entered" big="Jan 20" bigSize={230} sub="can book what's left" subAt={T.left - 4} top={215} />
      <Timeline y={700} />
      <div style={{ position: "absolute", left: 90, width: 900, top: 1060, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 28, lineHeight: 1.35, color: C.cream, opacity: interpolate(f, [from + 10, from + 18], [0, 1], clamp) }}>
        Heads up: after flash flooding, some trails and campgrounds are closed, including Bright Angel and Cottonwood campgrounds. Check with the park before you go.
      </div>
    </AbsoluteFill>
  );
};

export const GrandCanyonLotteryStory: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.plum }}>
    <Backdrop />
    <Hook />
    <HookText />
    <OpensScene />
    <WinnersScene />
    <AskScene />
    <DatesScene />
    <LostScene />
    <PayoffScene />
    <EndCard from={T.end} line1="Get the lottery" line2="reminder free" agencies="the National Park Service or Recreation.gov" />
    <Captions words={GC_WORDS} hideFrom={T.end} y={1300} />
    <CreditLine from={0} to={T.permit + 8} />
    <CreditLine from={T.didnt} to={T.everyone + 2} />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
