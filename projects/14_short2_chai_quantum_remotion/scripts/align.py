import json, re, numpy as np, soundfile as sf
SPOKEN = [
 "Jab aap ₹20 ki chai ke liye UPI scan karte ho, toh aapka bank data open internet se jaata hai —",
 "phir bhi hacker use chura kyun nahi paata?",
 "Aur abhi December 2026 mein wahi system khatre mein kyun aa gaya hai?",
 "Simple math samjho. Aapka bank do secret 300-digit prime numbers P aur Q chunta hai aur unhe multiply karke 600-digit number bana deta hai.",
 "Bank ye 600-digit poori duniya ko de deta hai —",
 "aapka phone isi 600-digit se payment lock karta hai.",
 "Par taala kholne ke liye hacker ko us 600-digit number ko wapas P aur Q mein todna padega —",
 "jismein aaj ke computers ko lakhon saal lagte hain!",
 "Par ab twist suno. Future ka Quantum Computer is 600-digit taale ko minutes mein tod dega!",
 "Aap bologe \"Quantum computer toh abhi bana hi nahi!\"",
 "Par 2 December 2026 ko NSA ne warn kiya —",
 "hackers \"Harvest Now, Decrypt Later\" kar rahe hain!",
 "Matlab wo defence files, banking records aur sensitive data aaj chura kar save kar rahe hain, taaki 10 saal baad quantum computer aate hi sab khol dein!",
 "Password aap kal badal doge —",
 "par aapka medical data, biometric aur secrets 10 saal baad wahi rahenge.",
 "Isliye poori duniya ki sarkarein abhi se naye Post-Quantum locks par shift ho rahi hain.",
]
NUM = {'₹20':4,'2026':5,'300-digit':5,'600-digit':5,'2':1,'10':1,'UPI':3,'NSA':3,'P':1,'Q':1,'Post-Quantum':4}
def syl(w):
    c = re.sub(r'[^\w%.+₹-]', '', w)
    if c in NUM: return NUM[c]
    return max(1, len(re.findall(r'[aeiouy]+', c.lower())))
K = json.load(open('build/kept_1.10x.json'))
x, sr = sf.read('public/audio/short2_mastered_1.10x.wav', dtype='float32')
if x.ndim > 1: x = x.mean(1)
F = sr // 100; r = 20 * np.log10(np.sqrt((x[:len(x)//F*F].reshape(-1, F) ** 2).mean(1)) + 1e-9)
words = []
for i, (k, txt) in enumerate(zip(K, SPOKEN)):
    i0, i1 = int(k['s'] * 100), int(k['e'] * 100); v = r[i0:i1] > -38
    cum = np.cumsum(v)
    toks = txt.replace(' —', '').split(); wts = np.array([syl(t) for t in toks], float)
    edges = np.concatenate([[0], np.cumsum(wts)]) / wts.sum() * cum[-1]
    def at(q):
        j = int(np.searchsorted(cum, max(1, q))); return (i0 + min(j, len(v) - 1)) / 100
    for t, a, b in zip(toks, edges[:-1], edges[1:]):
        words.append(dict(w=t, s=round(at(a), 3), e=round(at(b), 3), line=i))
D = len(x) / sr
tl = dict(fps=30, duration=round(D, 3), audio='audio/short2_mastered_1.10x.wav',
          lines=[dict(i=i, block=k['block'], text=t, s=k['s'], e=k['e'], pauseAfter=k['gap'] == .42) for i, (k, t) in enumerate(zip(K, SPOKEN))], words=words)
json.dump(tl, open('src/data/short2_timeline.json', 'w'), indent=1, ensure_ascii=False)
for l in tl['lines']:
    print(l['i'], ' '.join(f"{w['w']}@{w['s']:.2f}" for w in words if w['line']==l['i']))
print('dur', D, 'words', len(words))
