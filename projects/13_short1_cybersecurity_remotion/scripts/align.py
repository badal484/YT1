"""Word timings for the 1.10x master: words spread over VOICED frames of each kept line, weighted by spoken syllables."""
import json, re, numpy as np, soundfile as sf
SPOKEN = [
 "Pichle ek saal mein Microsoft 9% gira, Google 10.5% gira,",
 "aur Meta sirf 6.6% badha.",
 "Par usi saal mein CrowdStrike 105% badha,",
 "Fortinet 126%,",
 "aur Palo Alto Networks 153% jump kar gaye!",
 "Achanak smart money AI chhod kar cybersecurity par kyun toot pada?",
 "December 2, 2026 ko US government aur NSA ne ek document release kiya —",
 "aur sirf 24 din mein 15 cybersecurity companies ki value 24% bhaag gayi jabki NASDAQ neeche tha!",
 "Usi hafte Elon Musk ne warn kiya: \"Purane encryption locks ab safe nahi hain.\"",
 "Aur Indian government ne India ke banks aur companies ko alert bhej diya!",
 "Reason? Quantum computers + Frontier AI.",
 "Aaj aapka UPI, net banking, WhatsApp aur Bitcoin jin math locks par chalte hain,",
 "unhe future ke quantum computers minutes mein tod denge!",
 "Isliye hackers aaj \"Harvest Now, Decrypt Later\" khel rahe hain —",
 "aaj locked data churao, 10 saal baad quantum computer se khol lo!",
 "Ab duniya ke har bank aur company ko apna poora lock system badalna padega —",
 "aur jab har company ko upgrade karna pade, toh sabse bada paisa cybersecurity companies banati hain.",
 "AI jitna powerful hoga,",
 "us AI se bachane wale locks ka business usse bhi bada hoga.",
]
NUM = {'9%':4,'10.5%':6,'6.6%':6,'105%':7,'126%':8,'153%':8,'2':1,'2026':5,'24':3,'15':2,'24%':5,'10':1,'AI':2,'NSA':3,'US':2,'UPI':3,'NASDAQ':3,'+':1}
def syl(w):
    c = re.sub(r'[^\w%.+]', '', w)
    if c in NUM: return NUM[c]
    return max(1, len(re.findall(r'[aeiouy]+', c.lower())))
K = json.load(open('build/kept_1.10x.json'))
x, sr = sf.read('public/audio/short1_mastered_1.10x.wav', dtype='float32')
if x.ndim > 1: x = x.mean(1)
F = sr // 100; r = 20 * np.log10(np.sqrt((x[:len(x)//F*F].reshape(-1, F) ** 2).mean(1)) + 1e-9)
words = []
for i, (k, txt) in enumerate(zip(K, SPOKEN)):
    i0, i1 = int(k['s'] * 100), int(k['e'] * 100); v = r[i0:i1] > -38
    vt = np.where(v)[0]; cum = np.cumsum(v)            # voiced-time clock
    toks = txt.replace(' —', '').split(); wts = np.array([syl(t) for t in toks], float)
    edges = np.concatenate([[0], np.cumsum(wts)]) / wts.sum() * cum[-1]
    def at(q):  # voiced-clock -> real time
        j = int(np.searchsorted(cum, max(1, q))); return (i0 + min(j, len(v) - 1)) / 100
    for t, a, b in zip(toks, edges[:-1], edges[1:]):
        words.append(dict(w=t, s=round(at(a), 3), e=round(at(b), 3), line=i))
D = len(x) / sr
tl = dict(fps=30, duration=round(D, 3), audio='audio/short1_mastered_1.10x.wav',
          lines=[dict(i=i, block=k['block'], text=t, s=k['s'], e=k['e'], pauseAfter=k['gap'] == .45) for i, (k, t) in enumerate(zip(K, SPOKEN))],
          words=words)
json.dump(tl, open('src/data/short1_timeline.json', 'w'), indent=1, ensure_ascii=False)
for w in words:
    if re.search(r'\d|NSA|Elon|CERT|UPI|Bitcoin|Quantum|Harvest|locks|bada', w['w']): print(f"{w['s']:6.2f}-{w['e']:6.2f} {w['w']}")
print('dur', D, 'words', len(words))
