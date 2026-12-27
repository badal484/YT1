import sherpa_onnx, soundfile as sf, numpy as np, json
M='/home/user/indigo/models/sherpa-onnx-whisper-small/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='en',task='transcribe',num_threads=4)
a,sr=sf.read('/home/user/indigo/build/voice.wav',dtype='float32')
import scipy.signal as ss
for (s,e) in [(60.5,66),(69.5,74),(76.2,79),(85,90),(93,100.5)]:
    x=a[int(s*sr):int(e*sr)]; x=ss.resample_poly(x,1,3).astype('float32')
    st=R.create_stream(); st.accept_waveform(16000,x); R.decode_stream(st); print(s,e,st.result.text)
