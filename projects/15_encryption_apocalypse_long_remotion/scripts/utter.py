import sherpa_onnx, soundfile as sf, numpy as np, json, sys
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language=__import__('os').environ.get('LANG1','hi'),task='transcribe',num_threads=4)
c=sys.argv[1]; x,sr=sf.read(c,dtype='float32')
hop=int(.02*sr); n=len(x)//hop
db=20*np.log10(np.sqrt(np.array([np.mean(x[i*hop:(i+1)*hop]**2) for i in range(n)]))+1e-9)
thr=np.percentile(db,30)+6
sil=db<thr
# find silence runs >=0.3s
segs=[];start=None;i=0;runs=[]
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        if (j-i)*0.02>=0.3: runs.append((i*0.02,j*0.02))
        i=j
    else: i+=1
# speech chunks between runs
pts=[0.0]+[ (a+b)/2 for a,b in runs]+[n*0.02]
chunks=[]
for a,b in zip(pts[:-1],pts[1:]):
    # trim silence edges
    ia,ib=int(a/0.02),int(b/0.02)
    v=np.where(~sil[ia:ib])[0]
    if len(v)<5: continue
    s=(ia+v[0])*0.02-0.08; e=(ia+v[-1])*0.02+0.12
    chunks.append([max(0,s),e])
# split chunks >14s at the deepest point
out=[]
for s,e in chunks:
    while e-s>14:
        ia,ib=int((s+6)/0.02),int((s+13)/0.02); k=ia+int(np.argmin(db[ia:ib])); m=k*0.02
        out.append([s,m]); s=m
    out.append([s,e])
res=[]
for s,e in out:
    st=R.create_stream()
    try: st.set_option('max_tokens_per_second','40')
    except Exception: pass
    st.accept_waveform(sr,x[int(s*sr):int(e*sr)]); R.decode_stream(st)
    res.append({'s':round(s,2),'e':round(e,2),'t':st.result.text.strip()})
    print(f"{s:7.2f}-{e:7.2f} | {res[-1]['t']}",flush=True)
json.dump(res,open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
