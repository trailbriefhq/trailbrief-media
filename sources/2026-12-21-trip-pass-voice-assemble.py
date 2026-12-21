# Trip Pass video (Dec 21, 2026): assemble the raw voice from Speko takes.
# main take b34e014d-d688-45ea-ae1b-85123ee03c41 (whole script + Instagram CTA)
# "You tell us about your trip. It takes about two minutes." re-recorded alone: ea5e7e0b-4da7-4d78-b47d-747c3c1178f7
#   (main take had a 160 ms stall inside "It | takes"; take 2 had 220 ms inside "about | two")
# Instagram CTA re-recorded alone: f629e8d7-a520-4caa-a8ed-86ee52960a70 (main take: 280 ms stall "Whitney | and")
# YouTube CTA: 0ed27170-c146-49cc-948d-9824c63a17b1 (first YT take had 180 ms "sheet | at")
# Cuts only inside measured silence (energy < 0.01 in 10 ms hops); sentence pauses capped at MAXP ms.
import json, wave, sys
import numpy as np
SR = 24000
MAXP = 520

def load(p):
    w = wave.open(p); assert w.getframerate() == SR
    return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)

def save(p, a):
    w = wave.open(p, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(np.clip(a, -32768, 32767).astype(np.int16).tobytes()); w.close()

def energy(a):
    hop = int(0.01 * SR)
    return np.array([np.sqrt(np.mean((a[i:i + hop] / 32768) ** 2)) for i in range(0, len(a) - hop, hop)])

def voiced_bounds(a):
    e = energy(a); nz = np.where(e >= 0.01)[0]
    return nz[0] * 10, (nz[-1] + 1) * 10

def silent(a, t0, t1):
    e = energy(a); return bool(np.all(e[t0 // 10:t1 // 10] < 0.01))

def seg(a, t0, t1):
    return a[int(t0 * SR / 1000):int(t1 * SR / 1000)]

def z(ms):
    return np.zeros(int(ms * SR / 1000), dtype=np.float32)

main = load("main_raw.wav"); trip = load("r_trip3.wav"); cta = load("r_cta2.wav"); yt = load("r_yt1.wav")
mw = [(w["text"], w["start_ms"], w["end_ms"]) for w in json.load(open("main_tr.json"))["words"]]
# measured silences in the main take at the two cut points
assert silent(main, 8400, 9000) and silent(main, 11850, 12450) and silent(main, 25000, 25700)

# pieces: (audio, words-with-local-ms)
def words_in(t0, t1):
    return [(t, s - t0, e - t0) for t, s, e in mw if s >= t0 and e <= t1 + 50]

tb0, tb1 = voiced_bounds(trip); cb0, cb1 = voiced_bounds(cta); yb0, yb1 = voiced_bounds(yt)
trip_words = [("You",100,200),("tell",200,400),("us",400,600),("about",600,800),("your",800,1000),("trip.",1000,1400),("It",1700,1700),("takes",1700,2000),("about",2000,2300),("two",2300,2400),("minutes.",2400,3000)]
cta_words = [("Comment",0,400),("WHITNEY",400,1000),("and",1000,1200),("I'll",1200,1400),("send",1400,1700),("you",1700,1800),("the",1800,1900),("free",1900,2300),("2027",2300,3400),("Permit",3400,3800),("Cheat",3800,4000),("Sheet.",4000,4400)]
yt_words = [("Get",0,100),("the",100,200),("free",200,500),("2027",500,1500),("Permit",1500,1800),("Cheat",1800,2200),("Sheet",2200,2500),("at",2500,2700),("trailbrief.app/free.",2700,4500)]

A_END = 8380   # end of "made." voice in main
B_START = 12480  # start of "AI" voice in main
C_END = 24970  # end of "sent." voice

def build(tail_audio, tail_words, tb):
    pieces = [
        (seg(main, 0, A_END + 260), words_in(0, A_END)),
        (z(260), []),
        (seg(trip, tb0, tb1), [(t, s - tb0, e - tb0) for t, s, e in trip_words]),
        (z(260), []),
        (seg(main, B_START - 260, C_END + 260), [(t, s + 260, e + 260) for t, s, e in words_in(B_START, C_END)]),
        (z(260), []),
        (seg(tail_audio, tb[0], tb[1]), [(t, s - tb[0], e - tb[0]) for t, s, e in tail_words]),
        (z(400), []),
    ]
    audio, words, off = [], [], 0
    for a, ws in pieces:
        audio.append(a); words += [(t, max(0, s) + off, e + off) for t, s, e in ws]; off += len(a) * 1000 / SR
    a = np.concatenate(audio)
    # cap long sentence pauses at MAXP (cut inside silence only), shifting word times
    e = energy(a); runs, s = [], None
    for k, v in enumerate(e):
        if v < 0.01: s = k if s is None else s
        else:
            if s is not None and (k - s) * 10 > MAXP: runs.append((s * 10, k * 10))
            s = None
    for r0, r1 in reversed(runs):
        cut0, cut1 = r0 + MAXP // 2, r1 - MAXP // 2
        a = np.concatenate([seg(a, 0, cut0), seg(a, cut1, len(a) * 1000 / SR)])
        d = cut1 - cut0
        words = [(t, s_ - d if s_ >= cut1 else s_, e_ - d if e_ >= cut1 else e_) for t, s_, e_ in words]
    return a, [(t, int(round(s)), int(round(e))) for t, s, e in words]

for name, aud, ws, tb in [("ig", cta, cta_words, (cb0, cb1)), ("yt", yt, yt_words, (yb0, yb1))]:
    a, words = build(aud, ws, tb)
    save(f"vo_{name}_raw.wav", a)
    open(f"tp-words-{name}.ts", "w").write(
        "// Raw-ms word times (assembled take, before audio/voice.sh). Use fr(ms) from story-kit.\n"
        f"export const TP_WORDS{'_YT' if name=='yt' else ''}: [string, number, number][] = [\n" + "".join(f'  ["{t}", {s}, {e}],\n' for t, s, e in words) + "];\n")
    print(name, round(len(a) / SR, 2), "s", len(words), "words")
