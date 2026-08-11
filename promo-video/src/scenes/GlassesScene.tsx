/**
 * 1 · The hook — the site's hero interaction, as the opening shot.
 *
 * Five and a bit seconds, four beats. The whole argument of the practice is in
 * the first two: the world is out of focus, and then it is not.
 *
 *   0:00.0  a wall of optotype letters fades up, blurred. nothing is readable.
 *   0:00.6  the frame draws itself on at the left and starts to travel; letters
 *           come into focus inside the lenses and go soft again behind them
 *   0:02.3  "Rozostřeno?" lands over the top of the field
 *   0:03.5  the glasses settle on centre and "Zaostříme." arrives in brand green
 *
 * The sweep is one continuous path with no easing seams, because the point being
 * made is that the correction is *continuous* — a frame that snapped between
 * two rest positions would read as two states, not as a lens.
 *
 * The letters are dimmed under the type from 0:02.1 so the headline has a ground
 * to sit on. That is a mask, not a colour change on the field: the field keeps
 * its own contrast, which is what the scene is about.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, EASE_OUT, FONT } from "../theme";
import { Glasses, GLASSES_VB } from "../components/Glasses";
import { WordReveal } from "../components/Type";

export const GLASSES_SCENE = 156;

export const GlassesScene: React.FC = () => {
  const f = useCurrentFrame();

  // The field fades up first. It never fully leaves.
  const field = interpolate(f, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // The frame draws itself on.
  const reveal = interpolate(f, [16, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...EASE_OUT),
  });

  /**
   * The sweep. One path, three control points, no stops: in from the left and
   * low, across and up through the middle, then settling just right of centre.
   * Values are viewBox units of `Glasses` (1700 x 1000).
   */
  const sx = interpolate(f, [16, 78, 118], [-620, 250, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 0.9, 0.26, 1),
  });
  const sy = interpolate(f, [16, 78, 118], [250, -70, 86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 0.9, 0.26, 1),
  });

  // A slow push in, so the shot is never completely still.
  const scale = interpolate(f, [0, GLASSES_SCENE], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // The scrim the headline sits on.
  const scrim = interpolate(f, [58, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...EASE_OUT),
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            aspectRatio: `${GLASSES_VB.w} / ${GLASSES_VB.h}`,
            fontFamily: FONT,
          }}
        >
          <Glasses x={sx} y={sy} reveal={reveal} fieldOpacity={field} />
        </div>
      </AbsoluteFill>

      {/* the ground the type sits on. a wash, so the field keeps its contrast */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(247,250,244,.94) 0%, rgba(247,250,244,.6) 15%, rgba(247,250,244,0) 34%)",
          opacity: scrim,
        }}
      />

      <AbsoluteFill
        style={{
          padding: "104px 128px",
          alignItems: "flex-start",
          justifyContent: "flex-start",
        }}
      >
        <WordReveal text="Rozostřeno?" start={64} size={150} />
        <div style={{ height: 6 }} />
        <WordReveal text="Zaostříme." start={100} size={150} accent />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
