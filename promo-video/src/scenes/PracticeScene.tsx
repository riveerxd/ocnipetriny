/**
 * 2 · The practice - who and where, in four and a bit seconds.
 *
 * The three facts a patient actually arrives with, in the order they ask them:
 * what is this place, where is it, what is the number. This is the site's facts
 * strip, which exists because the old site answered none of the three above the
 * footer.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, CLINIC, FONT, SH } from "../theme";
import { Background } from "../components/Background";
import { Kicker, Lead, WordReveal } from "../components/Type";
import { Lockup } from "../components/BrandMark";

export const PRACTICE_SCENE = 132;

const FACTS = [
  { k: "Adresa", v: CLINIC.street, s: CLINIC.city },
  { k: "Objednání", v: CLINIC.phoneShort, s: "+420" },
  { k: "Doprava", v: "Metro A", s: "stanice Petřiny" },
];

export const PracticeScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background />
      <AbsoluteFill style={{ padding: "120px 128px", justifyContent: "center" }}>
        <div style={{ opacity: interpolate(f, [0, 18], [0, 1], { extrapolateRight: "clamp" }) }}>
          <Lockup size={92} />
        </div>
        <div style={{ height: 52 }} />
        <Kicker start={14}>Oční ordinace v Praze 6</Kicker>
        <div style={{ height: 26 }} />
        <WordReveal text="Malá ordinace," start={22} size={92} tracking="-0.034em" weight={600} />
        <WordReveal text="velká pozornost" start={32} size={92} tracking="-0.034em" weight={600} accent />
        <div style={{ height: 34 }} />
        <Lead start={46} size={33} width={1020}>
          Vyšetří vás pokaždé stejný lékař, který zná vaši anamnézu i historii
          vašich kontrol.
        </Lead>

        <div style={{ height: 62 }} />
        <div style={{ display: "flex", gap: 20 }}>
          {FACTS.map((x, i) => {
            const p = interpolate(f, [58 + i * 8, 58 + i * 8 + 24], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            });
            return (
              <div
                key={x.k}
                style={{
                  background: C.card, border: `1px solid ${C.hair}`, borderRadius: 26,
                  boxShadow: SH.s1, padding: "26px 34px", minWidth: 300,
                  opacity: p, transform: `translateY(${(1 - p) * 26}px)`,
                }}
              >
                <div style={{ fontSize: 19, color: C.muted, fontWeight: 400 }}>{x.k}</div>
                <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.022em", marginTop: 4, color: C.fg }}>
                  {x.v}
                </div>
                <div style={{ fontSize: 20, color: C.muted, fontWeight: 300, marginTop: 2 }}>{x.s}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
