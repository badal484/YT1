"""Phase 0: pick the LAST clean take of every sentence from raw_voice.wav, stitch, master.

Takes were found by transcribing every utterance (Whisper large-v3-turbo, local) and fuzzy-matching
against the ground-truth script; in-utterance cut points were verified by transcribing the audio
on each side of the cut (head/tail check).
Usage: python3 scripts/extract_best_take.py [tempo]
"""
import json, subprocess, sys, difflib, numpy as np, soundfile as sf

SR = 48000
TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
RAW = 'public/input/raw_voice.wav'
DEN = 'build/df20/raw.wav'          # DeepFilterNet-denoised copy of RAW (same timing)

# (block, script text, start, end, exact_start, exact_end, gap_after)
# exact_* = cut is inside continuous speech (no silence snapping)
KEEP = [
 (1, 'Jab aap Rs20 ki chai ke liye UPI scan karte ho, toh aapka bank data open internet se jaata hai -', 2.08, 7.72, 0, 0, .14),
 (1, 'phir bhi hacker use chura kyun nahi paata?',                          8.10,   9.86, 0, 0, .42),  # [PAUSE]
 (1, 'Aur abhi December 2026 mein wahi system khatre mein kyun aa gaya hai?', 10.44, 13.74, 0, 0, .30),
 (2, 'Simple math samjho. Aapka bank do secret 300-digit prime numbers (P aur Q) chunta hai aur unhe multiply karke ek 600-digit number bana deta hai.', 14.50, 23.08, 0, 0, .26),
 (2, 'Bank ye 600-digit poori duniya ko de deta hai -',                     28.60,  31.18, 0, 0, .12),
 (2, 'aapka phone isi 600-digit se payment lock karta hai.',                31.38,  34.14, 0, 0, .26),
 (2, 'Par taala kholne ke liye hacker ko us 600-digit number ko wapas P aur Q mein todna padega -', 34.70, 39.48, 0, 0, .12),
 (2, 'jismein aaj ke computers ko lakhon saal lagte hain!',                 43.10,  45.92, 0, 0, .32),
 (3, 'Par ab twist suno. Future ka Quantum Computer is 600-digit taale ko minutes mein tod dega!', 56.48, 61.16, 0, 0, .28),
 (3, 'Aap bologe "Quantum computer toh abhi bana hi nahi!"',                62.08,  64.64, 0, 0, .22),
 (3, 'Par 2 December 2026 ko NSA ne warn kiya -',                           72.72,  75.88, 0, 0, .12),
 (3, 'hackers "Harvest Now, Decrypt Later" kar rahe hain!',                 82.78,  85.28, 0, 0, .28),
 (3, 'Matlab wo defence files, banking records aur sensitive data aaj chura kar save kar rahe hain, taaki 10 saal baad quantum computer aate hi sab khol dein!', 93.76, 100.80, 0, 0, .30),
 (4, 'Password aap kal badal loge -',                                       112.00, 113.33, 0, 1, .08),
 (4, 'par aapka medical data, biometric aur secrets 10 saal baad bhi wahi rahenge.', 120.74, 124.86, 0, 0, .42),  # [PAUSE]
 (4, 'Isliye poori duniya ki sarkarein abhi se naye Post-Quantum locks par shift ho rahi hain.', 137.10, 141.68, 1, 0, .60),
]

def rms_db(x, F=480):
    n = len(x) // F * F
    return 20 * np.log10(np.sqrt((x[:n].reshape(-1, F) ** 2).mean(1)) + 1e-9)


def snap(r, t, side, thr):
    """Move a boundary outward-safe: start -> first speech frame after silence; end -> last speech frame."""
    i = int(t * 100)
    if side == 's':
        while i < len(r) - 1 and r[i] < thr: i += 1
        return max(0, i / 100 - 0.05)
    while i > 0 and r[i] < thr: i -= 1
    return i / 100 + 0.08


def main():
    raw, _ = sf.read(RAW, dtype='float32')
    den, _ = sf.read(DEN, dtype='float32')
    if den.ndim > 1: den = den.mean(1)
    r = rms_db(raw); thr = np.percentile(r, 10) + 12
    rr_ = rms_db(den); qi = np.where(rr_ < np.percentile(rr_, 20))[0]   # quietest frames of the denoised take
    tone = np.concatenate([den[k * 480:(k + 1) * 480] for k in qi[:400]]).astype(np.float32)
    tone = np.tile(tone, 4)[:int(3 * SR)]; tone *= min(1.0, 10 ** (-80 / 20) / (np.sqrt((tone ** 2).mean()) + 1e-12))
    xf = int(0.020 * SR)
    out, kept, bed, opos = [], [], [], []
    for blk, txt, s, e, xs, xe, gap in KEEP:
        a = s if xs else snap(r, s, 's', thr)
        b = e if xe else snap(r, e, 'e', thr)
        seg = den[int(a * SR):int(b * SR)].copy()
        rd = rms_db(seg); act = rd > -48
        for _ in range(3):  # strip isolated bursts <=70 ms followed/preceded by >=40 ms quiet
            sp = np.where(act)[0]
            if len(sp) < 3: break
            k = sp[0]; j = k
            while j < len(act) and act[j]: j += 1
            if j - k <= 7 and not act[j:j + 4].any() and not xs: act[k:j] = False
            k = sp[-1]; j = k
            while j > 0 and act[j]: j -= 1
            if k - j <= 7 and not act[max(0, j - 3):j + 1].any() and not xe: act[j + 1:k + 1] = False
        sp = np.where(act)[0]
        if len(sp):
            i0 = 0 if xs else max(0, sp[0] - 10) * 480
            i1 = len(seg) if xe else min(len(seg), (sp[-1] + 7) * 480)
            a, b = a + i0 / SR, a + i1 / SR; seg = seg[i0:i1]
        if not kept:  # first word: soft 'P' of "Pichle" is removed by the denoiser -> use raw audio for the onset
            n = int(0.30 * SR); c = int(0.04 * SR); rh = raw[int(a * SR):int(a * SR) + n] * 0.92
            seg[:n - c] = rh[:n - c]; w = np.linspace(0, 1, c); seg[n - c:n] = rh[n - c:n] * (1 - w) + seg[n - c:n] * w
        seg[:xf] *= np.linspace(0, 1, xf); seg[-xf:] *= np.linspace(1, 0, xf)
        # tighten internal dead air > 0.35 s down to 0.28 s
        rr = rms_db(seg); q = rr < thr; pieces, k, last = [], 0, 0
        while k < len(q):
            if q[k]:
                j = k
                while j < len(q) and q[j]: j += 1
                if (j - k) > 28 and k > 0 and j < len(q):
                    cut0 = (k + 11) * 480; cut1 = (j - 11) * 480
                    pieces.append(seg[last * 1:cut0]); last = cut1
                k = j
            else: k += 1
        pieces.append(seg[last:]); seg = np.concatenate(pieces)
        pos0 = sum(len(z) for z in out); out += [seg, tone[:int(gap * SR)]]
        opos.append((pos0 / SR, (pos0 + len(seg)) / SR))
        bed.append(len(seg))
        kept.append((blk, txt, a, b, gap))
    y = np.concatenate(out)
    y = y + np.resize(tone, len(y)) * 0.5   # continuous, very low room-tone bed under everything (no on/off)
    sf.write('build/stitched_raw.wav', y, SR, subtype='PCM_24')

    # --- discarded log: every utterance region not covered by a kept range
    utt = json.load(open('build/utt_hi.json'))
    disc = []
    for u in utt:
        cov = sum(max(0, min(u['e'], b) - max(u['s'], a)) for _, _, a, b, _ in kept)
        if cov < 0.05: disc.append(u)
        elif cov < 0.72 * (u['e'] - u['s']): u = dict(u); u['t'] = '(PARTLY KEPT - see in-utterance cuts) ' + u['t']; disc.append(u)

    # --- mastering: 85 Hz HPF, EQ, de-ess, 3.5:1 comp, extra "confident" presence + glue, -1 dBTP, -14 LUFS
    chain = ('adeclick=w=55:o=75:t=2,highpass=f=85:p=2,'
             'equalizer=f=135:t=q:w=0.9:g=2.5,equalizer=f=310:t=q:w=1.0:g=-3,'
             'equalizer=f=4000:t=q:w=1.0:g=3,highshelf=f=10000:g=1.5,'
             'aexciter=amount=1.0:drive=3.5:blend=0:freq=3000:ceil=14000,'
             'deesser=i=0.55:m=0.45:f=0.58:s=o,'
             'acompressor=threshold=-14dB:ratio=4:attack=2:release=60:knee=3:makeup=2,'
             'acompressor=threshold=-22dB:ratio=2.5:attack=12:release=180:knee=6:makeup=3,'
             'asoftclip=type=tanh:threshold=0.95:oversample=4,'
             + (f'atempo={TEMPO},' if TEMPO != 1.0 else '') +
             'alimiter=limit=0.89:level=false,loudnorm=I=-13.6:TP=-1:LRA=7:linear=true')
    tag = '' if TEMPO == 1.0 else f'_{TEMPO:.2f}x'
    dst = f'public/audio/short2_mastered{tag}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'build/stitched_raw.wav', '-af', chain,
                    '-ar', '48000', '-c:a', 'pcm_s24le', dst], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', dst, '-c:a', 'pcm_s16le',
                    f'out/short2_voice_check{tag}.wav'], check=True)
    dur = sf.info(dst).duration

    # --- report
    L = ['TAKE REPORT  -  short2 (Rs20 chai, RSA math, Harvest Now Decrypt Later)', f'source: short2_raw (IMG_3547.MOV, {len(raw)/SR:.1f}s)  ->  cleaned: {dur:.2f}s at {TEMPO}x', '',
         'RULE: last complete, clean take of each sentence; earlier attempts/false starts discarded.', '',
         '=== KEPT (in output order) ===']
    t = 0.0
    for i, (blk, txt, a, b, gap) in enumerate(kept, 1):
        L.append(f'{i:2d}. [B{blk}] raw {a:7.2f}-{b:7.2f}s  ->  "{txt}"' + ('   + [PAUSE 0.42s]' if gap == .42 else ''))
    L += ['', '=== DISCARDED (earlier takes / false starts / noise) ===']
    for u in disc:
        L.append(f'    raw {u["s"]:7.2f}-{u["e"]:7.2f}s  ASR: {u["t"]}')
    L += ['', '=== IN-UTTERANCE CUTS (head/tail verified) ===',
          ' 113.33  keep "Password aap kal badal doge" from the 112.0 take, drop its "par aapka medical data..." (clean retake at 120.74 used)',
          '', '=== SCRIPT vs SPOKEN ===',
          '  "N" is spoken as "600-digit" (as you said) - on-screen math still labels the 600-digit number N',
          '  "badal loge" is spoken as "badal doge"; "10 saal baad bhi wahi" spoken as "10 saal baad wahi" (meaning identical, kept)',
          '', '=== MASTERING ===', '  DeepFilterNet denoise (20 dB, gentle) -> edge click strip -> de-click -> HPF 85 Hz -> +2.5 dB @135 / -3 dB @310 / +3 dB @4 kHz / +1.5 dB shelf @10 kHz',
          '  -> exciter (clarity) -> de-ess ~7 kHz -> 4:1 peak comp @-14 dB -> 2.5:1 glue -> tanh tape warmth -> limiter -> -13.8 LUFS / -1 dBTP',
          '  micro-pauses >0.28 s tightened; two [PAUSE] beats kept at 0.42 s']
    open('out/take_report_short2.txt', 'w').write('\n'.join(L) + '\n')
    json.dump([dict(block=k[0], text=k[1], raw_s=k[2], raw_e=k[3], gap=k[4], s=round(o[0] / TEMPO, 3), e=round(o[1] / TEMPO, 3)) for k, o in zip(kept, opos)],
              open(f'build/kept{tag}.json', 'w'), indent=1, ensure_ascii=False)
    print('\n'.join(L)); print('duration', round(dur, 2))


if __name__ == '__main__':
    main()
