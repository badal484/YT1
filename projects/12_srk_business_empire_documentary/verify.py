import json,subprocess,sys,sherpa_onnx,soundfile as sf
sys.path.insert(0,'.');from segs import L
tl=json.load(open('build/doc_tl.json'));S={s['id']:s for s in tl['segs']}
P={i:p for i,c,s,e,t,p in L}
groups=[];cur=[]
for s in tl['segs']:
    if s.get('silent'): 
        if cur: groups.append(cur);cur=[]
        continue
    cur.append(s)
    if P[s['id']]>=.25: groups.append(cur);cur=[]
if cur: groups.append(cur)
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language='hi',task='transcribe',num_threads=4)
x,sr=sf.read('audio/dtst.wav',dtype='float32')
for g in groups:
    a=max(0,g[0]['start']-.1);b=g[-1]['end']+.15
    st=R.create_stream();st.set_option('max_tokens_per_second','40');st.accept_waveform(sr,x[int(a*sr):int(b*sr)]);R.decode_stream(st)
    print(f"[{a:6.1f}] {'+'.join(s['id'] for s in g)}\n  SCRIPT: {' '.join(s['text'] for s in g)}\n  HEARD : {st.result.text}",flush=True)
