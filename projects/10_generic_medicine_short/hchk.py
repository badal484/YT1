import sherpa_onnx, soundfile as sf, sys, numpy as np
M='/home/user/indigo/models/sherpa-onnx-whisper-small/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.onnx',decoder=M+'small-decoder.onnx',tokens=M+'small-tokens.txt',language='hi',task='transcribe',num_threads=4,tail_paddings=int(sys.argv[1]))
for a in sys.argv[2:]:
    c,s,e=a.split(':');s=float(s);e=float(e)
    x,sr=sf.read(f'audio/{c}.wav',dtype='float32');x=x[max(0,int((s-.03)*sr)):int((e+.08)*sr)]
    st=R.create_stream();st.accept_waveform(sr,x);R.decode_stream(st);print(a,'|',st.result.text)
