import sherpa_onnx, soundfile as sf, numpy as np, sys
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language='hi',task='transcribe',num_threads=4)
A={}
def tr(c,s,e):
    x,sr=A[c];st=R.create_stream()
    st.set_option('max_tokens_per_second','40');st.accept_waveform(sr,x[int(s*sr):int(e*sr)]);R.decode_stream(st);return st.result.text
for arg in sys.argv[1:]:
    tag,c,s,e,lo,hi,mode=arg.split(':');s,e,lo,hi=map(float,(s,e,lo,hi))
    if c not in A:
        x,sr=sf.read(f'audio/{c}.wav',dtype='float32');A[c]=(x,sr)
    x,sr=A[c];h=int(.02*sr);y=x[int(s*sr):int(e*sr)]
    d=np.array([20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2))+1e-9) for i in range(len(y)//h)])
    cand=[s+i*.02 for i in range(2,len(d)-2) if d[i]<=d[i-2:i+3].min() and d[i]<float(__import__("os").environ.get("TH","-33")) and lo<=s+i*.02<=hi]
    print('##',tag,c,s,e)
    for t in cand:
        print(f'  {t:.2f} ',(tr(c,s,t+.04) if mode=='h' else tr(c,t-.02,e)),flush=True)
