import sys,os,sherpa_onnx,soundfile as sf,numpy as np
M='/home/user/asr/sherpa-onnx-whisper-turbo/';L=os.environ.get('LANGS','hi').split(',')
RR={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language=l,task='transcribe',num_threads=4) for l in L}
x,_=sf.read(os.environ.get('SRC','build/raw16.wav'),dtype='float32');Z=np.zeros(4800,np.float32)
for a in sys.argv[1:]:
    s,e=map(float,a.split(':'))
    for l,R in RR.items():
        st=R.create_stream();st.set_option('max_tokens_per_second','40');st.accept_waveform(16000,np.concatenate([Z,x[int(s*16000):int(e*16000)],Z]));R.decode_stream(st);print(f'{a:>14} [{l}] {st.result.text}',flush=True)
