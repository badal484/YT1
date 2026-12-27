import json,sys,sherpa_onnx,soundfile as sf,numpy as np
tl=json.load(open('build/doc_tl.json'));S=[s for s in tl['segs'] if not s.get('silent')]
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language='hi',task='transcribe',num_threads=4)
x,sr=sf.read('audio/dtst.wav',dtype='float32');Z=np.zeros(int(.3*sr),np.float32)
def tr(a,b):
    st=R.create_stream();st.set_option('max_tokens_per_second','40');st.accept_waveform(sr,np.concatenate([Z,x[int(a*sr):int(b*sr)],Z]));R.decode_stream(st);return st.result.text
mode=sys.argv[1]
for k,s in enumerate(S):
    if mode=='p':print(f"{s['id']:5} {s['start']:7.2f} | {s['text']}\n      HEARD | {tr(s['start'],s['end'])}",flush=True)
    elif k:
        p=S[k-1];
        if s['start']-p['end']>.6: continue
        a=max(p['start'],p['end']-1.6);b=min(s['end'],s['start']+1.6)
        print(f"{p['id']}>{s['id']} {s['start']:7.2f} | ...{' '.join(p['text'].split()[-3:])} / {' '.join(s['text'].split()[:3])}...\n      HEARD | {tr(a,b)}",flush=True)
