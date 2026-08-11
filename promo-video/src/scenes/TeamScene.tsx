/**
 * 5 · Tým - three people, named.
 *
 * The monogram discs are the site's placeholder and they are the weakest thing
 * in both the page and this video. Three real headshots would do more for
 * booking than anything else here, and when they exist they drop straight into
 * this scene in place of the initials.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, SH } from "../theme";
import { Background } from "../components/Background";
import { Kicker, WordReveal } from "../components/Type";

export const TEAM_SCENE = 132;

const TEAM = [
  { i: "DP", n: "MUDr. Drahoslava Petříková", r: "Oční lékařka · vedoucí ordinace" },
  { i: "SA", n: "MUDr. Samer Al Marei", r: "Oftalmolog" },
  { i: "HV", n: "Hana Vorlová", r: "Zdravotní sestra" },
];

export const TeamScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background />
      <AbsoluteFill style={{ padding: "0 128px", justifyContent: "center" }}>
        <Kicker start={4}>Kdo se o vás postará</Kicker>
        <div style={{ height: 24 }} />
        <WordReveal text="Kdo vás vyšetří" start={10} size={96} weight={600} tracking="-0.034em" />
        <div style={{ height: 56 }} />

        <div
          style={{
            background: C.card, border: `1px solid ${C.hair}`, borderRadius: 34,
            boxShadow: SH.s1, padding: "20px 48px", maxWidth: 1300,
          }}
        >
          {TEAM.map((m, i) => {
            const p = interpolate(f, [30 + i * 14, 30 + i * 14 + 26], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            return (
              <div
                key={m.i}
                style={{
                  display: "flex", alignItems: "center", gap: 34,
                  padding: "34px 0",
                  borderTop: i === 0 ? "none" : `1px solid ${C.hair}`,
                  opacity: p, transform: `translateX(${(1 - p) * 26}px)`,
                }}
              >
                <div
                  style={{
                    width: 96, height: 96, borderRadius: "50%", flex: "0 0 auto",
                    background: C.b600, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 32, fontWeight: 600, letterSpacing: "-0.01em",
                  }}
                >
                  {m.i}
                </div>
                <div>
                  <div style={{ fontSize: 42, fontWeight: 600, letterSpacing: "-0.024em", color: C.fg }}>
                    {m.n}
                  </div>
                  <div style={{ fontSize: 25, color: C.b700, fontWeight: 500, marginTop: 6 }}>{m.r}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
