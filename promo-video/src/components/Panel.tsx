/**
 * The site's one card primitive. Nothing inside a panel gets its own border,
 * background or shadow — that is the card-in-card tell the redesign removed.
 */
import React from "react";
import { C, SH } from "../theme";

export const Panel: React.FC<{
  children: React.ReactNode;
  pad?: number;
  ink?: boolean;
  style?: React.CSSProperties;
}> = ({ children, pad = 44, ink = false, style }) => (
  <div
    style={{
      background: ink ? C.b700 : C.card,
      border: `1px solid ${ink ? C.b700 : C.hair}`,
      borderRadius: 34,
      boxShadow: SH.s1,
      padding: pad,
      ...style,
    }}
  >
    {children}
  </div>
);
