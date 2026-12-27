import sherpa_onnx, soundfile as sf, sys
M='/home/user/asr/sherpa-onnx-whisper-turbo/'
R={l:sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'turbo-encoder.int8.onnx',decoder=M+'turbo-decoder.int8.onnx',tokens=M+'turbo-tokens.txt',language=l,task='transcribe',num_threads=8,enable_token_timestamps=True) for l in ['en','hi']}
def mk(r):
    st=r.create_stream()
    for k,v in [('max_tokens_per_second','40'),('max_context_tokens','224')]:
        try: st.set_option(k,v)
        except Exception as e: print('opt',k,e)
    return st
LANGS=[a for a in __import__('os').environ.get('LANGS','hi').split(',')]
for a in sys.argv[1:]:
    c,s,e=a.split(':');s=float(s);e=float(e)
    x,sr=sf.read(f'audio/{c}.wav',dtype='float32');x=x[int((s-.03)*sr):int((e+.08)*sr)]
    st=[print(a,L,'|',(lambda st:(st.accept_waveform(sr,x),R[L].decode_stream(st),st.result.text)[2])(mk(R[L]))) for L in LANGS]
