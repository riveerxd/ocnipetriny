/**
 * The logo lockup, as SVG. The site uses a PNG at 40 px; this is the same mark
 * vectorised, which is also what should replace the raster on the site.
 */
import React from "react";
import { C, FONT } from "../theme";

export const BrandGlyph: React.FC<{ size?: number; color?: string; draw?: number }> = ({
  size = 96,
  color = C.b500,
  draw = 1,
}) => {
  const dash = 60;
  return (
    <svg width={size} height={(size * 25) / 36} viewBox="0 0 38 26" fill="none">
      <path
        d="M1.6 13S8.4 2.2 19 2.2c7.2 0 12.6 5 15.4 8.6"
        stroke={color} strokeWidth={2.8} strokeLinecap="round"
        strokeDasharray={dash} strokeDashoffset={dash * (1 - draw)}
      />
      <path
        d="M36.4 13S29.6 23.8 19 23.8c-7.2 0-12.6-5-15.4-8.6"
        stroke={color} strokeWidth={2.8} strokeLinecap="round"
        strokeDasharray={dash} strokeDashoffset={dash * (1 - draw)}
      />
      <circle
        cx="19" cy="13" r="5.8" fill={color}
        opacity={Math.max(0, (draw - 0.6) / 0.4)}
      />
    </svg>
  );
};

export const Lockup: React.FC<{ size?: number; draw?: number }> = ({ size = 96, draw = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.19 }}>
    <BrandGlyph size={size} draw={draw} />
    <div style={{ fontFamily: FONT, lineHeight: 1.02, textTransform: "uppercase" }}>
      <div style={{ fontWeight: 700, fontSize: size * 0.47, letterSpacing: "-0.01em", color: C.fg }}>
        Oční
      </div>
      <div style={{ fontWeight: 500, fontSize: size * 0.41, letterSpacing: "-0.01em", color: C.b600, marginTop: -size * 0.05 }}>
        Petřiny
      </div>
    </div>
  </div>
);
