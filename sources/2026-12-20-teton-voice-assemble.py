# Teton first-ascent video (Dec 20, 2026): assemble the raw voice from Speko takes.
# main take 473f37cf-9cb4-41bf-bd03-501fca866837 (whole script + Instagram CTA), YouTube CTA take 3b85ecb9-2184-46c1-988b-a9fd2d6f4a7d.
# Cuts are made only inside measured silence (audio energy < 0.01, 10 ms hops), never at transcript word times:
#  - sentence pauses longer than MAXP ms are shortened to MAXP (keep the first 300 ms and the rest up to MAXP at the end)
#  - the natural pause after "says" (180 ms, decays smoothly; two retakes had the same pause) is tightened to 70 ms
# Writes vo_ig_raw.wav, vo_yt_raw.wav and word-timing files (raw ms) for the composition.
# Usage: python3 teton-voice-assemble.py main_raw.wav ytcta_raw.wav words_main.json outdir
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
W = json.load(open(words_json))
runs = silences(a, sr)
cuts = []  # (start_ms, end_ms) removed
for r0, r1 in runs:
    # find words around
    c = (r0 + r1) / 2
    prev = [w for w in W if w["start_ms"] <= c]
    nxt = [w for w in W if w["start_ms"] > c]
    if not prev or not nxt:
        continue
    pw, nw = prev[-1]["text"], nxt[0]["text"]
    L = r1 - r0
    if pw == "says" and nw == "no":
        keep_head, keep_tail = 40, 30
    elif pw[-1] in ".?!" and L > MAXP:
        keep_head, keep_tail = 300, MAXP - 300
    else:
        continue
    c0, c1 = r0 + keep_head, r1 - keep_tail
    if c1 > c0:
        cuts.append((c0, c1, pw, nw))


def mapt(t):
    shift = 0
    for c0, c1, _, _ in cuts:
        if t >= c1:
            shift += c1 - c0
        elif t > c0:
            shift += t - c0
    return t - shift


def cut(a, sr, cuts, end_ms=None):
    keep, pos = [], 0
    for c0, c1, _, _ in cuts:
        keep.append(a[int(pos * sr / 1000):int(c0 * sr / 1000)])
        pos = c1
    keep.append(a[int(pos * sr / 1000):int((end_ms if end_ms else len(a) * 1000 / sr) * sr / 1000)])
    return np.concatenate(keep)


ig = cut(a, sr, cuts)
save(f"{out}/vo_ig_raw.wav", ig, sr)
WI = [[w["text"], mapt(w["start_ms"]), mapt(w["end_ms"])] for w in W]

# YouTube: everything up to the pause after "knows." then the YouTube CTA take.
iknows = [i for i, w in enumerate(W) if w["text"].startswith("knows")][-1]
kn_end = W[iknows]["end_ms"]
pause_after = [r for r in runs if (r[0] + r[1]) / 2 > W[iknows]["start_ms"] and r[1] - r[0] > 300][0]
cut_at = pause_after[0] + 300  # keep 300 ms of the natural silence after "knows."
yt_cuts = [c for c in cuts if c[1] <= cut_at]
head = cut(a, sr, yt_cuts, end_ms=cut_at)
b, sr2 = load(yt_wav)
assert sr2 == sr
b_start = 60  # the take starts with ~100 ms of silence: keep 40 ms of it
pad = np.zeros(int(0.12 * sr), dtype=np.int16)
yt = np.concatenate([head, pad, b[int(b_start * sr / 1000):]])
save(f"{out}/vo_yt_raw.wav", yt, sr)
off = len(head) * 1000 / sr + 120 - b_start
YT_CTA = [["get", 100, 300], ["the", 300, 400], ["free", 400, 900], ["2027", 900, 2100], ["permit", 2100, 2600], ["cheat", 2600, 2900], ["sheet", 2900, 3300], ["at", 3300, 3500], ["trailbrief.app/free.", 3500, 5700]]
WY = WI[: iknows + 1] + [[t, round(s + off), round(e + off)] for t, s, e in YT_CTA]

for name, words in [("teton-words", WI), ("teton-words-yt", WY)]:
    var = "TETON_WORDS" if name == "teton-words" else "TETON_WORDS_YT"
    with open(f"{out}/{name}.ts", "w") as f:
        f.write('import type { Word } from "./story-kit";\n')
        f.write(f"// Raw-ms word timings (Speko audio_transcribe), after the silence cuts in teton-voice-assemble.py.\n")
        f.write(f"export const {var}: Word[] = [\n")
        for t, s, e in words:
            f.write(f"  [{json.dumps(t)}, {round(s)}, {round(e)}],\n")
        f.write("];\n")
for c in cuts:
    print(f"cut {c[0]}-{c[1]} ms ({c[1]-c[0]} ms) between {c[2]!r} and {c[3]!r}")
print("ig", round(len(ig) / sr, 2), "s; yt", round(len(yt) / sr, 2), "s; words", len(WI), len(WY))
