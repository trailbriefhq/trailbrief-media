import { AbsoluteFill, Img, staticFile } from "remotion";
import { BODY, C, COND, Grain, LogoMark, Topo, Vignette } from "./brand";

// Carousel slide template (added Nov 28, 2026). One still per slide, 1080x1350 (4:5).
// Render each slide: npx remotion still CarouselSlide out/<n>.png --props='{"deck":{...},"index":0}'
// Code-made graphics, plus real photos on "photo" slides (added Dec 2, 2026): public domain or CC0 only,
// credit on the slide, no recognizable faces, no AI imagery, no voice, so no AI label.
// Photos live in public/carousel/<file> (copied from trailbrief-media/library/photos/ before rendering).

export type Slide =
  | { kind: "cover"; kicker: string; title: string; sub?: string; bg?: string; bgCredit?: string; bgFocus?: string }
  | { kind: "step"; kicker?: string; title: string; body?: string; items?: string[] }
  | { kind: "end"; line: string; disclaimer: string }
  // Added Dec 2, 2026 (Ten Essentials checklist): two numbered entries per slide.
  | { kind: "pair"; kicker?: string; entries: { n: string; name: string; detail: string }[] }
  // Added Dec 2, 2026 (Seven Summits ranked): full-bleed real photo with text on a dark fade.
  | {
      kind: "photo";
      photo: string; // file in public/carousel/
      focus?: string; // CSS object-position, default "center"
      fit?: "full" | "top"; // "top" (added Dec 2): wide photo shown whole across the top 760 px, text below. Default "full" (full-bleed)
      credit: string; // shown small, bottom-left
      rank?: string; // big number, e.g. "1"
      tag?: string; // gold label next to the rank, e.g. "EASIEST · OUR TAKE"
      name: string;
      meta?: string; // e.g. "Australia"
      stat?: string; // e.g. "2,228 m"
      statNote?: string; // source of the stat, e.g. "NSW National Parks"
      detail?: string;
    };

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

const PhotoTop: React.FC<{ file: string; focus?: string }> = ({ file, focus }) => (
  <AbsoluteFill>
    <Img
      src={staticFile(`carousel/${file}`)}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 760, objectFit: "cover", objectPosition: focus ?? "center" }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(42,22,51,0.25) 0px, rgba(42,22,51,0) 160px, rgba(42,22,51,0) 560px, rgba(42,22,51,1) 760px, rgba(42,22,51,1) 100%)",
      }}
    />
  </AbsoluteFill>
);

const PhotoBg: React.FC<{ file: string; focus?: string; strength?: number }> = ({ file, focus, strength = 1 }) => (
  <AbsoluteFill>
    <Img
      src={staticFile(`carousel/${file}`)}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus ?? "center" }}
    />
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, rgba(42,22,51,${0.35 * strength}) 0%, rgba(42,22,51,0) 22%, rgba(42,22,51,0) 38%, rgba(42,22,51,${0.82 * strength}) 64%, rgba(42,22,51,${0.97 * strength}) 100%)`,
      }}
    />
  </AbsoluteFill>
);

const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      left: PAD_X,
      bottom: 70,
      maxWidth: 700,
      fontSize: 22,
      lineHeight: 1.3,
      color: C.muted,
      fontWeight: 500,
      opacity: 0.9,
    }}
  >
    {text}
  </div>
);

export const CarouselSlide: React.FC<CarouselProps> = ({ deck, index }) => {
  const slide = deck.slides[index];
  const total = deck.slides.length;
  if (!slide) return null;

  return (
    <AbsoluteFill style={{ background: C.plum, fontFamily: BODY, color: C.cream }}>
      {slide.kind === "photo" ? (
        slide.fit === "top" ? (
          <PhotoTop file={slide.photo} focus={slide.focus} />
        ) : (
          <PhotoBg file={slide.photo} focus={slide.focus} />
        )
      ) : slide.kind === "cover" && slide.bg ? (
        <PhotoBg file={slide.bg} focus={slide.bgFocus} strength={1.1} />
      ) : (
        <Topo opacity={0.5} />
      )}
      <AbsoluteFill
        style={{
          padding: `130px ${PAD_X}px ${slide.kind === "photo" ? 150 : 130}px`,
          justifyContent: slide.kind === "photo" || (slide.kind === "cover" && slide.bg) ? "flex-end" : "center",
        }}
      >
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
        {slide.kind === "photo" && (
          <>
            {(slide.rank || slide.tag) && (
              <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
                {slide.rank && (
                  <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 150, lineHeight: 0.8, color: C.gold }}>
                    #{slide.rank}
                  </div>
                )}
                {slide.tag && (
                  <div
                    style={{
                      fontFamily: COND,
                      fontWeight: 700,
                      fontSize: 34,
                      letterSpacing: 4,
                      color: C.plum,
                      background: C.gold,
                      padding: "6px 16px",
                      borderRadius: 8,
                      marginBottom: 6,
                    }}
                  >
                    {slide.tag}
                  </div>
                )}
              </div>
            )}
            <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 112, lineHeight: 0.95, marginTop: 22, textTransform: "uppercase" }}>
              {slide.name}
            </div>
            {slide.meta && <div style={{ fontSize: 38, marginTop: 14, color: C.muted, fontWeight: 500 }}>{slide.meta}</div>}
            {slide.stat && (
              <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 22, flexWrap: "wrap" }}>
                <div style={{ fontFamily: COND, fontWeight: 700, fontSize: 84, lineHeight: 1, color: C.gold }}>{slide.stat}</div>
                {slide.statNote && <div style={{ fontSize: 28, color: C.muted, fontWeight: 500 }}>{slide.statNote}</div>}
              </div>
            )}
            {slide.detail && (
              <div style={{ fontSize: 36, lineHeight: 1.3, marginTop: 22, color: C.sun, fontWeight: 500 }}>{slide.detail}</div>
            )}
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
      {slide.kind === "photo" && <Credit text={slide.credit} />}
      {slide.kind === "cover" && slide.bgCredit && <Credit text={slide.bgCredit} />}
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
