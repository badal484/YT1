import json,subprocess,re
tl=json.load(open('build/doc110_tl.json'));S={s['id']:s for s in tl['segs']}
SH=[('s1','c1a','c1k',0.0,0.45),('s2','c5f','c5y',0.15,0.5),('s3','c4a','c4o',0.15,0.5),('s4','c9c','c9k',0.15,0.5)]
def ts(t):h=int(t//3600);m=int(t%3600//60);s=t%60;return f'{h}:{m:02d}:{s:05.2f}'
for sid,a,b,pre,post in SH:
    t0=max(0,S[a]['start']-pre);t1=S[b]['end']+post;segs=[k for k in S if not k.startswith('#') and S[k]['start']>=S[a]['start']-.01 and S[k]['end']<=S[b]['end']+.01]
    W=[w for w in tl['words'] if w['seg'] in segs];G=[];cur=[]
    for w in W:
        cur.append(w)
        if len(cur)==3 or re.search(r'[,.!?—:;]$',w['w']) or len(' '.join(x['w'] for x in cur))>16:G.append(cur);cur=[]
    if cur:G.append(cur)
    ev=[]
    for g in G:
        for i,w in enumerate(g):
            st=w['s']-t0;en=(g[i+1]['s'] if i+1<len(g) else g[-1]['e']+.12)-t0
            txt=' '.join(('{\\c&H4BB8E5&\\fscx108\\fscy108}'+x['w'].upper()+'{\\c&HFFFFFF&\\fscx100\\fscy100}') if j==i else x['w'].upper() for j,x in enumerate(g))
            ev.append(f'Dialogue: 0,{ts(max(0,st))},{ts(en)},C,,0,0,0,,{{\\an5\\pos(540,1420)}}{txt}')
    hdr='[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: C,Anton,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,1,0,1,6,3,8,60,60,1330,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
    open(f'shorts/{sid}.ass','w').write(hdr+'\n'.join(ev).replace('\\N','')+'\n')
    D=t1-t0
    fc=(f"[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12:saturation=0.8[bg];[b]scale=1080:-2[fg];"
        f"[bg][fg]overlay=0:600[c];[c][1:v]overlay=0:0[d];[d]subtitles=shorts/{sid}.ass:fontsdir=fonts,pad=1080:1920,"
        f"fade=t=in:st=0:d=0.25,fade=t=out:st={D-0.35:.2f}:d=0.35[v];"
        f"[2:a]afade=t=in:d=0.15,afade=t=out:st={D-0.5:.2f}:d=0.5,loudnorm=I=-14:TP=-1:LRA=11[au]")
    cmd=['ffmpeg','-v','error','-y','-ss',f'{t0:.3f}','-t',f'{D:.3f}','-i','out/SRK_Business_Empire_Master_1080p.mp4','-i',f'shorts/{sid}_ov.png',
         '-ss',f'{t0:.3f}','-t',f'{D:.3f}','-i','build/doc_mix.wav','-filter_complex',fc,'-map','[v]','-map','[au]',
         '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart',f'out/SRK_Short_{sid[1]}.mp4']
    subprocess.run(cmd,check=True);print(sid,round(t0,2),round(t1,2),round(D,1),len(ev),'events')
