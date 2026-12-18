# Dec 18, 2026 (el-capitan-first-ascent): how the final raw voice was assembled from Speko takes (ids in the facts file).
# Inputs in the run's work folder: raw1.wav (main take), hook6.wav, summer4.wav, days7.wav, yt5.wav + their word-time JSON; t1.json = main-take transcript.
# Splices sit inside measured silence (audio energy < 0.01), pauses over 450 ms are shortened inside the silence, 2 ms fades at every cut.
# Assemble the final raw voice: splice re-takes at measured silence and tighten long pauses.
import json, wave, numpy as np, sys
SR = 24000
def load(f):
    w = wave.open(f); assert w.getframerate() == SR
    return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
def env(a):
    hop = SR // 100
    return np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a) - hop + 1, hop)])
def bounds(a, t0, t1, thr=0.003):
    """speech onset/offset (ms) inside [t0,t1] ms using energy > thr"""
    e = env(a); i0, i1 = t0 // 10, min(len(e), t1 // 10)
    idx = [i for i in range(i0, i1) if e[i] > thr]
    return idx[0] * 10, (idx[-1] + 1) * 10

A = {n: load(f'{n}.wav') for n in ['raw1', 'hook6', 'summer4', 'days7', 'yt5']}
W = {
  'raw1': [(w['text'], w['start_ms'], w['end_ms']) for w in json.load(open('t1.json'))['words']],
  'hook6': [tuple(x) for x in json.load(open('hook6.json'))],
  'days7': [tuple(x) for x in json.load(open('days7.json'))],
  'yt5': [tuple(x) for x in json.load(open('yt5.json'))],
  'summer4': [("So",100,200),("all",200,500),("summer,",500,1200),("they",1300,1400),("had",1400,1600),("to",1600,1800),("stay",1800,2200),("off",2200,2400),("the",2400,2500),("wall.",2500,2800)],
}
# pieces: (source, search window ms, which words (index range) belong)
# raw1 word indices: 9..35 "Would ... jam."; 46..84 "In ... top."; 95..106 CTA
def piece(src, t0, t1, wi=None):
    s, e = bounds(A[src], t0, t1)
    return dict(src=src, s=max(0, s - 30), e=min(len(A[src]) * 1000 // SR, e + 60), words=wi)
P_common = [
  piece('hook6', 0, 4490, None),
  ('pause', 520),
  piece('raw1', 5300, 14700, (9, 35)),
  ('pause', 450),
  piece('summer4', 0, 2980, None),
  ('pause', 520),
  piece('raw1', 18000, 34200, (46, 84)),
  ('pause', 480),
  piece('days7', 0, 4160, None),
  ('pause', 650),
]
CTA = {'ig': piece('raw1', 38700, 42710, (95, 106)), 'yt': piece('yt5', 0, 4650, None)}
# per-piece silence tightening: silent run (energy<0.01) longer than T -> cut its middle down to T.
TIGHT = {450: 450}
def tighten(src, s, e, special):
    a = A[src]; ev = env(a)
    keep = []  # list of (from_ms, to_ms) in source
    runs = []; st = None
    for k in range(s // 10, e // 10):
        if ev[k] < 0.01:
            st = k if st is None else st
        else:
            if st is not None: runs.append((st * 10, k * 10))
            st = None
    cur = s
    for r0, r1 in runs:
        L = r1 - r0
        T = special(r0) or 450
        if L > T:
            cut0 = r0 + T // 2; cut1 = r1 - (T - T // 2)
            keep.append((cur, cut0)); cur = cut1
    keep.append((cur, e))
    return keep
def special_for(src):
    def f(r0):
        if src == 'hook6' and 2400 <= r0 <= 2520: return 80      # "a | deadline": tighten the 160 ms pause
        if src == 'raw1' and 24600 <= r0 <= 24800: return 560    # "...at all." -> "Was it over?" (suspense)
        if src == 'raw1' and 19700 <= r0 <= 19800: return 380    # "1958," comma
        return None
    return f
def build(cta):
    out = []; words = []; t = 0
    for p in P_common + [CTA[cta]]:
        if isinstance(p, tuple):
            n = int(SR * p[1] / 1000); out.append(np.zeros(n, np.float32)); t += p[1]; continue
        keep = tighten(p['src'], p['s'], p['e'], special_for(p['src']))
        ws = W[p['src']] if p['words'] is None else W[p['src']][p['words'][0]:p['words'][1] + 1]
        def mp(ms):
            o = t
            for k0, k1 in keep:
                if ms < k0: return o
                if ms <= k1: return o + (ms - k0)
                o += k1 - k0
            return o
        for (txt, a0, a1) in ws:
            words.append([txt, mp(a0), mp(a1)])
        for k0, k1 in keep:
            seg = A[p['src']][int(k0 * SR / 1000):int(k1 * SR / 1000)].copy()
            f = min(48, len(seg) // 2)  # 2 ms fades at every cut
            seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
            out.append(seg); t += (k1 - k0)
    y = np.concatenate(out)
    return y, words
for cta in ('ig', 'yt'):
    y, words = build(cta)
    w = wave.open(f'build/vo-raw-{cta}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    json.dump(words, open(f'build/words-{cta}.json', 'w'))
    print(cta, 'raw secs', round(len(y) / SR, 2), 'words', len(words))
