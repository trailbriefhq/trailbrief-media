import { AbsoluteFill } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Topo, Vignette } from "./brand";

// Carousel slide template (added Nov 28, 2026). One still per slide, 1080x1350 (4:5).
// Render each slide: npx remotion still CarouselSlide out/<n>.png --props='{"deck":{...},"index":0}'
// Code-made graphics only: no photos of people, no AI imagery, no voice, so no AI label.

export type Slide =
  | { kind: "cover"; kicker: string; title: string; sub?: string }
  | { kind: "step"; kicker?: string; title: string; body?: string; items?: string[] }
  | { kind: "end"; line: string; disclaimer: string }
  // Added Dec 2, 2026 (Ten Essentials checklist): two numbered entries per slide.
  | { kind: "pair"; kicker?: string; entries: { n: string; name: string; detail: string }[] };

export type Deck = { slides: Slide[] };
export type CarouselProps = { deck: Deck; index: number };

export const CAROUSEL_W = 1080;
export const CAROUSEL_H = 1350;

// Safe zone: keep text inside x 90-990, y 130-1220 (Instagram's grid crops the edges).
const PAD_X = 90;

export const defaultDeck: Deck = {
  slides: [
    { kind: "cover", kicker: "SAMPLE", title: "Carousel template", sub: "Swipe" },
    { kind: "step", kicker: "1 of 1", title: "One idea per slide", items: ["Short lines", "Big type"] },
    { kind: "end", line: "trailbrief.app", disclaimer: "Independent planning service. You apply yourself. Not affiliated with any agency named." },
  ],
};

export const CarouselSlide: React.FC<CarouselProps> = ({ deck, index }) => {
  const slide = deck.slides[index];
  const total = deck.slides.length;
  if (!slide) return null;

  return (
    <AbsoluteFill style={{ background: C.plum, fontFamily: BODY, color: C.cream }}>
      <Topo opacity={0.5} />
      <AbsoluteFill style={{ padding: `130px ${PAD_X}px 130px`, justifyContent: "center" }}>
        {slide.kind === "cover" && (
          <>
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: C.gold }}>
              {slide.kicker}
            </div>
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 150, lineHeight: 0.95, marginTop: 28, textTransform: "uppercase" }}>
              {slide.title}
            </div>
            {slide.sub && (
              <div style={{ fontSize: 44, marginTop: 40, color: C.muted, fontWeight: 500 }}>{slide.sub} →</div>
            )}
          </>
        )}
        {slide.kind === "step" && (
          <>
            {slide.kicker && (
              <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 40, letterSpacing: 5, color: C.gold }}>
                {slide.kicker}
              </div>
            )}
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 108, lineHeight: 1, marginTop: 20, textTransform: "uppercase" }}>
              {slide.title}
            </div>
            {slide.body && <div style={{ fontSize: 46, lineHeight: 1.3, marginTop: 36, color: C.sun, fontWeight: 500 }}>{slide.body}</div>}
            {slide.items && (
              <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 18 }}>
                {slide.items.map((t) => (
                  <div key={t} style={{ fontSize: 44, lineHeight: 1.25, fontWeight: 500 }}>
                    <span style={{ color: C.gold, marginRight: 18 }}>•</span>
                    {t}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        {slide.kind === "pair" && (
          <>
            {slide.kicker && (
              <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 40, letterSpacing: 5, color: C.gold }}>
                {slide.kicker}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 70, marginTop: 50 }}>
              {slide.entries.map((e) => (
                <div key={e.n} style={{ display: "flex", gap: 34, alignItems: "flex-start" }}>
                  <div
                    style={{
                      fontFamily: COND,
                      fontWeight: 700,
                      fontSize: 130,
                      lineHeight: 0.85,
                      color: C.gold,
                      minWidth: 120,
                      textAlign: "right",
                    }}
                  >
                    {e.n}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 84, lineHeight: 0.98, textTransform: "uppercase" }}>
                      {e.name}
                    </div>
                    <div style={{ fontSize: 40, lineHeight: 1.3, marginTop: 18, fontWeight: 500, color: C.sun }}>{e.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {slide.kind === "end" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <LogoMark size={260} />
            <div
              style={{
                marginTop: 44,
                padding: "16px 44px",
                borderRadius: 999,
                background: C.gold,
                color: C.plum,
                fontFamily: COND,
                fontWeight: 700,
                fontSize: 64,
              }}
            >
              {slide.line}
            </div>
            <div style={{ marginTop: 40, fontSize: 28, lineHeight: 1.35, color: C.muted, maxWidth: 760 }}>
              {slide.disclaimer}
            </div>
          </div>
        )}
      </AbsoluteFill>
      {slide.kind !== "end" && (
        <div style={{ position: "absolute", bottom: 70, right: PAD_X, fontSize: 28, color: C.muted, fontWeight: 500 }}>
          {index + 1} / {total}
        </div>
      )}
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
