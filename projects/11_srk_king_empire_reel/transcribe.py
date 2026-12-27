import sherpa_onnx, soundfile as sf, numpy as np, json, sys, glob, os
M='/home/user/indigo/models/sherpa-onnx-whisper-small/'
def rec(lang):
    return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language=lang,task='transcribe',num_threads=4)
rh=rec('hi'); re_=rec('en')
cfg=sherpa_onnx.VadModelConfig(); cfg.silero_vad.model='/home/user/indigo/models/silero_vad.onnx'
cfg.silero_vad.min_silence_duration=0.35; cfg.silero_vad.min_speech_duration=0.2; cfg.silero_vad.threshold=0.45; cfg.sample_rate=16000
out={}
for f in sorted(glob.glob('/home/user/v11/audio/[0-9][0-9][0-9][0-9].wav')):
    a,sr=sf.read(f,dtype='float32')
    vad=sherpa_onnx.VoiceActivityDetector(cfg,buffer_size_in_seconds=120)
    w=512; segs=[]
    for i in range(0,len(a),w):
        vad.accept_waveform(a[i:i+w])
        while not vad.empty():
            s=vad.front; segs.append((s.start/sr,len(s.samples)/sr,np.array(s.samples))); vad.pop()
    vad.flush()
    while not vad.empty():
        s=vad.front; segs.append((s.start/sr,len(s.samples)/sr,np.array(s.samples))); vad.pop()
    name=os.path.basename(f)[:-4]; out[name]=[]
    print('=====',name, len(a)/sr)
    for st,du,smp in segs:
        r=[]
        for R in (re_,rh):
            s=R.create_stream(); s.accept_waveform(sr,smp); R.decode_stream(s); r.append(s.result.text.strip())
        out[name].append(dict(start=round(st,2),end=round(st+du,2),en=r[0],hi=r[1]))
        print(f'{st:6.2f}-{st+du:6.2f} | {r[0]} | {r[1]}')
json.dump(out,open('/home/user/v11/segments.json','w'),ensure_ascii=False,indent=1)
