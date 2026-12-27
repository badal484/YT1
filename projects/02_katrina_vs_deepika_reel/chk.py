import sherpa_onnx, soundfile as sf
M='/home/user/indigo/models/sherpa-onnx-whisper-small/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='en',task='transcribe',num_threads=4)
for c,s,e in [('3373',10.94,17.68),('3373',17.97,23.81),('3367',1.94,5.93),('3367',6.3,7.3),('3373',1.05,2.68),('3373',3.26,4.27),('3359',10.52,11.6),('3366',1.82,4.87)]:
    a,sr=sf.read(f'audio/{c}.wav',dtype='float32');x=a[int((s-.05)*sr):int((e+.1)*sr)]
    st=R.create_stream();st.accept_waveform(sr,x);R.decode_stream(st);print(c,s,e,'|',st.result.text)
