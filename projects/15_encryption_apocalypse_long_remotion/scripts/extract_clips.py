# Extract the 7 third-party news/interview clips from reference.mp4, host-free, loudness-normalised to -14.5 LUFS.
import subprocess,json,re
R='public/input/reference.mp4'
# (file, audio_start, audio_end, video_start)  -- video_start>audio_start => freeze first video frame (host graphic under first words)
C=[('clip_01',0.00,14.55,0.00,'Bill Gates • Interview'),
   ('clip_02',23.42,38.00,23.42,'Australia / Canada • News'),
   ('clip_03',71.40,83.20,72.90,'US Financial News • NSA'),
   ('clip_04',110.95,115.45,110.95,'Henna Virkkunen • EVP, European Commission'),
   ('clip_05',138.70,163.10,138.70,'WION • Business Today • Dr. Pavan Duggal'),
   ('clip_06',634.02,645.90,634.02,'WION • News'),
   ('clip_07',715.02,735.12,715.02,'Dario Amodei • Elon Musk • Jensen Huang')]
meta=[]
for n,a,b,v,label in C:
    d=round(b-a,3); fz=round(v-a,3)
    vf=f"trim=start={v}:end={b},setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,fps=30"+(f",tpad=start_mode=clone:start_duration={fz}" if fz>0 else "")
    r=subprocess.run(['ffmpeg','-hide_banner','-ss',str(a),'-t',str(d),'-i',R,'-af','loudnorm=I=-11.8:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(r[r.rfind('{'):r.rfind('}')+1])
    af=(f"loudnorm=I=-11.8:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,"
        f"aresample=48000,afade=t=in:d=0.2,afade=t=out:st={d-0.2}:d=0.2")
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a- (0 if fz==0 else 0)),'-t',str(d),'-i',R,'-ss',str(v),'-t',str(b-v),'-i',R,
        '-filter_complex',f"[1:v]setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,fps=30{(',tpad=start_mode=clone:start_duration='+str(fz)) if fz>0 else ''}[v];[0:a]{af}[a]",
        '-map','[v]','-map','[a]','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','320k','-ar','48000','-t',str(d),'-movflags','+faststart',f'public/clips/{n}.mp4'],check=True)
    meta.append(dict(file=n,src_start=a,src_end=b,video_start=v,dur=d,label=label))
    print(n,d,'s')
json.dump(meta,open('src/data/clips.json','w'),indent=1)
