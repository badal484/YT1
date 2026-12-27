"""Trailer (16:9 + 9:16) cut from the final master. Every piece is a whole sentence; no host footage."""
import subprocess, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
V='/home/user/v15/'; M=V+'out/Encryption_Apocalypse_Long_1080p.mp4'; T=V+'build/trailer/'; SFX=V+'public/sfx/'
os.makedirs(T,exist_ok=True)
def sh(c): subprocess.run(c,shell=True,check=True)
# (start, end) in the final video
P=[(0.00,6.50),      # Gates: never seen in history
   (63.55,68.45),    # 106% se 153% tak
   (80.50,87.75),    # NSA document hila diya
   (123.15,128.95),  # WhatsApp, UPI, Aadhaar... sab par khatra
   (419.45,427.60),  # quantum computer: taale khul jayenge
   (439.50,448.95),  # hackers ko computer AAJ chahiye hi nahi
   (483.70,487.05),  # Harvest Now, Decrypt Later
   (586.25,598.55),  # Musk + Huang
   (697.25,705.40)]  # chaos -> empire
for i,(s,e) in enumerate(P):
    d=e-s
    if os.path.exists(f'{T}p{i}.mov'): continue
    fl='' if i==0 else 'fade=in:st=0:d=0.14:color=white,'
    sh(f"ffmpeg -v error -y -ss {s} -t {d:.2f} -i {M} -vf \"{fl}format=yuv420p\" -af \"afade=in:d=0.05,afade=out:st={d-0.08:.2f}:d=0.08\" -c:v libx264 -crf 16 -preset fast -r 30 -c:a pcm_s16le -ar 48000 -ac 2 {T}p{i}.mov")
# end card
D='/home/user/v14/build/thumb/'; F=lambda n,z: ImageFont.truetype(D+n+'.ttf',z)
bg=Image.open(V+'out/Long_Thumbnail_9.png').convert('RGB').filter(ImageFilter.GaussianBlur(14))
bg=Image.blend(bg,Image.new('RGB',bg.size,(4,4,7)),0.62); d=ImageDraw.Draw(bg)
def ct(y,s,f,fill,glow=None):
    global bg
    if glow:
        g=Image.new('RGBA',bg.size,(0,0,0,0)); ImageDraw.Draw(g).text((960,y),s,font=f,fill=glow,anchor='mm',stroke_width=14,stroke_fill=glow)
        bg=Image.alpha_composite(bg.convert('RGBA'),g.filter(ImageFilter.GaussianBlur(22))).convert('RGB')
    ImageDraw.Draw(bg).text((960,y),s,font=f,fill=fill,anchor='mm',stroke_width=8,stroke_fill=(4,5,8))
ct(330,'ENCRYPTION',F('Montserrat-900',190),(245,246,248),(0,240,255))
ct(530,'APOCALYPSE',F('Montserrat-900',190),(255,42,60),(255,42,60))
ct(720,'FULL VIDEO  •  11 MIN  •  YOUTUBE PAR',F('JetBrainsMono-800',58),(245,246,248))
ct(820,'Link bio / description mein',F('Montserrat-800',50),(0,240,255))
bg.save(T+'card.png')
sh(f"ffmpeg -v error -y -i {T}card.png -f lavfi -t 4.5 -i anullsrc=r=48000:cl=stereo -vf \"scale=2112:1188,zoompan=z='1+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=135:s=1920x1080:fps=30,fade=in:st=0:d=0.14:color=white,fade=out:st=4.0:d=0.5,format=yuv420p\" -t 4.5 -c:v libx264 -crf 16 -preset fast -c:a pcm_s16le {T}p{len(P)}.mov")
n=len(P)+1
open(T+'list.txt','w').write(''.join(f"file 'p{i}.mov'\n" for i in range(n)))
sh(f"ffmpeg -v error -y -f concat -safe 0 -i {T}list.txt -c copy {T}cat.mov")
# SFX: whoosh at every cut, sub drop on HNDL, impact on end card
starts=[0]; 
for s,e in P: starts.append(starts[-1]+e-s)
cuts=starts[1:-1]; hndl=starts[6]+1.6; card=starts[-1]
inp=f"-i {T}cat.mov -i {SFX}whoosh.mp3 -i {SFX}sub_drop.wav -i {SFX}bigimpact.mp3 -i {SFX}riser.wav"
fx=[]; mix=['[0:a]volume=1.0[a0]']; labels=['[a0]']
fx.append(f"[1:a]asplit={len(cuts)}"+''.join(f'[w{i}]' for i in range(len(cuts))))
for i,c in enumerate(cuts):
    fx.append(f"[w{i}]volume=0.22,adelay={int((c-0.12)*1000)}|{int((c-0.12)*1000)}[wd{i}]"); labels.append(f'[wd{i}]')
fx.append(f"[2:a]volume=0.5,adelay={int(hndl*1000)}|{int(hndl*1000)}[sd]"); labels.append('[sd]')
fx.append(f"[3:a]volume=0.6,adelay={int(card*1000)}|{int(card*1000)}[im]"); labels.append('[im]')
fx.append(f"[4:a]volume=0.25,atrim=0:3,afade=out:st=2.5:d=0.5,adelay={int((card-3)*1000)}|{int((card-3)*1000)}[rs]"); labels.append('[rs]')
fc=';'.join(mix+fx)+';'+''.join(labels)+f"amix=inputs={len(labels)}:normalize=0:duration=first,alimiter=limit=0.89[a]"
sh(f"ffmpeg -v error -y {inp} -filter_complex \"{fc}\" -map 0:v -map \"[a]\" -c:v libx264 -crf 17 -preset medium -c:a aac -b:a 256k -movflags +faststart {V}out/Encryption_Apocalypse_Trailer_16x9.mp4")
# 9:16 version: blurred fill + centered 16:9 + headline/footer
ov=Image.new('RGBA',(1080,1920),(0,0,0,0)); od=ImageDraw.Draw(ov)
def c9(y,s,f,fill): od.text((540,y),s,font=f,fill=fill,anchor='mm',stroke_width=8,stroke_fill=(4,5,8))
c9(380,'QUANTUM ALERT',F('Montserrat-900',104),(245,246,248)); c9(520,'SAB HACK HOGA?',F('Montserrat-900',110),(255,42,60))
c9(1430,'FULL VIDEO',F('Montserrat-900',96),(245,246,248)); c9(1540,'YOUTUBE PAR',F('Montserrat-900',80),(0,240,255))
ov.save(T+'ov916.png')
sh(f"ffmpeg -v error -y -i {V}out/Encryption_Apocalypse_Trailer_16x9.mp4 -i {T}ov916.png -filter_complex \"[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2[v1];[v1][1:v]overlay=0:0,format=yuv420p[v]\" -map \"[v]\" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart {V}out/Encryption_Apocalypse_Trailer_9x16.mp4")
print('total',round(card+4.5,2))
