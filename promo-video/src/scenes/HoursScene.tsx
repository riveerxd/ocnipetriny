/**
 * 3 · Ordinační hodiny - the single most-wanted fact on the site.
 *
 * The rows assemble top to bottom, then today's row lights. On the site the
 * highlight is computed in Europe/Prague at runtime; in a rendered video there
 * is no runtime, so Tuesday is chosen and the frame is honest about being a
 * still of a Tuesday rather than pretending to be live.
 *
 * Times are the real schedule from `app/utils/hours.ts`. The en dash in a range
 * is correct Czech typography and stays.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, SH } from "../theme";
import { Background } from "../components/Background";
import { Kicker, WordReveal } from "../components/Type";

export const HOURS_SCENE = 162;

const ROWS: [string, string[]][] = [
  ["Pondělí", ["8:00 – 11:30", "12:30 – 17:00"]],
  ["Úterý", ["8:00 – 11:30", "12:30 – 16:00"]],
  ["Středa", ["8:00 – 11:30", "12:30 – 14:00"]],
  ["Čtvrtek", ["8:00 – 11:30", "12:30 – 14:00"]],
  ["Pátek", ["8:00 – 12:00"]],
  ["Sobota a neděle", []],
];
const TODAY = 1;

export const HoursScene: React.FC = () => {
  const f = useCurrentFrame();
  const lit = interpolate(f, [96, 118], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background />
      <AbsoluteFill style={{ padding: "0 128px", justifyContent: "center" }}>
        <Kicker start={4}>Kdy přijít</Kicker>
        <div style={{ height: 24 }} />
        <WordReveal text="Ordinační hodiny" start={12} size={96} weight={600} tracking="-0.034em" />
        <div style={{ height: 56 }} />

        <div
          style={{
            background: C.card, border: `1px solid ${C.hair}`, borderRadius: 34,
            boxShadow: SH.s1, padding: "18px 46px", maxWidth: 1180,
          }}
        >
          {ROWS.map(([day, slots], i) => {
            const p = interpolate(f, [34 + i * 9, 34 + i * 9 + 22], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            const on = i === TODAY ? lit : 0;
            return (
              <div
                key={day}
                style={{
                  display: "flex", alignItems: "baseline", gap: 40,
                  padding: "26px 22px",
                  borderTop: i === 0 ? "none" : `1px solid ${C.hair}`,
                  opacity: p,
                  background: on ? C.b50 : "transparent",
                  borderRadius: 14,
                  boxShadow: on ? `inset 5px 0 0 ${C.b500}` : "none",
                }}
              >
                <div
                  style={{
                    width: 400, fontSize: 34,
                    fontWeight: on > 0.5 ? 500 : 400,
                    color: on > 0.5 ? C.b800 : C.fg2,
                  }}
                >
                  {day}
                </div>
                <div style={{ display: "flex", gap: 34 }}>
                  {slots.length === 0 ? (
                    <span style={{ fontSize: 34, color: C.muted }}>Zavřeno</span>
                  ) : (
                    slots.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: 34, fontVariantNumeric: "tabular-nums",
                          letterSpacing: "-0.01em",
                          color: on > 0.5 ? C.b800 : C.fg,
                          fontWeight: on > 0.5 ? 500 : 400,
                        }}
                      >
                        {s}
                      </span>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 34, fontSize: 27, color: C.muted, fontWeight: 300,
            opacity: interpolate(f, [120, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Objednáváme na konkrétní čas, takže se v čekárně netvoří fronta.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
