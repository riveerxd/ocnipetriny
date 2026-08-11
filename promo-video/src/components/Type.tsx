/**
 * Type primitives. All three take the site's own scale and tracking, because a
 * promo whose headline is set differently from the page it advertises reads as
 * someone else's video.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ACCENT_GRADIENT, C, EASE_OUT, FONT } from "../theme";

/** Reveals words one at a time, each springing up from below a clipped line. */
export const WordReveal: React.FC<{
  text: string;
  start: number;
  size: number;
  weight?: number;
  color?: string;
  accent?: boolean;
  stagger?: number;
  tracking?: string;
}> = ({ text, start, size, weight = 700, color = C.fg, accent = false, stagger = 5, tracking = "-0.042em" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: `0 ${size * 0.26}px` }}>
      {text.split(" ").map((word, i) => {
        const p = interpolate(f, [start + i * stagger, start + i * stagger + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(...EASE_OUT),
        });
        return (
          <span key={i} style={{ display: "block", overflow: "hidden", paddingBottom: size * 0.06 }}>
            <span
              style={{
                display: "block",
                fontFamily: FONT,
                fontSize: size,
                fontWeight: weight,
                letterSpacing: tracking,
                lineHeight: 1,
                transform: `translateY(${(1 - p) * size * 1.05}px)`,
                ...(accent
                  ? { background: ACCENT_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
                  : { color }),
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const Lead: React.FC<{
  children: React.ReactNode;
  start: number;
  size?: number;
  width?: number;
  color?: string;
}> = ({ children, start, size = 34, width = 900, color = C.muted }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...EASE_OUT),
  });
  return (
    <div
      style={{
        fontFamily: FONT, fontSize: size, fontWeight: 300, lineHeight: 1.55,
        color, maxWidth: width, opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** The small caption that labels a scene. Sentence case, never a pill. */
export const Kicker: React.FC<{ children: React.ReactNode; start: number }> = ({ children, start }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 18], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(...EASE_OUT),
  });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: p }}>
      <div style={{ width: 44 * p, height: 2, background: C.b500 }} />
      <span style={{ fontFamily: FONT, fontSize: 22, fontWeight: 500, color: C.b700, letterSpacing: "0.02em" }}>
        {children}
      </span>
    </div>
  );
};
