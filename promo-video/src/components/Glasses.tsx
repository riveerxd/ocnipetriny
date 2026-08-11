/**
 * The site's hero interaction, rebuilt for 1080p.
 *
 * A wall of optotype letters is blurred everywhere and sharp only through the
 * lenses, and the sharp region rides with the frame. On the site the frame
 * follows the pointer; here it follows a choreographed path, which is the only
 * difference — the geometry, the blur radius and the clean lens plate are the
 * same values as `app/components/HeroSection.vue`.
 *
 * Two things that will bite anyone editing this:
 *  - <clipPath> may NOT contain a <g>. It is not a legal child in SVG 1.1 and
 *    Chromium silently drops it, which empties the clip region and makes the
 *    whole sharp layer vanish. Each rect carries its own transform instead.
 *  - <use> clones into a shadow tree that outside CSS cannot target, so both
 *    copies would render identically. fill is inherited, so it is set on the
 *    wrapping <g> of each layer.
 */
import React from "react";
import { C } from "../theme";

/** The letters. Real Snellen glyphs, no diacritics needed. */
const ALPHABET = "CDEFLNOPTZHV";

/**
 * A field big enough that the frame can travel anywhere in it and always have
 * something to bring into focus. Generated deterministically — a render must
 * produce the same frame every time, so no Math.random().
 */
const rows = 11;
const cols = 17;
const FIELD: string[] = Array.from({ length: rows }, (_, r) =>
  Array.from({ length: cols }, (_, c) => ALPHABET[(r * 7 + c * 5 + r * c) % ALPHABET.length]).join(" "),
);

const VB_W = 1700;
const VB_H = 1000;
const ROW_H = VB_H / (rows + 1);

/** Lens geometry, scaled up from the site's 240x200 viewBox by 7.08x. */
const LENS_W = 496;
const LENS_H = 382;
const LENS_R = 149;
const GAP = 57;
const CX = VB_W / 2;
const CY = VB_H / 2;
const LEFT_X = CX - GAP / 2 - LENS_W;
const RIGHT_X = CX + GAP / 2;
const LENS_Y = CY - LENS_H / 2;

export interface GlassesProps {
  /** Frame offset in viewBox units. */
  x: number;
  y: number;
  /** 0 = frame invisible, 1 = fully drawn. */
  reveal?: number;
  /** Scales the whole assembly about its centre. */
  scale?: number;
  /** Overall opacity of the letter field. */
  fieldOpacity?: number;
}

export const Glasses: React.FC<GlassesProps> = ({
  x,
  y,
  reveal = 1,
  scale = 1,
  fieldOpacity = 1,
}) => {
  const t = `translate(${x.toFixed(2)} ${y.toFixed(2)})`;
  const stroke = 22;
  // The frame draws itself on: one dash the length of the whole outline.
  const dash = 2 * (LENS_W + LENS_H);

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      style={{
        width: "100%",
        height: "100%",
        transform: `scale(${scale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <defs>
        <filter id="g-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="29" />
        </filter>

        {/* no <g> in here on purpose — see the note at the top of this file */}
        <clipPath id="g-lenses">
          <rect
            x={LEFT_X} y={LENS_Y} width={LENS_W} height={LENS_H} rx={LENS_R}
            transform={t}
          />
          <rect
            x={RIGHT_X} y={LENS_Y} width={LENS_W} height={LENS_H} rx={LENS_R}
            transform={t}
          />
        </clipPath>

        <g id="g-field">
          {FIELD.map((row, i) => (
            <text
              key={i}
              x={28}
              y={ROW_H * (i + 1)}
              textLength={VB_W - 56}
              lengthAdjust="spacing"
              style={{ fontSize: 78, fontWeight: 700, fontFamily: "inherit" }}
            >
              {row}
            </text>
          ))}
        </g>
      </defs>

      {/* the world, out of focus */}
      <g
        filter="url(#g-soft)"
        fill={C.b600}
        opacity={0.46 * fieldOpacity}
      >
        <use href="#g-field" />
      </g>

      {/* and sharp, but only through the lenses. the clean plate is what makes
          the correction read at all — without it the lens interior is the same
          washed ground as the blur */}
      <g clipPath="url(#g-lenses)" opacity={fieldOpacity}>
        <rect x={0} y={0} width={VB_W} height={VB_H} fill="#FCFEF8" />
        <g fill={C.b900}>
          <use href="#g-field" />
        </g>
      </g>

      {/* the frame */}
      <g
        transform={t}
        fill="none"
        stroke={C.b700}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset={dash * (1 - reveal)}
      >
        <rect x={LEFT_X} y={LENS_Y} width={LENS_W} height={LENS_H} rx={LENS_R} />
        <rect x={RIGHT_X} y={LENS_Y} width={LENS_W} height={LENS_H} rx={LENS_R} />
      </g>

      {/* bridge, temples and the inner bevel, faded in after the outline lands */}
      <g
        transform={t}
        fill="none"
        stroke={C.b700}
        strokeWidth={stroke}
        strokeLinecap="round"
        opacity={Math.max(0, (reveal - 0.55) / 0.45)}
      >
        <path d={`M${CX - GAP / 2 - 4} ${CY - 96} q ${GAP / 2 + 4} -46 ${GAP + 8} 0`} />
        <path d={`M${LEFT_X} ${CY - 76} L${LEFT_X - 118} ${CY - 132}`} />
        <path d={`M${RIGHT_X + LENS_W} ${CY - 76} L${RIGHT_X + LENS_W + 118} ${CY - 132}`} />
      </g>
      <g
        transform={t}
        fill="none"
        stroke={C.b400}
        strokeWidth={7}
        opacity={Math.max(0, (reveal - 0.7) / 0.3) * 0.7}
      >
        <rect
          x={LEFT_X + 36} y={LENS_Y + 32} width={LENS_W - 72} height={LENS_H - 64}
          rx={LENS_R - 30}
        />
        <rect
          x={RIGHT_X + 36} y={LENS_Y + 32} width={LENS_W - 72} height={LENS_H - 64}
          rx={LENS_R - 30}
        />
      </g>
    </svg>
  );
};

export const GLASSES_VB = { w: VB_W, h: VB_H } as const;
