import os
# Phase 0: pick last clean take of every sentence from the 16 takes, stitch into narration segments, master, report.
import numpy as np, soundfile as sf, subprocess, json, os
SR=48000
# (take, start, end, text, gap_after)   gap: .28 = in-sentence/short, .40 = sentence end, .55 = paragraph
K={
'seg_01':[('3585',1.58,6.15,'Duniya mein is waqt ek aisi cheez chal rahi hai jo history mein pehle kabhi nahi hui.',.40),
          ('3585',8.34,14.22,'Har taraf aise level ke cyber attacks ho rahe hain jinhe dekh kar poori duniya ke banks aur governments hil gaye hain.',0)],
'seg_02':[('3589',2.82,5.84,'Aur is ek darr ne America ke stock market mein',.06),
          ('3589',7.32,9.48,'seedha shockwave bhej diya!',.60),
          ('3589',12.14,18.38,'Zara ye numbers dekho. Meta, Amazon, Microsoft aur Google — ye chaar companies poori duniya mein AI ka sabse bada chehra hain.',.30),
          ('3589',42.24,46.14,'Par pichle ek saal mein ye mushkil se 10–12% se zyada nahi hili.',.35),
          ('3589',58.22,66.40,'Meta sirf lagbhag 6.6% upar. Microsoft 9% neeche. Amazon 12% upar. Aur Google lagbhag 10.5% neeche!',.60),
          ('3589',75.30,80.08,'Par ab in teen companies ko dekho — jinka naam humne shayad kabhi dhyan se suna bhi nahi hoga.',.25),
          ('3589',80.48,84.60,'Palo Alto Networks, Fortinet aur CrowdStrike.',.25),
          ('3589',85.32,87.10,'Teeno cybersecurity companies hain —',.20),
          ('3589',91.92,96.90,'aur pichle ek saal mein ye 106% se lekar 153% tak bhaag gayi hain!',0)],
'seg_03':[('3591',4.20,9.36,'2 December 2026 ko America ki sarkar ne ek document publish kiya —',.28),
          ('3591',11.48,14.02,'aur us ek document ne poore market ko hila diya.',.40),
          ('3591',23.14,27.92,'Sirf 24 din ke andar, jab poora NASDAQ-100 lagbhag 2.5% neeche gir raha tha,',.28),
          ('3591',33.04,38.20,'in 15 cybersecurity companies ki value achanak lagbhag 24% upar bhaag gayi!',.55),
          ('3591',46.60,50.02,'Usi waqt Germany ki cyber agency ne urgent warning jaari kar di.',.35),
          ('3591',50.28,54.74,'Elon Musk ne X par warn kiya ki purane encryption protocols ab safe nahi hain.',.35),
          ('3591',70.56,73.22,'Aur European Union ki leadership ne khul kar bol diya —',0)],
'seg_04':[('3592',5.36,13.88,'Aur 7 December 2026 ke aas-paas Indian government aur CERT-In ne bhi India ke banks, companies aur sarkari offices ko seedha alert bhej diya!',.55),
          ('3592',15.50,17.64,'Yaar, ye koi door ki foreign news nahi hai —',.25),
          ('3592',17.98,23.88,'is darr ki wajah se aapka WhatsApp, UPI, Aadhaar, bank account aur Bitcoin — sab par khatra mandra raha hai.',.40),
          ('3592',27.64,29.38,'India mein hi dekho abhi kya hua —',0)],
'seg_05':[('3593',2.14,3.92,'Toh agar aap ek entrepreneur ho,',.08),
          ('3593',4.38,5.18,'tech mein ho,',.08),
          ('3593',5.46,7.40,'ya stock market mein invest karte ho —',.12),
          ('3593',7.68,10.18,'toh ye agle 8 minute aapki aankhein khol denge.',.55),
          ('3593',14.68,20.40,'Aakhir ek sarkari document ki kuch lines ne cybersecurity stocks ko aasmaan par kaise pahuncha diya?',.30),
          ('3593',20.88,24.00,'Duniya bhar ki sarkarein achanak itni ghabrayi hui kyun hain?',.30),
          ('3593',24.44,25.54,'Aur sabse zaroori —',.12),
          ('3593',26.14,30.16,'is poore crisis se hum Indians ke liye kaunsa billion-dollar mauka nikal raha hai?',.60),
          ('3593',35.88,38.44,'Chalo, bilkul simple tareeke se shuruat se samajhte hain —',.12),
          ('3593',38.86,41.00,'aur iske liye aapko koi coder nahi ban\'na,',.10),
          ('3593',41.38,43.70,'bas apni roz ki ₹20 ki chai yaad karo.',.60),
          ('3593',59.62,63.18,'Jab aap nukkad par QR code scan karke ₹20 UPI karte ho,',.10),
          ('3593',68.72,73.48,'toh us ek second mein aapka phone aapke paise ki saari details khule internet par bhej deta hai.',.30),
          ('3593',86.34,89.88,'Wo data phone se nikal kar Wi-Fi router ya network tower,',.08),
          ('3593',90.00,91.04,'wahan se cables,',.08),
          ('3593',91.20,94.78,'aur seedha chaiwale ke bank tak jaata hai.',.55),
          ('3593',109.80,113.14,'Toh seedha sawaal hai — raste mein itni saari wires aur servers hain,',.12),
          ('3593',113.26,118.46,'koi bhi smart hacker beech mein baith kar wo message padh sakta hai aur aapka paisa uda sakta hai, hai na?',.55),
          ('3593',121.20,127.20,'Phir wo uda kyun nahi paata? Kyunki aapka phone aur aapka bank us message par ek aisa secret taala laga dete hain,',.08),
          ('3593',129.62,132.20,'jise sirf aur sirf aapka bank hi khol sakta hai.',.60),
          ('3594',15.70,20.50,'Ise aise imagine karo. Maan lo aapke bank ne poori duniya mein karodon khule hue taale baant diye hain.',.30),
          ('3594',20.98,24.36,'Koi bhi ek taala utha kar kisi bhi box par band kar sakta hai —',.25),
          ('3594',25.50,27.88,'par un sabhi taalon ki chaabi sirf bank ke paas hai.',.50),
          ('3595',6.16,10.10,'Toh jab aap ₹20 bhejte ho, aapka phone payment ko ek box mein daalta hai,',.22),
          ('3595',20.66,24.30,'bank ka wo khula taala lagakar CLICK band kar deta hai, aur bhej deta hai.',.35),
          ('3595',36.92,41.24,'Ab agar raste mein koi chor wo box chura bhi le, toh bhi wo use khol nahi payega!',.55),
          ('3595',51.02,54.22,'Par internet ki wires ke andar koi lohe ka taala toh hota nahi —',.22),
          ('3595',58.04,59.28,'phir ye hota kaise hai?',.50),
          ('3595',67.94,73.46,'Math ki wajah se. Aur sach bolun, kaash school mein kisi ne humein math aise padhaya hota! Ab dhyan se sunna.',.45),
          ('3595',81.62,87.72,'Math mein kuch ajeeb se sawaal hote hain — jinhe ek taraf se solve karna bachchon ka khel hai, par ulta solve karna lagbhag namumkin!',.50),
          ('3596',0.82,4.26,'Example dekho. Maan lo aap do bahut bade prime numbers lete ho —',.15),
          ('3596',4.48,5.28,'P aur Q,',.15),
          ('3596',5.76,7.46,'dono 300 digits lambe!',.35),
          ('3596',7.78,12.14,'Aaj ka koi bhi normal computer 1 second mein in dono ko multiply kar dega,',.18),
          ('3596',12.26,13.74,'aur aapko answer de dega:',.18),
          ('3596',14.26,17.56,'N = P × Q — ek giant 600-digit ka number.',.50),
          ('3596',38.66,41.60,'Par ab usi computer ko sirf wo answer N do aur bolo —',.22),
          ('3597',1.26,6.16,'"Chal, wapas dhoondh kar bata kin do numbers P aur Q ko multiply karke ye bana tha" —',.22),
          ('3597',11.08,15.34,'toh aaj ke sabse tez supercomputer ko bhi lakhon saal lag jayenge!',.55),
          ('3598',20.94,27.82,'Yahi exact math aapke UPI ke peeche chalti hai! Aapka bank chupke se do bade prime numbers P aur Q chunta hai.',.25),
          ('3598',27.96,29.52,'Ye uski secret chaabi hai —',.20),
          ('3598',33.82,35.42,'bank ye kisi ko nahi batata,',.15),
          ('3598',35.56,37.90,'na aapko, na chaiwale ko, kisi ko nahi!',.40),
          ('3598',44.68,47.30,'Phir bank dono ko multiply karke N bana leta hai',.12),
          ('3598',47.42,49.56,'aur wo N poori duniya ko de deta hai.',.30),
          ('3598',55.82,57.80,'Yahi N hai wo khula taala!',.50),
          ('3598',75.86,82.64,'Aapka phone isi N se aapka payment lock karta hai. Par twist ye hai ki N sirf payment ko lock kar sakta hai, unlock nahi!',.25),
          ('3598',83.20,88.94,'Unlock karne ke liye jo special number chahiye, wo sirf tab nikalta hai jab aapko asli P aur Q pata hon.',.30),
          ('3598',95.94,99.66,'Aur wo sirf bank ke paas hain — toh bank ek second mein payment khol leta hai.',.50),
          ('3598',101.80,107.30,'Ab agar koi hacker raste mein box pakad bhi le — uske paas box hai, uske paas public N bhi hai,',.12),
          ('3598',107.44,109.20,'par N se taala khulega nahi!',.20),
          ('3598',109.38,112.52,'Kholne ke liye use N ko tod kar P aur Q nikaalna padega —',.12),
          ('3598',112.64,114.28,'jismein lakhon saal lag jayenge!',.55),
          ('3598',119.20,121.48,'Ek second socho ye kitni kamaal ki cheez hai:',.20),
          ('3598',137.54,141.20,'aap ek aise chaiwale ko paisa bhej dete ho jisse aap kabhi mile nahi,',.18),
          ('3598',155.60,158.12,'ek aise bank ke through jahan aap kabhi gaye nahi,',.20),
          ('3598',158.62,161.68,'bina koi password share kiye! Taala poori duniya ke paas tha,',.12),
          ('3598',161.80,163.98,'par chaabi kabhi bank se bahar nikli hi nahi!',.50),
          ('3598',165.40,167.50,'Ise kehte hain RSA Algorithm —',.20),
          ('3598',174.90,179.22,'aur yahi aapke UPI, net banking, Aadhaar aur debit card chip ko safe rakhta hai.',.60),
          ('3601',4.12,8.90,'Par RSA akela taala nahi hai. Doosra taala hai Elliptic Curve Cryptography —',.22),
          ('3601',21.46,24.54,'aur trust me, is poori kahani ki sabse khoobsurat cheez yahi hai!',.50),
          ('3601',25.56,28.32,'Ye shuru hota hai ek simple si math ki curve se:',.20),
          ('3601',28.58,30.94,'y² = x³ + 7.',.40),
          ('3601',33.98,38.88,'Bitcoin exact isi equation par chalta hai, aur isi wajah se Bitcoin ko todna itna mushkil hai.',.50),
          ('3601',69.62,73.22,'Is curve par sab ek starting point maan lete hain — chalo use G bolte hain.',.35),
          ('3602',2.12,3.74,'Ab game dekho kitna simple hai:',.20),
          ('3602',6.58,11.34,'aap G ko chhooti hui ek seedhi line khichte ho, wo curve par ek aur jagah takrati hai.',.15),
          ('3602',11.46,13.46,'Us point ko neeche flip kar do —',.12),
          ('3602',13.68,17.66,'ye ho gaya 1 Jump. Phir G aur us naye point se line khicho,',.12),
          ('3602',17.80,18.92,'wo phir takrayegi,',.12),
          ('3602',19.04,21.60,'use phir flip kar do — ye ho gaya 2 Jumps.',.30),
          ('3602',23.80,26.16,'Aur aise aap jitni baar chaaho jump maarte jao!',.55),
          ('3602',43.48,47.96,'Ab asli jaadu dekho: aapne chupke se kitni jumps maari, wo aapki secret chaabi hai.',.25),
          ('3602',55.44,58.26,'Aur aap aakhir mein jis point par ruke, wo hai khula taala!',.50),
          ('3602',60.42,66.90,'Ab kisi ko bhi aapka account kholne ke liye sirf landing point dekh kar ye guess karna padega ki aapne kitni jumps maari thi —',.18),
          ('3602',70.40,76.90,'aur ismein aaj ke computers ko arabon saal lag jayenge! Exact isi tarike se Bitcoin aur aapka WhatsApp safe rehta hai.',.60),
          ('3602',83.50,91.18,'Toh ab aap samajh gaye na? Aapka UPI, net banking, WhatsApp, Aadhaar, debit card, har shopping website — sab sirf ek bharose par tike hain:',.15),
          ('3602',112.60,115.48,'ki koi hacker in math tricks ko jaldi solve nahi kar payega.',.55),
          ('3602',118.68,121.86,'Par pichle 30 saal se scientists ko ek kadwa sach pata tha —',.18),
          ('3602',122.08,124.42,'jis din ek bada Quantum Computer ban gaya,',.12),
          ('3602',124.62,128.20,'wo in dono math taalon ko badi aasaani se ulta solve kar dega,',.12),
          ('3602',128.54,130.90,'aur ye saare taale bina chaabi ke khul jayenge!',.55),
          ('3602',133.16,137.18,'Ab aap poochoge — "Toh kya AI ki wajah se ye math solve karna aasan ho gaya?"',.40),
          ('3602',139.68,142.98,'Ruko — us AI wale twist par abhi ek minute mein aate hain.',.55),
          ('3603',1.44,5.92,'Kyunki usse pehle ek aur darawna sach hai. Bada quantum computer toh abhi bana hi nahi hai!',.25),
          ('3603',6.56,10.04,'Par problem ye hai ki hackers ko wo computer AAJ chahiye hi nahi!',.28),
          ('3603',14.30,19.14,'Wo aaj saara locked data chura kar save kar sakte hain, aur 10 saal baad jab wo computer ban jayega,',.12),
          ('3603',19.32,20.54,'tab aaram se khol lenge!',.55),
          ('3603',28.30,35.45,'Imagine karo — agar kuch hackers ya dushman desh aaj India ke Defence Ministry se nikalne wala encrypted data chupchaap record kar rahe hain.',.30),
          ('3603',43.06,46.12,'Aaj unke liye wo sab kachra hai — ek shabd samajh nahi aayega...',.30),
          ('3603',46.28,47.54,'par sirf AAJ ke liye.',.30),
          ('3603',47.74,50.36,'Wo har ek byte save karke intezaar karenge.',.45),
          ('3603',50.74,55.46,'Aur 10 saal baad, jab bada quantum computer ready hoga, wo saari purani recordings khol denge!',.25),
          ('3603',55.60,58.50,'Unhe humare spies ke naam, weapons ke blueprints,',.20),
          ('3603',64.18,68.42,'aur wo har secret mil jayega jo 10 saal baad bhi desh ke khilaaf use ho sakta hai!',.60),
          ('3604',1.92,11.38,'Ye koi Hollywood script nahi hai. 2 December 2026 ko khud NSA ne bola ki adversaries aaj hi encrypted data collect kar rahe hain taaki future mein decrypt kar sakein!',.30),
          ('3604',11.84,13.28,'Experts ise kehte hain',.15),
          ('3605',0.98,2.60,'"Harvest Now, Decrypt Later."',.60),
          ('3605',18.46,25.74,'2015 mein hackers ne America ke government systems se 2.15 crore logon ki security files aur 56 lakh fingerprints chura liye the!',.35),
          ('3605',26.20,29.10,'Socho — aap password badal sakte ho, apne fingerprints nahi!',.35),
          ('3605',33.24,38.48,'Aur India mein bhi 2020 se 2022 ke beech aisi hi khabrein saamne aayi thi —',0)],
'seg_06':[('3605',56.42,61.82,'Isi darr ki wajah se, duniya bhar ki sarkaron ne dheere-dheere ek aur bhi khatarnak taale par shift hona shuru kiya —',.15),
          ('3605',65.64,66.96,'jise kehte hain Lattices.',.50),
          ('3606',10.88,14.56,'Simple words mein samjho: ek giant points ka jaal imagine karo — 3D mein nahi,',.12),
          ('3606',14.70,15.94,'hundreds of dimensions mein!',.30),
          ('3606',16.20,19.25,'Us jaal ke andar ek chhupa hua dot dhoondhna itna mushkil tha ki',.10),
          ('3606',24.71,28.30,'maana jaata tha Quantum Computer bhi ise nahi tod payega.',.30),
          ('3606',40.56,45.92,'Ye waada tha! Toh duniya bhar ke banks aur governments ne karodon kharch karke dheere-dheere apne purane taale',.10),
          ('3606',50.84,53.32,'in naye Lattice taalon mein badalne shuru kar diye.',.60),
          ('3606',54.12,55.98,'Par phir aaya November 2026.',.45),
          ('3606',56.80,60.40,'Claude banane wali AI company Anthropic ne ek research paper publish kiya —',.15),
          ('3606',67.10,74.64,'jismein dikhaya ki unke AI models ne aise theoretical tareeke dhoondh nikale hain jinse future ka quantum computer Lattice taalon par bhi attack kar sakta hai!',.55),
          ('3607',5.40,7.28,'Ab ek honest fact check zaroori hai:',.22),
          ('3607',7.62,10.84,'kai logon ko laga ki Claude aaj hi ye saare taale tod sakta hai —',.15),
          ('3607',10.98,11.72,'ye galat hai.',.30),
          ('3607',16.36,21.98,'Khud Anthropic ne saaf likha ki is research se aaj ke real-world security systems ko koi practical khatra nahi hai.',.30),
          ('3607',33.22,38.92,'Par unhone ishaara de diya ki ye naye structured Lattice taale bhi bahut lambe time tak safe nahi rahenge!',.55),
          ('3607',55.02,58.40,'Toh poori picture jodo — ek taraf hackers roz data jama kar rahe hain,',.15),
          ('3607',62.92,65.40,'doosri taraf AI models har mahine aur tez ho rahe hain,',.18),
          ('3607',65.56,69.06,'aur duniya ke sabse bade tech leaders khud kya bol rahe hain, zara suno —',0)],
'seg_07':[('3609',16.40,20.38,'Yahi wajah hai ki jaise hi Wall Street khula, cybersecurity stocks phat pade!',.30),
          ('3609',25.98,29.56,'Kyunki agar duniya ke har ek bank, har government aur har system',.08),
          ('3609',29.72,31.22,'ko dobara lock karna padega,',.15),
          ('3609',31.46,33.91,'toh jo companies ye naye locks banati hain,',.12),
          ('3609',36.34,38.44,'wo aage chalkar beintehaa paisa banayengi!',.60),
          ('3609',39.06,41.90,'Ab asli sawaal — hum Indians ke liye ismein kya mauka hai?',.25),
          ('3609',42.14,43.80,'Teen baatein bilkul dhyaan se sunna.',.60),
          ('3610',1.94,4.92,'Pehli baat — agar aap stock market mein invest karte ho,',.15),
          ('3610',12.24,17.08,'toh cybersecurity companies par nazar zaroor rakhna, kyunki ab ye kisi company ke liye optional nahi,',.08),
          ('3610',17.34,18.78,'majboori ban chuki hai.',.60),
          ('3610',23.86,26.38,'Doosri baat — agar aap IT ya tech services mein ho,',.12),
          ('3610',26.50,28.78,'toh ye India ke liye 1999 ke',.05),
          ('3610',28.92,31.28,'Y2K jaisa naya mauka ban sakta hai!',.40),
          ('3610',49.92,53.94,'1999 mein purane computers saal ko sirf do digits mein save karte the.',.30),
          ('3610',67.00,70.16,'Kisi ko nahi pata tha 99 se 00 hone par kya hoga —',.12),
          ('3610',82.56,84.40,'banks aur flights crash hone ka darr tha.',.25),
          ('3610',86.72,89.12,'Karodon lines ka code line-by-line theek karna pada —',.15),
          ('3610',89.36,95.36,'kaam bada boring tha, par usi ek crisis ne TCS, Infosys aur Wipro ko billion-dollar global companies bana diya!',.30),
          ('3610',95.90,100.44,'Aaj Post-Quantum Migration India ke liye exact wahi mini-Y2K moment hai!',.60),
          ('3610',102.72,105.58,'Aur teesri baat — agar aap ek entrepreneur ya founder ho,',.12),
          ('3610',105.70,107.30,'toh ye bahut dhyaan se sunna.',.35),
          ('3610',130.80,139.45,'India ki cyber agency CERT-In ne India ke banks, companies aur sarkari offices ko bol diya hai ki apne system mein lage har ek purane taale ki',.05),
          ('3610',145.38,148.74,'list banao aur naye locks par shift hone ka plan ready karo.',.55),
          ('3611',9.26,13.50,'Aur sach bataun? Is desh ke kuch sabse bade banks khud is khatre ke saamne kamzor hain —',.15),
          ('3611',14.08,17.58,'main naam nahi lunga, aap thoda sa Google karoge toh turant mil jayega.',.50),
          ('3611',25.54,31.44,'Toh tech founders ke liye — in purane locks ko dhoondhna, map karna aur replace karna ek massive business opportunity ban sakti hai!',.25),
          ('3611',35.40,39.64,'America mein startups sirf yahi kaam karne ke liye abhi millions of dollars raise kar rahe hain.',.60),
          ('3611',43.14,47.76,'Mujhe lagta hai aane wale time mein Cryptography chupchaap market ka agla sabse bada sector banne wala hai —',.15),
          ('3611',57.18,61.46,'kyunki AI jitna tez aage badhega, duniya ko utne hi mazboot naye taale chahiye honge.',.60),
          ('3611',68.80,71.50,'Aur jaisa kaha jaata hai — jab duniya mein bada chaos aata hai,',.12),
          ('3611',71.78,73.02,'aam log usse darte hain,',.15),
          ('3611',82.16,86.32,'par smart investors aur founders usi chaos ko agle bade empire ki seedhi bana lete hain.',0)],

}
MISSING={}
ORDER=['seg_01','seg_02','seg_03','seg_04','seg_05','seg_06','seg_07']
cache={}
def take(t):
    if t not in cache: cache[t]=sf.read(f'build/df/IMG_{t}.wav',dtype='float32')[0]
    return cache[t]
def piece(t,a,b):
    x=take(t)[int(a*SR):int(b*SR)].copy(); f=int(.012*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    # tighten internal silences > 0.45 s down to 0.35 s
    F=SR//100; n=len(x)//F; r=20*np.log10(np.sqrt((x[:n*F].reshape(-1,F)**2).mean(1))+1e-9); q=r<-50; out=[]; k=0; last=0
    while k<n:
        if q[k]:
            j=k
            while j<n and q[j]: j+=1
            if j-k>45: m=k+17; out+=[x[last*F:m*F]]; last=j-18
            k=j
        else: k+=1
    out.append(x[last*F:]); return np.concatenate(out)
rng=np.random.default_rng(3); tone=(rng.normal(0,1,SR*2)*10**(-74/20)).astype(np.float32)
y=[];marks={};words=[];pos=0
for sg in ORDER:
    s0=pos
    for t,a,b,txt,g in K[sg]:
        p=piece(t,a,b); words.append(dict(seg=sg,take=t,raw_s=a,raw_e=b,s=round(pos/SR,3),e=round((pos+len(p))/SR,3),text=txt)); y.append(p); pos+=len(p)
        if g: z=np.resize(tone,int(g*SR)); y.append(z); pos+=len(z)
    marks[sg]=(s0,pos); z=np.resize(tone,int(1.0*SR)); y.append(z); pos+=len(z)   # 1 s pad between segments (cut off at split)
Y=np.concatenate(y); sf.write('build/stitched_long.wav',Y,SR,subtype='PCM_24')
SPEED=float(os.environ.get('SPEED','1.10'))   # user-approved 1.10x delivery (pitch-preserving)
if SPEED!=1.0:
    subprocess.run(['ffmpeg','-v','error','-y','-i','build/stitched_long.wav','-af',f'rubberband=tempo={SPEED}:pitch=1:transients=crisp:detector=compound:phase=laminar:window=standard:smoothing=off:formant=preserved:pitchq=quality:channels=together','-c:a','pcm_s24le','build/stitched_fast.wav'],check=True)
    os.replace('build/stitched_fast.wav','build/stitched_long.wav')
    marks={k:(int(round(a/SPEED)),int(round(b/SPEED))) for k,(a,b) in marks.items()}
    for w in words: w['s']=round(w['s']/SPEED,3); w['e']=round(w['e']/SPEED,3)
chain=('adeclick=w=55:o=75:t=2,highpass=f=80:p=2,'
 'equalizer=f=138:t=q:w=0.9:g=2.5,equalizer=f=300:t=q:w=1.0:g=-2.5,equalizer=f=4000:t=q:w=0.9:g=3,highshelf=f=10000:g=1.5,'
 'deesser=i=0.5:m=0.45:f=0.6:s=o,'
 'acompressor=threshold=-14dB:ratio=3.5:attack=2:release=60:knee=3:makeup=2,'
 'acompressor=threshold=-22dB:ratio=2.5:attack=12:release=180:knee=6:makeup=3.5,'
 'asoftclip=type=tanh:threshold=0.95:oversample=4')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/stitched_long.wav','-af',chain,'-ar','48000','-c:a','pcm_f32le','build/pre_long.wav'],check=True)
TARGET=float(os.environ.get('TARGET','-9.5'))
for it in range(3):
    src='build/pre_long.wav'
    r=subprocess.run(['ffmpeg','-hide_banner','-i',src if it==0 else 'build/mastered_long.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    I=float([x for x in r.splitlines() if x.strip().startswith('I:')][-1].split()[1])
    if it==0: g=TARGET-I
    else:
        if abs(I-TARGET)<0.25: break
        g+=TARGET-I
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.88:attack=1.5:release=80:level=false,aresample=48000','-c:a','pcm_s24le','build/mastered_long.wav'],check=True)
print('gain',round(g,2))
M,_=sf.read('build/mastered_long.wav',dtype='float32')
segs={}
for sg,(a,b) in marks.items():
    s=M[a:b]; sf.write(f'public/audio/{sg}.wav',s,SR,subtype='PCM_24'); segs[sg]=round(len(s)/SR,3)
subprocess.run(['ffmpeg','-v','error','-y','-i','public/audio/seg_01.wav','-c:a','pcm_s16le','out/seg_01_preview.wav'],check=True)
# timeline (per sentence, seg-relative)
tl={'segments':{},'missing':list(MISSING)}
for sg,(a,b) in marks.items():
    tl['segments'][sg]={'dur':segs[sg],'lines':[dict(s=round(w['s']-a/SR,3),e=round(w['e']-a/SR,3),text=w['text']) for w in words if w['seg']==sg]}
json.dump(tl,open('src/data/long_narration.json','w'),ensure_ascii=False,indent=1)
# report
utt={t:json.load(open(f'build/utt_IMG_{t}.json')) for t in sorted({w['take'] for w in words}|{'3608','3585'})}
L=['TAKE REPORT  -  Long documentary narration (16 takes: IMG_3585 … IMG_3608)','RULE: last complete, clean take of every sentence kept; earlier attempts / false starts / stumbles discarded.','']
def loud(p):
    r=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return [x.strip() for x in r.splitlines() if x.strip().startswith(('I:','Peak:'))][-2:]
for sg in ORDER:
    L.append(f'=== {sg.upper()}  ({segs[sg]:.1f} s)   {" ".join(loud(f"public/audio/{sg}.wav"))}')
    for i,w in enumerate([w for w in words if w['seg']==sg],1): L.append(f'  {i:3d}. IMG_{w["take"]} {w["raw_s"]:7.2f}-{w["raw_e"]:7.2f}  -> {w["s"]-marks[sg][0]/SR:7.2f}s  "{w["text"]}"')
    L.append('')
L.append('=== NOT FOUND IN THE UPLOADED TAKES (need recording / upload) ===')
for k,v in MISSING.items(): L.append(f'  {k}: {v}')
L+=['','=== DISCARDED (earlier takes, false starts, stumbles, noise) ===']
for t,us in utt.items():
    for u in us:
        cov=sum(max(0,min(u['e'],w['raw_e'])-max(u['s'],w['raw_s'])) for w in words if w['take']==t)
        if cov<0.6*(u['e']-u['s']) and len(u['t'])>3: L.append(f'  IMG_{t} {u["s"]:7.2f}-{u["e"]:7.2f}  ASR: {u["t"]}')
open('out/long_take_report.txt','w').write('\n'.join(L)); print('\n'.join(L[:3])); print(segs, 'total', round(sum(segs.values()),1))
