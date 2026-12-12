# Voice glitch check (Bryce, Dec 12, 2026: he heard a glitch between "US" and "name" in the Denali video).
# Finds silent gaps inside a sentence in a raw Speko voice take: a TTS stall that sounds like a glitch.
# Usage: python3 voice-gap-check.py raw.wav words.ts [min_ms=150]
#   raw.wav  : the RAW voice (before audio/voice.sh), mono 16-bit
#   words.ts : Word[] file with raw-ms timings, e.g. ["word", startMs, endMs], (from Speko audio_transcribe)
# Prints every silent run >= 100 ms and marks the ones between two words of the same sentence
# (previous word doesn't end in . , ? ! or a closing quote). Exit code 1 if any mid-sentence gap >= min_ms.
# A flagged gap after an intended comma in the script (e.g. "Denali, or") is fine: check against the script.
import re, sys, wave
import numpy as np
wav, words = sys.argv[1], sys.argv[2]
min_ms = int(sys.argv[3]) if len(sys.argv) > 3 else 150
w = wave.open(wav); sr = w.getframerate()
a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
hop = int(0.01 * sr)
e = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a) - hop, hop)])
W = [(m[0], int(m[1]), int(m[2])) for m in re.findall(r'\["([^"]*)",\s*(\d+),\s*(\d+)\]', open(words).read())]
runs, s = [], None
for k, v in enumerate(e):
    if v < 0.01:
        s = k if s is None else s
    else:
        if s is not None and (k - s) * 10 >= 100:
            runs.append((s * 10, k * 10))
        s = None
bad = 0
for r0, r1 in runs:
    c = (r0 + r1) / 2
    i = max([j for j, x in enumerate(W) if x[1] <= c] or [0])
    pw, nw = W[i][0], (W[i + 1][0] if i + 1 < len(W) else "$")
    inside = not re.search(r'[.,?!”"]$', pw)
    if inside and r1 - r0 >= min_ms:
        bad += 1
    print(f'{r0/1000:6.2f}-{r1/1000:6.2f}s ({r1-r0:3d} ms) "{pw}" | "{nw}"' + ("   <-- MID-SENTENCE" if inside else ""))
print(f"mid-sentence gaps >= {min_ms} ms: {bad}")
sys.exit(1 if bad else 0)
