import sys,sherpa_onnx,soundfile as sf,numpy as np
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language='hi',task='transcribe',num_threads=4)
X={c:sf.read(f'audio/{c}.wav',dtype='float32')[0] for c in ['3533','3534']}
E={c:sf.read(f'enh/{c}.wav',dtype='float32')[0] for c in ['3533','3534']}
Z=np.zeros(4800,np.float32)
def tr(c,a,b):
    st=R.create_stream();st.set_option('max_tokens_per_second','40');st.accept_waveform(16000,np.concatenate([Z,X[c][int(a*16000):int(b*16000)],Z]));R.decode_stream(st);return st.result.text
for arg in sys.argv[1:]:
    p=arg.split(":");tag,c=p[0],p[1];s,e=float(p[2]),float(p[3]);lo=float(p[4]) if len(p)>4 else e-.26;hi=float(p[5]) if len(p)>5 else e+.08
    x=E[c];F=480;i0=int(lo*100);i1=int(hi*100)
    r=20*np.log10(np.sqrt((x[i0*F:i1*F].reshape(-1,F)**2).mean(1))+1e-9)
    cand=[(i0+k)/100 for k in range(1,len(r)-1) if r[k]<=r[k-1] and r[k]<=r[k+1] and r[k]<-21]
    print('##',tag,c,e,flush=True)
    for t in cand:print(f'  {t:.2f} ({r[int(round(t*100))-i0]:.0f}) H: {tr(c,max(s,t-1.2),t)}  || T: {tr(c,t,t+0.9)}',flush=True)
