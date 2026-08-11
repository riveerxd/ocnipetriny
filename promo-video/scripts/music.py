#!/usr/bin/env python3
"""
Synthesise the music bed.

    python3 scripts/music.py            # -> audio/build/music.wav

Every sample is generated here, from oscillators and noise, by arithmetic in
this file. Nothing is sampled, looped, downloaded or adapted from an existing
recording, so there is no licence to honour and no rights-holder to credit,
which is the whole reason for doing it this way rather than reaching for a
stock-music site.

It is a bed, not a track: a slow chord pad, a soft mallet figure on the chord
tones, a sub pedal and a little filtered air. There are no drums. This is a
promo for an eye clinic whose entire pitch is "calm, unhurried, the same doctor
every time" - a beat you could nod to would be arguing against the pictures.

## Harmony pinned to the cut

Section changes land on the scene boundaries in `src/OcniPromo.tsx`, so the
harmony moves when the picture does. The frame numbers below are derived the
same way the composition derives them (scene lengths minus the 12-frame
overlaps); if the cut changes, change SECTIONS and nothing else.

## Why there is a mallet at all

A pad and a sub pedal on their own put almost all of their energy below 250 Hz,
which is under what a laptop or phone speaker reproduces - on the devices this
will actually be watched on, that bed is a noise floor. The mallet is a soft
plucked voice on the chord tones in the octave above middle C, one note every
~0.9 s. It is what makes a bed read as music rather than as a drone. It is not a
melody and it is not on a beat you could tap: it walks the notes of the chord
that is already sounding.
"""

import math
import os
import wave

import numpy as np

SR = 48_000
FPS = 30
TOTAL_FRAMES = 900
DUR = TOTAL_FRAMES / FPS  # 30.000 s
N = int(SR * DUR)

OUT = os.path.join(os.path.dirname(__file__), "..", "audio", "build", "music.wav")

# ── the cut ─────────────────────────────────────────────────────────────────
# scene lengths and overlaps, mirroring src/OcniPromo.tsx
SCENES = [156, 132, 162, 192, 132, 186]
OVERLAPS = [12, 12, 12, 12, 12]


def scene_starts():
    starts, acc = [0], 0
    for i, s in enumerate(SCENES[:-1]):
        acc += s - OVERLAPS[i]
        starts.append(acc)
    return starts


STARTS = [f / FPS for f in scene_starts()]  # in seconds

# D major, opening and closing on the tonic. Warm, resolved, no suspense:
# nothing in this video is a cliffhanger.
#   1 glasses   D       the question and its answer
#   2 practice  A/C#    lifts
#   3 hours     Bm7     the relative minor, matter-of-fact
#   4 tech      G       widest, most open voicing - the instruments
#   5 team      Em7     warmest
#   6 cta       D       home
CHORDS = [
    [62, 66, 69, 74],   # D  F# A  D
    [61, 64, 69, 73],   # C# E  A  C#
    [59, 62, 66, 69],   # B  D  F# A
    [55, 59, 62, 67],   # G  B  D  G
    [52, 55, 59, 62],   # E  G  B  D
    [62, 66, 69, 74],   # D  F# A  D
]

t = np.arange(N, dtype=np.float64) / SR


def hz(midi: float) -> float:
    return 440.0 * 2.0 ** ((midi - 69) / 12.0)


def section_of(time_s: float) -> int:
    i = 0
    for k, s in enumerate(STARTS):
        if time_s >= s:
            i = k
    return i


def ramp(x0: float, x1: float, curve: float = 1.0) -> np.ndarray:
    """A 0->1 envelope over [x0, x1] seconds, clamped outside."""
    y = np.clip((t - x0) / max(1e-6, (x1 - x0)), 0.0, 1.0)
    return y**curve


# ── pad ─────────────────────────────────────────────────────────────────────
# Each chord gets its own slow crossfade in and out, so voices overlap across a
# section change rather than switching. Detuned pairs per note for width.
def pad() -> np.ndarray:
    out = np.zeros((N, 2))
    xfade = 1.6
    for i, chord in enumerate(CHORDS):
        a = STARTS[i]
        b = STARTS[i + 1] if i + 1 < len(STARTS) else DUR
        env = np.minimum(ramp(a - xfade * 0.5, a + xfade), 1.0 - ramp(b - xfade * 0.5, b + xfade * 0.5))
        env = np.clip(env, 0.0, 1.0)
        # gentle breathing so a long hold is never perfectly static
        env = env * (0.86 + 0.14 * np.sin(2 * math.pi * 0.07 * t + i))
        for j, m in enumerate(chord):
            for detune, side in ((-0.06, 0), (0.06, 1)):
                f = hz(m + detune)
                # triangle-ish: fundamental plus a quiet third harmonic
                v = np.sin(2 * math.pi * f * t) + 0.14 * np.sin(2 * math.pi * 3 * f * t)
                w = 0.115 / (1 + j * 0.55)
                out[:, side] += v * env * w
    return out


# ── mallet ──────────────────────────────────────────────────────────────────
# One note every ~0.9 s, walking the notes of whatever chord is sounding.
# Deterministic order, no randomness: a render must be reproducible.
def mallet() -> np.ndarray:
    out = np.zeros((N, 2))
    step = 0.9
    k = 0
    time_s = 1.4
    while time_s < DUR - 0.6:
        sec = section_of(time_s)
        chord = CHORDS[sec]
        # walk up the chord, an octave above the pad
        m = chord[k % len(chord)] + 12
        if k % 7 == 3:
            m += 5  # a small lift, so the figure is not a scale exercise
        f = hz(m)
        i0 = int(time_s * SR)
        length = int(1.5 * SR)
        i1 = min(N, i0 + length)
        n = i1 - i0
        if n > 0:
            local = np.arange(n) / SR
            # plucked: fast attack, exponential decay, quiet second partial
            env = np.exp(-local * 3.2) * (1 - np.exp(-local * 260))
            v = (np.sin(2 * math.pi * f * local) + 0.2 * np.sin(2 * math.pi * 2 * f * local)) * env
            # alternate the pan so successive notes are not stacked
            pan = 0.36 + 0.28 * (k % 3)
            out[i0:i1, 0] += v * (1 - pan) * 0.30
            out[i0:i1, 1] += v * pan * 0.30
        k += 1
        time_s += step
    return out


# ── sub pedal ───────────────────────────────────────────────────────────────
# The root, two octaves down. Felt more than heard; it is what makes the pad
# sound like it is sitting on something.
def sub() -> np.ndarray:
    out = np.zeros(N)
    xfade = 1.4
    for i, chord in enumerate(CHORDS):
        a = STARTS[i]
        b = STARTS[i + 1] if i + 1 < len(STARTS) else DUR
        env = np.clip(np.minimum(ramp(a - 0.6, a + xfade), 1.0 - ramp(b - 0.6, b + xfade)), 0, 1)
        f = hz(chord[0] - 24)
        out += np.sin(2 * math.pi * f * t) * env * 0.20
    return np.stack([out, out], axis=1)


# ── air ─────────────────────────────────────────────────────────────────────
# Band-limited noise, well down. Texture under the chord, not a presence of its
# own: a one-pole pair gives a rough 400-4000 Hz band, which is enough.
def air() -> np.ndarray:
    rng = np.random.default_rng(7)  # fixed seed: renders must match
    x = rng.standard_normal(N)
    # high-pass then low-pass, one pole each
    hp = np.zeros(N)
    a_hp = math.exp(-2 * math.pi * 400 / SR)
    prev_x = 0.0
    prev_y = 0.0
    for i in range(N):
        prev_y = a_hp * (prev_y + x[i] - prev_x)
        prev_x = x[i]
        hp[i] = prev_y
    a_lp = math.exp(-2 * math.pi * 4000 / SR)
    lp = np.zeros(N)
    acc = 0.0
    for i in range(N):
        acc = a_lp * acc + (1 - a_lp) * hp[i]
        lp[i] = acc
    swell = 0.5 + 0.5 * np.sin(2 * math.pi * 0.045 * t)
    v = lp * swell * 0.014
    return np.stack([v, v * 0.94], axis=1)


def main() -> None:
    print(f"sections at {['%.2f' % s for s in STARTS]} s, total {DUR:.3f} s")
    mix = pad() + mallet() + sub() + air()

    # master envelope: up over the first second, and out over the last 2.6 so
    # the video does not end on a cut in the audio
    mix *= ramp(0.0, 1.0)[:, None]
    mix *= (1.0 - ramp(DUR - 2.6, DUR - 0.05))[:, None]

    # headroom by measurement, not by ear: normalise the peak to -3 dBFS. The
    # loudness pass happens in mix.mjs where ffmpeg can measure LUFS properly.
    peak = float(np.max(np.abs(mix)))
    if peak > 0:
        mix *= (10 ** (-3 / 20)) / peak
    print(f"peak before normalise {peak:.3f}")

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    data = (np.clip(mix, -1, 1) * 32767).astype("<i2")
    with wave.open(os.path.abspath(OUT), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    print(f"wrote {os.path.abspath(OUT)}  ({N} samples, {DUR:.3f}s)")


if __name__ == "__main__":
    main()
