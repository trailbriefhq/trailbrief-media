"""Low-key lofi house bed for Trailbrief story videos (Bryce, Dec 3, 2026: "dont do the classical one
maybe do like a lowkey house lofi type music").

Everything is synthesized here with numpy/scipy, seeded, so it rebuilds identically and has nothing to
get copyright-claimed. No noise sources at all (no shaker, no vinyl crackle, no noise claps): Bryce heard
noise as "scratching" on Nov 26. Hats are short tonal metallic ticks.

  python3 lofi_house.py out.wav --seconds 45.24 [--bpm 118] [--seed 337] [--drop 24.63,26.57] [--hit 26.57]

--drop a,b : drums + bass drop out between a and b seconds (keys go muffled), groove returns at b.
--hit t    : a soft sub boom at t seconds (e.g. on the head fake's "No.").
"""
import argparse
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

ap = argparse.ArgumentParser()
ap.add_argument("out")
ap.add_argument("--seconds", type=float, required=True)
ap.add_argument("--bpm", type=float, default=118)
ap.add_argument("--seed", type=int, default=337)
ap.add_argument("--drop", default="")
ap.add_argument("--hit", default="")
a = ap.parse_args()

SR = 48000
N = int(a.seconds * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(a.seed)
beat = 60.0 / a.bpm
bar = 4 * beat
s16 = beat / 4
mf = lambda m: 440.0 * 2 ** ((m - 69) / 12)

def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, "low", fs=SR, output="sos"), x)

def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, "high", fs=SR, output="sos"), x)

def place(buf, start, sig, gain=1.0):
    i = int(start * SR)
    if i >= len(buf) or i + len(sig) <= 0:
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain

# ---------- instruments ----------
def kick():
    d = 0.42
    tt = np.arange(int(d * SR)) / SR
    f = 48 + 72 * np.exp(-tt / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-tt / 0.16) * np.minimum(1, tt / 0.002)
    return np.sin(ph) * env

def tick(seed):
    d = 0.06
    tt = np.arange(int(d * SR)) / SR
    r = np.random.default_rng(seed)
    parts = [5400, 7150, 8320, 9610, 11200]
    x = sum(np.sin(2 * np.pi * p * (1 + 0.01 * r.standard_normal()) * tt + r.uniform(0, 6.28)) for p in parts)
    return hp(x * np.exp(-tt / 0.012), 4000) / len(parts)

def rim():
    d = 0.09
    tt = np.arange(int(d * SR)) / SR
    x = np.sin(2 * np.pi * 820 * tt) * 0.6 + np.sin(2 * np.pi * 1380 * tt) * 0.4
    return x * np.exp(-tt / 0.018)

def ep_note(m, dur, vel=1.0):
    """Rhodes-ish electric piano: 1:1 FM with a decaying index, slight lofi wobble."""
    f = mf(m)
    tt = np.arange(int(dur * SR)) / SR
    wob = 1 + 0.0025 * np.sin(2 * np.pi * 0.55 * tt + m)
    ph = 2 * np.pi * np.cumsum(f * wob) / SR
    idx = 1.1 * np.exp(-tt / 0.25)
    x = np.sin(ph + idx * np.sin(ph)) + 0.18 * np.sin(2 * ph)
    env = np.minimum(1, tt / 0.006) * np.exp(-tt / 0.9)
    rel = np.clip((dur - tt) / 0.08, 0, 1)
    return x * env * rel * vel

def chord(notes, dur, vel=1.0):
    return sum(ep_note(m, dur, vel * (0.9 + 0.2 * rng.random())) for m in notes) / len(notes)

def bass_note(m, dur):
    f = mf(m)
    tt = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)
    env = np.minimum(1, tt / 0.012) * np.clip((dur - tt) / 0.05, 0, 1)
    return x * env

def boom():
    d = 1.6
    tt = np.arange(int(d * SR)) / SR
    f = 38 + 40 * np.exp(-tt / 0.08)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.55) * np.minimum(1, tt / 0.004)

# ---------- progression: Dm9 | G13 | Cmaj9 | Am9 ----------
PROG = [
    ([53, 57, 60, 64], 38),  # Dm9 (F A C E over D)
    ([53, 59, 64, 69], 43),  # G13 (F B E A over G)
    ([52, 55, 59, 62], 36),  # Cmaj9 (E G B D over C)
    ([55, 60, 64, 71], 45),  # Am9 (G C E B over A)
]

drums = np.zeros(N)
keys = np.zeros(N)
bass = np.zeros(N)
kicks = []

drop = [float(x) for x in a.drop.split(",")] if a.drop else None
in_drop = lambda s: drop is not None and drop[0] <= s < drop[1]

K = kick()
nbars = int(np.ceil(a.seconds / bar)) + 1
for b in range(nbars):
    t0 = b * bar
    notes, root = PROG[b % 4]
    # keys: a soft held chord on 1, syncopated stabs on 2& and 3& (16ths 6 and 10)
    if t0 < a.seconds:
        place(keys, t0, chord(notes, beat * 1.4, 0.8))
        for sx, ln, v in ((6, 0.32, 0.65), (10, 0.5, 0.75), (14, 0.25, 0.45)):
            place(keys, t0 + sx * s16, chord(notes, ln, v))
    for k in range(4):
        st = t0 + k * beat
        if st >= a.seconds:
            break
        if not in_drop(st):
            place(drums, st, K, 0.9)
            kicks.append(st)
            # tonal hat on the offbeat, a light rim on 2 and 4 (from bar 2)
            if b >= 1:
                place(drums, st + beat / 2, tick(a.seed + b * 4 + k), 0.16)
            if k in (1, 3) and b >= 2:
                place(drums, st, rim(), 0.10)
            # house bass on the offbeats
            place(bass, st + beat / 2, bass_note(root, beat * 0.42), 0.55)

# sidechain pump on keys + bass from every kick
duck = np.ones(N)
for kt in kicks:
    i = int(kt * SR)
    L = int(0.32 * SR)
    j = min(N, i + L)
    tt = np.arange(j - i) / SR
    duck[i:j] = np.minimum(duck[i:j], 1 - 0.5 * (1 - np.exp(-tt / 0.006)) * np.exp(-tt / 0.11))  # 6 ms ease-in: no click
keys = lp(keys, 2600) * duck
bass = lp(bass, 220) * duck
drums = lp(drums, 9000)

# the drop: keys go muffled (crossfade into a 450 Hz low-pass), then snap back
if drop:
    muff = lp(keys, 450, order=4)
    w = np.zeros(N)
    i0, i1 = int(drop[0] * SR), int(drop[1] * SR)
    ramp = int(0.25 * SR)
    w[i0:i1] = 1
    w[i0:i0 + ramp] = np.linspace(0, 1, ramp)
    back = int(0.03 * SR)
    w[i1 - back:i1] = np.linspace(1, 0, back)  # 30 ms back to full: no click
    keys = keys * (1 - w) + muff * w * 1.1

mix = drums * 0.9 + keys * 1.0 + bass * 0.9
if a.hit:
    for h in a.hit.split(","):
        place(mix, float(h), boom(), 0.55)

# gentle fade in (50 ms) and out (last 1.6 s), warm saturation, stereo widen the keys a little
fade = np.ones(N)
fade[: int(0.05 * SR)] = np.linspace(0, 1, int(0.05 * SR))
fo = int(1.6 * SR)
fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
mix = np.tanh(mix * 1.3) / 1.3 * fade
kd = int(0.012 * SR)
keys_d = np.concatenate([np.zeros(kd), keys[:-kd]]) * fade
L = mix + 0.12 * keys_d
R = mix - 0.12 * keys_d
st = np.stack([L, R], axis=1)
peak = np.max(np.abs(st))
st = st / peak * 0.6
assert np.isfinite(st).all()
wavfile.write(a.out, SR, (st * 32767).astype(np.int16))
print(f"wrote {a.out} {a.seconds:.2f}s bpm {a.bpm} peak 0.6")
