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
 (1, 'Pichle ek saal mein Microsoft 9% gira, Google 10.5% gira,',        0.00,   5.60, 0, 0, .14),
 (1, 'aur Meta sirf 6.6% badha.',                                         15.12,  17.22, 1, 0, .30),
 (1, 'Par usi saal mein CrowdStrike 105% (badha),',                       43.28,  46.10, 0, 0, .10),
 (1, 'Fortinet 126%,',                                                    49.48,  51.10, 0, 0, .10),
 (1, 'aur Palo Alto Networks 153% jump kar gaye!',                        58.40,  61.24, 0, 0, .45),  # [PAUSE]
 (1, 'Achanak smart money AI chhod kar cybersecurity par kyun toot pada?', 75.98, 79.82, 0, 0, .34),
 (2, '2 December 2026 ko US government aur NSA ne ek document release kiya —', 104.46, 109.66, 0, 0, .12),
 (2, 'aur sirf 24 din mein 15 cybersecurity companies ki value 24% bhaag gayi jabki NASDAQ neeche tha!', 169.84, 175.24, 0, 0, .30),
 (2, 'Usi hafte Elon Musk ne warn kiya: "Purane encryption locks ab safe nahi hain."', 176.34, 180.56, 0, 0, .28),
 (2, 'Aur Indian government ne India ke banks aur companies ko alert bhej diya!', 182.74, 186.78, 0, 0, .34),
 (3, 'Reason? Quantum computers + Frontier AI.',                         191.41, 193.46, 0, 0, .30),
 (3, 'Aaj aapka UPI, net banking, WhatsApp aur Bitcoin jin math locks par chalte hain,', 199.86, 204.30, 0, 1, .10),
 (3, 'unhe future ke quantum computers minutes mein tod denge!',          221.00, 223.68, 0, 0, .30),
 (3, 'Isliye hackers aaj "Harvest Now, Decrypt Later" khel rahe hain —',  224.52, 227.98, 0, 0, .16),
 (3, 'aaj locked data churao, 10 saal baad quantum computer se khol lo!', 244.04, 246.94, 0, 0, .34),
 (4, 'Ab duniya ke har bank aur company ko apna poora lock system badalna padega —', 249.46, 253.24, 0, 0, .14),
 (4, 'aur jab har company ko upgrade karna pade, toh sabse bada paisa cybersecurity companies banati hain.', 253.60, 258.52, 0, 0, .45),  # [PAUSE]
 (4, 'AI jitna powerful hoga,',                                           262.30, 263.81, 0, 1, .10),
 (4, 'us AI se bachane wale locks ka business usse bhi bada hoga.',       268.93, 271.92, 1, 0, .60),
]

GT = """Pichle ek saal mein Microsoft 9% gira, Google 10.5% gira, aur Meta sirf 6.6% badha.
Par usi saal mein CrowdStrike 105%, Fortinet 126%, aur Palo Alto Networks 153% jump kar gaye!
Achanak smart money AI chhod kar cybersecurity par kyun toot pada?
2 December 2026 ko US government aur NSA ne ek document release kiya — aur sirf 24 din mein 15 cybersecurity companies ki value 24% bhaag gayi jabki NASDAQ neeche tha!
Usi hafte Elon Musk ne warn kiya: "Purane encryption locks ab safe nahi hain."
Aur Indian government (CERT-In) ne India ke banks aur companies ko alert bhej diya!
Reason? Quantum computers + Frontier AI.
Aaj aapka UPI, net banking, WhatsApp aur Bitcoin jin math locks (RSA aur Elliptic Curve) par chalte hain, unhe future ke quantum computers minutes mein tod denge!
Isliye hackers aaj "Harvest Now, Decrypt Later" khel rahe hain — aaj locked data churao, 10 saal baad quantum computer se khol lo!
Ab duniya ke har bank aur company ko apna poora lock system badalna padega — aur jab har company ko upgrade karna pade, toh sabse bada paisa cybersecurity companies banati hain.
AI jitna powerful hoga, us AI se bachane wale locks ka business usse bhi bada hoga.""".split('\n')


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
                if (j - k) > 35 and k > 0 and j < len(q):
                    cut0 = (k + 14) * 480; cut1 = (j - 14) * 480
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
             'equalizer=f=220:t=q:w=1.2:g=0.8,'
             'equalizer=f=140:t=q:w=0.9:g=2,equalizer=f=300:t=q:w=1.1:g=-2.5,'
             'equalizer=f=4200:t=q:w=1.0:g=3,highshelf=f=11000:g=1.8,'
             'aexciter=amount=1.2:drive=4:blend=0:freq=3200:ceil=14000,'
             'deesser=i=0.55:m=0.45:f=0.6:s=o,'
             'acompressor=threshold=-22dB:ratio=3.5:attack=4:release=100:knee=4:makeup=3.5,'
             'acompressor=threshold=-14dB:ratio=2:attack=10:release=160:makeup=1,'
             + (f'atempo={TEMPO},' if TEMPO != 1.0 else '') +
             'alimiter=limit=0.89:level=false,loudnorm=I=-14.4:TP=-1:LRA=7:linear=true')
    tag = '' if TEMPO == 1.0 else f'_{TEMPO:.2f}x'
    dst = f'public/audio/short1_mastered{tag}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'build/stitched_raw.wav', '-af', chain,
                    '-ar', '48000', '-c:a', 'pcm_s24le', dst], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', dst, '-c:a', 'pcm_s16le',
                    f'out/cleaned_voice_preview{tag}.wav'], check=True)
    dur = sf.info(dst).duration

    # --- report
    L = ['TAKE REPORT  -  short1 (cybersecurity)', f'source: raw_voice (IMG_3543.MOV, {len(raw)/SR:.1f}s)  ->  cleaned: {dur:.2f}s at {TEMPO}x', '',
         'RULE: last complete, clean take of each sentence; earlier attempts/false starts discarded.', '',
         '=== KEPT (in output order) ===']
    t = 0.0
    for i, (blk, txt, a, b, gap) in enumerate(kept, 1):
        L.append(f'{i:2d}. [B{blk}] raw {a:7.2f}-{b:7.2f}s  ->  "{txt}"' + ('   + [PAUSE 0.45s]' if gap == .45 else ''))
    L += ['', '=== DISCARDED (earlier takes / false starts / noise) ===']
    for u in disc:
        L.append(f'    raw {u["s"]:7.2f}-{u["e"]:7.2f}s  ASR: {u["t"]}')
    L += ['', '=== IN-UTTERANCE CUTS (head/tail verified) ===',
          '  15.12  drop "aur Meta sirf 6%" (stumble) + breath + lip click + half-word false start, keep retake "aur Meta sirf 6.6% badha"',
          '  46.10  keep "...CrowdStrike 105% badha", drop broken "Fortinet 1-2.."',
          '  51.10  keep "Fortinet 126%", drop "aur Palo Alto Network 1.." (later clean take used)',
          ' 204.30  keep "...math locks par chalte hain", drop the stumbled "unhe future ke.." (clean retake at 221.00)',
          ' 263.83  keep "AI jitna powerful hoga", drop stumbled "us AI se ... locks ka business ho.." (clean retake at 268.50)',
          '', '=== SCRIPT vs SPOKEN (not in audio, will appear as on-screen text only) ===',
          '  "(CERT-In)"  - not spoken; shown on screen in the CERT-In alert card',
          '  "(RSA aur Elliptic Curve)" - not spoken; shown on the padlocks (RSA / y^2 = x^3 + 7)',
          '  "CrowdStrike 105%" is spoken as "CrowdStrike 105% badha" (natural, kept)',
          '', '=== MASTERING ===', '  DeepFilterNet denoise (20 dB, gentle; raw onset kept for first word) -> edge click/smack strip -> de-click -> HPF 85 Hz -> +2 dB @140 / -2.5 dB @300 / +3 dB @4.2 kHz -> de-ess',
          '  -> warmth +0.8 dB @220, air shelf, harmonic exciter (clarity) -> 3.5:1 comp + 2:1 glue (confident, forward voice) -> limiter -> loudnorm -14 LUFS / -1 dBTP']
    open('out/take_report.txt', 'w').write('\n'.join(L) + '\n')
    json.dump([dict(block=k[0], text=k[1], raw_s=k[2], raw_e=k[3], gap=k[4], s=round(o[0] / TEMPO, 3), e=round(o[1] / TEMPO, 3)) for k, o in zip(kept, opos)],
              open(f'build/kept{tag}.json', 'w'), indent=1, ensure_ascii=False)
    print('\n'.join(L)); print('duration', round(dur, 2))


if __name__ == '__main__':
    main()
