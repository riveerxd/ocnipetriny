/**
 * The site's ground: flat warm paper plus the slow ambient blobs. Drift is
 * driven by the frame number so the background is never static behind a held
 * scene, and never fast enough to compete with the foreground.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";

export const Background: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const f = useCurrentFrame();
  const blob = (i: number, w: number, top: number, left: number, o: number) => {
    const p = (f / 30) * 0.06 + i * 2.1;
    return {
      position: "absolute" as const,
      width: w,
      height: w,
      top: `${top}%`,
      left: `${left}%`,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${C.b300}, transparent 70%)`,
      filter: "blur(150px)",
      opacity: o * opacity,
      transform: `translate(${Math.sin(p) * 90}px, ${Math.cos(p * 0.8) * 70}px) scale(${1 + Math.sin(p * 0.6) * 0.1})`,
    };
  };
  return (
    <div style={{ position: "absolute", inset: 0, background: C.bg, overflow: "hidden" }}>
      <div style={blob(0, 1000, -18, -10, 0.55)} />
      <div style={blob(1, 760, 22, 72, 0.38)} />
      <div style={blob(2, 1040, 58, -14, 0.3)} />
    </div>
  );
};
