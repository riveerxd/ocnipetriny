# Oční Petřiny — promo video

Programmatic video, built with [Remotion](https://remotion.dev). Same pipeline as
the one in `Projects/monitoring app/promo-video`.

**Deliverables** (written to `../docs/video/`)

| File | What it is |
|---|---|
| `ocnipetriny-promo.mp4` | the cut. 1920×1080, 30 fps, **30.000 s**, H.264 + AAC |
| `ocnipetriny-glasses.mp4` | the opening shot alone, silent, 5.2 s — for the site hero and social |
| `ocnipetriny-promo-poster.png` | frame 140, for `poster=` and OG |

## Build

```bash
npm install
npm run dev        # remotion studio, scrub the timeline
npm run render     # render silent, synthesise the bed, mux -> promo.mp4
npm run render:hero
npm run still
npm run lint       # tsc
```

`npm run render` is `render:silent && audio`. The two halves are separate on
purpose: re-mixing the bed does not require re-rendering 900 frames.

## The cut

Six scenes, 12-frame fades. `TOTAL` is derived from the scene table in
`src/OcniPromo.tsx`, never typed twice.

```
1 Glasses   156f  0:00.0-0:05.2   the hero interaction: blurred, then not
2 Practice  132f  0:04.8-0:09.0   who and where
3 Hours     162f  0:08.6-0:13.8   the most-wanted fact on the site
4 Tech      192f  0:13.4-0:19.6   the four instruments
5 Team      132f  0:19.2-0:23.4   three people, named
6 CTA       186f  0:23.0-0:30.0   the lockup and one action
```

Fades, not slides: four of the five joins are the same subject seen later, and a
directional wipe would announce "new topic" where the video means "same place,
more of it".

## Design system

`src/theme.ts` is lifted verbatim from `app/assets/css/tailwind.css`. If a value
drifts, the video stops agreeing with the site. The rule the stylesheet states
and this project keeps: **`#60AA06` is a graphic colour and never carries text**
(2.90:1 on white); anything with type on it uses `b700` or darker.

## The glasses (`src/components/Glasses.tsx`)

The site's hero interaction, rebuilt at 1080p. Two things that will bite you:

- **`<clipPath>` may not contain a `<g>`.** Not a legal child in SVG 1.1;
  Chromium silently drops it, the clip region goes empty, and the entire sharp
  layer vanishes. Each rect carries its own `transform`.
- **`<use>` clones into a shadow tree** that outside CSS cannot target, so both
  copies would render identically. `fill` is inherited, so it is set on each
  layer's wrapping `<g>`.

The blur is tuned by ratio, not by eye: `stdDeviation / fontSize = 29/78 ≈ 0.37`,
matching the site's `4.5/12`. At 0.47 the glyphs mush into a wash and the
correction stops reading.

## Audio

`scripts/music.py` synthesises the bed from oscillators and noise — nothing
sampled, downloaded or adapted, so there is no licence to honour. Pad, soft
mallet on the chord tones, sub pedal, a little filtered air. No drums: this is a
clinic whose pitch is "calm and unhurried", and a beat argues with that.

Harmony is pinned to the cut — `SECTIONS` derives the scene boundaries the same
way the composition does, so the chord moves when the picture does.

`scripts/mix.mjs` measures with `ebur128` and applies a **static** gain to
−23 LUFS. Deliberately quiet: it is the only audio in the video and there is no
narration for it to sit under. A dynamic `loudnorm` would pump audibly against a
bed this sparse. The video stream is copied, never re-encoded.

**No narration.** That would need a TTS key this repo does not have. The video is
built to be understood with the sound off, which is how it will be watched.

## Known placeholders

The monogram discs in scene 5 are the same placeholder as the site. Three real
headshots would do more for booking than anything else here, and they drop
straight into `TeamScene` in place of the initials.
