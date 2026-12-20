# Splice the re-recorded line "He nearly died sliding down a glacier." (take 74718f24-377c-4273-83ed-ede41cec2051)
# into the main take in place of "He nearly died on the ice.", cutting only inside measured silence (energy < 0.01).
import json, wave, numpy as np
def load(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).copy(), w.getframerate()
def env(a, sr):
    x = a.astype(np.float32) / 32768; hop = int(0.01 * sr)
    return np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
a, sr = load("main_raw.wav"); g, sr2 = load("glacier_raw.wav"); assert sr == sr2
# tighten the smooth 140 ms pause between "nearly" and "died" (inside silence, energy < 0.001) by 70 ms
g = np.concatenate([g[:int(0.700 * sr)], g[int(0.770 * sr):]])
# 10 ms fade-in / 20 ms fade-out so the splice can't click
g = g.astype(np.float32); g[:int(0.01 * sr)] *= np.linspace(0, 1, int(0.01 * sr)); g[-int(0.08 * sr):] *= np.concatenate([np.ones(int(0.06 * sr)), np.linspace(1, 0, int(0.08 * sr) - int(0.06 * sr))]); g = g.astype(np.int16)
W = json.load(open("words_main.json"))
e = env(a, sr)
def silent_span(t_ms):
    k = t_ms // 10
    assert e[k] < 0.01, (t_ms, e[k])
    s = k
    while e[s - 1] < 0.01: s -= 1
    t = k
    while e[t + 1] < 0.01: t += 1
    return s * 10, (t + 1) * 10
ih = [i for i, w in enumerate(W) if w["text"] == "He"][0]
ii = [i for i, w in enumerate(W) if w["text"] == "ice."][0]
b0, b1 = silent_span((W[ih - 1]["end_ms"] + W[ih]["start_ms"]) // 2)
a0, a1 = silent_span((W[ii]["end_ms"] + W[ii + 1]["start_ms"]) // 2)
cut_in, cut_out = (b0 + b1) // 2, (a0 + a1) // 2
eg = env(g, sr); on = np.where(eg >= 0.01)[0]
g0, g1 = max(0, on[0] * 10 - 30), min(len(g) * 1000 // sr, (on[-1] + 1) * 10 + 60)
# keep the same silence lengths on both sides as the original sentence had
pre = W[ih]["start_ms"] - cut_in  # silence from cut point to old speech start
pre_sil = max(0, (on[0] * 10 - 30) and 0)
old_speech0 = b1; old_speech1 = a0
lead = old_speech0 - cut_in; tail = cut_out - old_speech1
seg = np.concatenate([np.zeros(int(lead * sr / 1000) - int(30 * sr / 1000), np.int16), g[int(g0 * sr / 1000):int(g1 * sr / 1000)], np.zeros(max(0, int(tail * sr / 1000) - int(60 * sr / 1000)), np.int16)])
out = np.concatenate([a[:int(cut_in * sr / 1000)], seg, a[int(cut_out * sr / 1000):]])
delta = len(seg) * 1000 / sr - (cut_out - cut_in)
gw = [["He", 100, 200], ["nearly", 200, 730], ["died", 730, 1330], ["sliding", 1430, 2030], ["down", 2030, 2330], ["a", 2330, 2430], ["glacier.", 2430, 3130]]
off = cut_in + lead - 30 - g0
NW = W[:ih] + [{"text": t, "start_ms": round(s + off), "end_ms": round(en + off)} for t, s, en in gw] + [{"text": w["text"], "start_ms": round(w["start_ms"] + delta), "end_ms": round(w["end_ms"] + delta)} for w in W[ii + 1:]]
w = wave.open("main2_raw.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out.tobytes()); w.close()
json.dump(NW, open("words_main2.json", "w"))
print("cut", cut_in, cut_out, "silences", (b0, b1), (a0, a1), "retake speech", g0, g1, "delta", round(delta), "words", len(NW))
# energy around both splices
e2 = env(out, sr)
for c in (cut_in, cut_in + len(seg) * 1000 // sr):
    print("around", c, [round(float(v), 4) for v in e2[c // 10 - 5:c // 10 + 6]])
