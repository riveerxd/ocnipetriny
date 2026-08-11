/** @type {import('tailwindcss').Config} */
export default {
  // Nuxt 4 keeps components/layouts/pages under app/ — the old top-level
  // globs matched nothing.
  content: [
    './app/**/*.{js,ts,vue}',
    './nuxt.config.ts',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // #60AA06 is the logo green. Measured 2.90:1 on white, so it is a
        // GRAPHIC colour only — it must never carry text. brand-700 is the
        // text / fill-with-white-text token (6.45:1 on white).
        brand: {
          50: '#F4F9EA', 100: '#E8F4D4', 200: '#D0E8A8', 300: '#AED968',
          400: '#86C42B', 500: '#60AA06', 600: '#4E8D05', 700: '#3B6A04',
          800: '#2C4F06', 900: '#1E3506',
        },
        paper: '#F7FAF4',
        ink: { DEFAULT: '#101510', 2: '#3D453B', 3: '#6B7368' },
        hair: { DEFAULT: '#E4EADD', strong: '#D2DCC6' },
        warn: { DEFAULT: '#8A5A12', bg: '#FBF5E9' },
      },
      borderRadius: { lg: '1.5rem', xl: '2rem' },
      transitionTimingFunction: {
        // critically damped ≈ damping 1.0
        cd: 'cubic-bezier(.22,1,.36,1)',
        'cd-in': 'cubic-bezier(.64,0,.78,0)',
      },
    },
  },
  plugins: [],
}
