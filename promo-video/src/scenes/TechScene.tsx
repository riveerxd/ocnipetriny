/**
 * 4 · Přístroje - the four instruments, as a track that slides past.
 *
 * This is the site's drag carousel, played back. On the page the momentum comes
 * from the finger; here it is one continuous slide with a slight settle at the
 * end, which is what the spring does when a flick runs out.
 *
 * Copy is the site's own, minus the marketing: what the instrument measures and
 * why a patient gets sent to it.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, SH } from "../theme";
import { Background } from "../components/Background";
import { Kicker, WordReveal } from "../components/Type";

export const TECH_SCENE = 192;

const TECH = [
  { label: "Refrakce", name: "Autokerato­refraktometr", text: "Zjistí krátkozrakost, dalekozrakost i astigmatismus a změří parametry rohovky." },
  { label: "Zorné pole", name: "Perimetr", text: "Mapuje funkci sítnice, zrakového nervu a zrakové dráhy až k centru vidění." },
  { label: "Zobrazení sítnice", name: "OCT", text: "Infračerveným světlem zobrazí tkáně v příčném průřezu. Pomáhá stanovit diagnózu." },
  { label: "Tloušťka rohovky", name: "Pachymetr", text: "Ultrazvukem měří rohovku. Klíčová pro vyhodnocení nitroočního tlaku u glaukomu." },
];

const CARD_W = 560;
const GAP = 28;

export const TechScene: React.FC = () => {
  const f = useCurrentFrame();
  // one slide, settling. the overshoot is small and only at the end, the way a
  // released flick behaves.
  const x = interpolate(f, [30, 150, 176], [40, -(CARD_W + GAP) * 1.62, -(CARD_W + GAP) * 1.5], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 0.86, 0.24, 1),
  });
  return (
    <AbsoluteFill style={{ fontFamily: FONT, overflow: "hidden" }}>
      <Background />
      <AbsoluteFill style={{ padding: "0 128px", justifyContent: "center" }}>
        <Kicker start={4}>Vybavení ordinace</Kicker>
        <div style={{ height: 24 }} />
        <WordReveal text="Čtyři přístroje" start={10} size={96} weight={600} tracking="-0.034em" />
        <WordReveal text="a k čemu jsou" start={20} size={96} weight={600} tracking="-0.034em" accent />
        <div style={{ height: 58 }} />

        <div style={{ display: "flex", gap: GAP, transform: `translateX(${x}px)` }}>
          {TECH.map((t, i) => {
            const p = interpolate(f, [26 + i * 10, 26 + i * 10 + 26], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            return (
              <div
                key={t.name}
                style={{
                  flex: `0 0 ${CARD_W}px`, width: CARD_W,
                  background: C.card, border: `1px solid ${C.hair}`, borderRadius: 34,
                  boxShadow: SH.s1, padding: 44,
                  opacity: p, transform: `translateY(${(1 - p) * 30}px)`,
                }}
              >
                <div style={{ fontSize: 21, color: C.b700, fontWeight: 500 }}>{t.label}</div>
                <div
                  style={{
                    fontSize: 44, fontWeight: 600, letterSpacing: "-0.024em",
                    color: C.fg, marginTop: 12, lineHeight: 1.1,
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: 26, color: C.muted, fontWeight: 300,
                    lineHeight: 1.6, marginTop: 18,
                  }}
                >
                  {t.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* the carousel's own progress rail, so the slide reads as a control */}
        <div style={{ marginTop: 46, width: 420, height: 3, background: C.hair2, borderRadius: 99, overflow: "hidden" }}>
          <div
            style={{
              width: "46%", height: "100%", background: C.b600, borderRadius: 99,
              transform: `translateX(${interpolate(f, [30, 160], [0, 118], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%)`,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
