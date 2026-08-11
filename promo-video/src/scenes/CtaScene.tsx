/**
 * 6 · The close - the lockup and one real action.
 *
 * The glasses come back, out of focus and then sharp behind the lockup, so the
 * video ends on the same idea it opened with. One phone number, one address, one
 * domain: a promo that lists four ways to get in touch gets none of them used.
 *
 * "Přijímáme nové pacienty" is the last line because it is the only thing on
 * the whole page that is time-sensitive, and it is the reason someone who has
 * watched this far would call today rather than bookmark it.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, CLINIC, FONT } from "../theme";
import { Glasses, GLASSES_VB } from "../components/Glasses";
import { Lockup } from "../components/BrandMark";
import { WordReveal } from "../components/Type";

export const CTA_SCENE = 186;

export const CtaScene: React.FC = () => {
  const f = useCurrentFrame();

  // the glasses drift back in, held behind the lockup and dimmed right down
  const drift = interpolate(f, [0, CTA_SCENE], [-140, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const field = interpolate(f, [0, 26], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lock = interpolate(f, [8, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const line = (start: number) =>
    interpolate(f, [start, start + 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

  // everything lifts a touch on the last beat, so the frame settles rather
  // than simply stopping
  const settle = interpolate(f, [140, CTA_SCENE], [0, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden", fontFamily: FONT }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          aspectRatio: `${GLASSES_VB.w} / ${GLASSES_VB.h}`,
          opacity: 0.85,
        }}
      >
        <Glasses x={drift} y={-30} reveal={1} scale={1.12} fieldOpacity={field} />
      </div>

      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 90% at 50% 52%, ${C.bg} 34%, rgba(247,250,244,.72) 70%, rgba(247,250,244,.3) 100%)`,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${settle}px)`,
        }}
      >
        <div style={{ opacity: lock, transform: `scale(${0.94 + lock * 0.06})` }}>
          <Lockup size={132} draw={lock} />
        </div>

        <div style={{ height: 46 }} />

        <div style={{ textAlign: "center" }}>
          <WordReveal text="Přijímáme nové pacienty" start={44} size={78} weight={600} tracking="-0.03em" />
        </div>

        <div style={{ height: 44 }} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 30,
            opacity: line(74),
            transform: `translateY(${(1 - line(74)) * 18}px)`,
          }}
        >
          <div
            style={{
              background: C.b600,
              color: "#fff",
              borderRadius: 99,
              padding: "26px 46px",
              fontSize: 42,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {CLINIC.phone}
          </div>
          <div style={{ fontSize: 34, color: C.fg2, fontWeight: 300 }}>
            {CLINIC.street}, {CLINIC.city}
          </div>
        </div>

        <div style={{ height: 52 }} />

        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: C.b700,
            opacity: line(100),
            transform: `translateY(${(1 - line(100)) * 14}px)`,
          }}
        >
          {CLINIC.site}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
