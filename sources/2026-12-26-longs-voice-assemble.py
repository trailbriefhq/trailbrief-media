# Longs Peak first-ascent video (Dec 26, 2026): assemble the raw voice from Speko takes.
# main take cb949bce-cede-4bcb-94ad-6c1f80543ed2 (whole script + Instagram CTA), YouTube CTA take afd36dc2-a21c-4234-a609-9264e1c109a9.
# All edits are made only inside measured silence (audio energy < 0.01, 10 ms hops), never at transcript word times:
#  - sentence pauses longer than MAXP ms are shortened to MAXP (keep the first 300 ms, the rest up to MAXP at the end);
#    the pause before the twist ("wrong?" -> "He did.") keeps up to 700 ms
#  - the pauses before "ever" ("would | ever" 240 ms, "had | ever" 190 ms) are tightened to about 90 ms. The same pauses were in
#    all three full takes (1a17075d..., cb949bce..., 68def6b3...), so they are the voice's phrasing, not a stall, but they read as gaps
#  - the 170 ms pause after "He did." is lengthened to about 420 ms (silence added inside it) so the twist lands
# Writes vo_ig_raw.wav, vo_yt_raw.wav and word-timing files (raw ms) for the composition.
# Usage: python3 longs-voice-assemble.py main_raw.wav ytcta_raw.wav words_main.json outdir
import json, sys, wave
import numpy as np

main_wav, yt_wav, words_json, out = sys.argv[1:5]
MAXP = 520


def load(p):
    w = wave.open(p)
    sr = w.getframerate()
    return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).copy(), sr


def save(p, a, sr):
    w = wave.open(p, "wb")
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes(a.astype(np.int16).tobytes())
    w.close()


def silences(a, sr, min_ms=100):
    x = a.astype(np.float32) / 32768
    hop = int(0.01 * sr)
    e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
    runs, s = [], None
    for k, v in enumerate(e):
        if v < 0.01:
            s = k if s is None else s
        else:
            if s is not None and (k - s) * 10 >= min_ms:
                runs.append((s * 10, k * 10))
            s = None
    return runs


a, sr = load(main_wav)
W = json.load(open(words_json))["words"]
runs = silences(a, sr)
ops = []  # (start_ms, end_ms, kind) kind "cut" removes [start,end); "ins" inserts (end-start) ms of silence at start
for r0, r1 in runs:
    c = (r0 + r1) / 2
    prev = [w for w in W if w["start_ms"] <= c]
    nxt = [w for w in W if w["start_ms"] > c]
    if not prev or not nxt:
        continue
    pw, nw = prev[-1]["text"], nxt[0]["text"]
    L = r1 - r0
    if nw == "ever" and pw in ("would", "had") and L > 120:
        ops.append((r0 + 50, r1 - 40, "cut", pw, nw))
    elif pw == "did." and nw == "He" and L < 400:
        mid = (r0 + r1) // 2
        ops.append((mid, mid + 420 - L, "ins", pw, nw))
    elif pw == "wrong?" and L > 700:
        ops.append((r0 + 300, r1 - 400, "cut", pw, nw))
    elif pw[-1] in ".?!" and pw != "wrong?" and L > MAXP:
        ops.append((r0 + 300, r1 - (MAXP - 300), "cut", pw, nw))
ops.sort()


def mapt(t, ops):
    shift = 0
    for c0, c1, k, _, _ in ops:
        if k == "cut":
            if t >= c1:
                shift -= c1 - c0
            elif t > c0:
                shift -= t - c0
        else:
            if t >= c0:
                shift += c1 - c0
    return t + shift


def apply(a, sr, ops, end_ms=None):
    parts, pos = [], 0
    for c0, c1, k, _, _ in ops:
        parts.append(a[int(pos * sr / 1000):int(c0 * sr / 1000)])
        if k == "cut":
            pos = c1
        else:
            parts.append(np.zeros(int((c1 - c0) * sr / 1000), dtype=np.int16))
            pos = c0
    parts.append(a[int(pos * sr / 1000):int((end_ms if end_ms else len(a) * 1000 / sr) * sr / 1000)])
    return np.concatenate(parts)


ig = apply(a, sr, ops)
save(f"{out}/vo_ig_raw.wav", ig, sr)
WI = [[w["text"], mapt(w["start_ms"], ops), mapt(w["end_ms"], ops)] for w in W]

# YouTube: everything up to the pause after the last "seven." then the YouTube CTA take.
iseven = [i for i, w in enumerate(W) if w["text"].startswith("seven.")][-1]
pause_after = [r for r in runs if (r[0] + r[1]) / 2 > W[iseven]["start_ms"] and r[1] - r[0] > 300][0]
cut_at = pause_after[0] + 300  # keep 300 ms of the natural silence after "seven."
yt_ops = [o for o in ops if o[1] <= cut_at]
head = apply(a, sr, yt_ops, end_ms=cut_at)
b, sr2 = load(yt_wav)
assert sr2 == sr
b_start = 60  # the take starts with ~100 ms of silence: keep 40 ms of it
YT_CTA = [["Get", 100, 300], ["the", 300, 400], ["free", 400, 800], ["2027", 800, 1800], ["permit", 1800, 2300], ["cheat", 2300, 2600], ["sheet", 2600, 3000], ["at", 3100, 3300], ["trailbrief.app/free.", 3300, 5600]]
# the CTA take pauses ~280 ms between "Sheet" and "at" (phrasing): tighten it to ~90 ms inside the measured silence
b_ops = [(r0 + 50, r1 - 40, "cut", "sheet", "at") for r0, r1 in silences(b, sr) if 2700 <= (r0 + r1) / 2 <= 3300 and r1 - r0 > 120]
b = apply(b, sr, b_ops)
YT_CTA = [[t, mapt(s, b_ops), mapt(e, b_ops)] for t, s, e in YT_CTA]
pad = np.zeros(int(0.12 * sr), dtype=np.int16)
yt = np.concatenate([head, pad, b[int(b_start * sr / 1000):]])
save(f"{out}/vo_yt_raw.wav", yt, sr)
off = len(head) * 1000 / sr + 120 - b_start
WY = WI[: iseven + 1] + [[t, round(s + off), round(e + off)] for t, s, e in YT_CTA]
ops = ops + [(o[0], o[1], o[2] + " (YouTube CTA take)", o[3], o[4]) for o in b_ops]

for name, words in [("longs-words", WI), ("longs-words-yt", WY)]:
    var = "LONGS_WORDS" if name == "longs-words" else "LONGS_WORDS_YT"
    with open(f"{out}/{name}.ts", "w") as f:
        f.write('import type { Word } from "./story-kit";\n')
        f.write("// Raw-ms word timings (Speko audio_transcribe), after the silence edits in longs-voice-assemble.py.\n")
        f.write(f"export const {var}: Word[] = [\n")
        for t, s, e in words:
            f.write(f"  [{json.dumps(t)}, {round(s)}, {round(e)}],\n")
        f.write("];\n")
for o in ops:
    print(f"{o[2]} {o[0]}-{o[1]} ms ({o[1]-o[0]} ms) between {o[3]!r} and {o[4]!r}")
print("ig", round(len(ig) / sr, 2), "s; yt", round(len(yt) / sr, 2), "s; words", len(WI), len(WY))
