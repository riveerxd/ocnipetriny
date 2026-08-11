/**
 * The Oční Petřiny palette, lifted verbatim from the site's design system.
 *
 * Source of truth: `app/assets/css/tailwind.css` (`:root`). Nothing here is
 * invented — if a value drifts from that file the video stops agreeing with the
 * site, which is the one thing this project must not do.
 *
 * The rule the stylesheet states out loud and this video keeps: **#60AA06 is a
 * graphic colour and never carries text** (it measures 2.90:1 on white).
 * Anything with type on it uses `b700` or darker.
 */
export const C = {
  b50: "#F4F9EA",
  b100: "#E8F4D4",
  b200: "#D0E8A8",
  b300: "#AED968",
  b400: "#86C42B",
  b500: "#60AA06", // the logo green. graphic only.
  b600: "#4E8D05",
  b700: "#3B6A04", // 6.45:1 on white — the text/fill token
  b800: "#2C4F06",
  b900: "#1E3506",

  bg: "#F7FAF4",
  card: "#FFFFFF",
  fg: "#101510",
  fg2: "#3D453B",
  muted: "#6B7368",
  hair: "#E4EADD",
  hair2: "#D2DCC6",
  warn: "#8A5A12",
} as const;

/** The one gradient in the design system: the hero accent word. */
export const ACCENT_GRADIENT = `linear-gradient(96deg, ${C.b600} 6%, ${C.b400} 74%)`;

/** Neutral, directional shadows. No coloured glows anywhere, same as the site. */
export const SH = {
  s1: "0 1px 2px rgba(16,21,16,.04), 0 2px 6px -1px rgba(16,21,16,.05)",
  s2: "0 2px 4px rgba(16,21,16,.04), 0 8px 20px -6px rgba(16,21,16,.08)",
  s3: "0 4px 8px rgba(16,21,16,.04), 0 20px 40px -12px rgba(16,21,16,.11)",
  s4: "0 8px 16px rgba(16,21,16,.05), 0 32px 64px -20px rgba(16,21,16,.14)",
} as const;

export const FONT = '"Lexend Variable", Lexend, ui-sans-serif, system-ui, sans-serif';

/** Critically damped, the same curve the site uses for every reveal. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** Spring presets matching the site's (bounce, response) pairs. */
export const SPRING = {
  /** damping 1.0 — the default everywhere the user did not throw something */
  calm: { damping: 200, mass: 1, stiffness: 100 },
  /** a little overshoot, for things that arrive with momentum */
  lively: { damping: 14, mass: 0.9, stiffness: 110 },
} as const;

/** The practice's real details. Single source for every scene. */
export const CLINIC = {
  name: "Oční Petřiny",
  phone: "+420 734 554 553",
  phoneShort: "734 554 553",
  email: "sestra@ocnipetriny.cz",
  street: "Stamicova 21",
  city: "162 00 Praha 6",
  site: "ocnipetriny.cz",
  ico: "17558379",
} as const;
