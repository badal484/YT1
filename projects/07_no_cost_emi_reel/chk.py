import sherpa_onnx, soundfile as sf, sys
M='/home/user/indigo/models/sherpa-onnx-whisper-small/'
R={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language=l,task='transcribe',num_threads=4) for l in ['en','hi']}
for a in sys.argv[1:]:
    c,s,e=a.split(':');s=float(s);e=float(e)
    x,sr=sf.read(f'audio/{c}.wav',dtype='float32');x=x[int((s-.03)*sr):int((e+.08)*sr)]
    st=[print(a,L,'|',(lambda st:(st.accept_waveform(sr,x),R[L].decode_stream(st),st.result.text)[2])(R[L].create_stream())) for L in R]
