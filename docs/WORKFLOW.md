# Production workflow

The same pipeline is used for every video; the Remotion projects (13–15) are the most advanced version.

## 0. Inputs
- **Script** (Hinglish, ground truth). Each line is matched against the takes.
- **Voice takes**: phone recordings (`IMG_xxxx.MOV`), often out of order, with repeats and false starts.
- **Reference video** (optional): third-party news or interview clips to cut from. Never use the original YouTuber host's face or voice, or sponsor segments.
- **Master directive**: palette, storyboard per segment, mix levels, checkpoints.

## 1. Voice: keep the last clean take
1. Extract audio: `ffmpeg -i IMG.MOV -ac 1 -ar 48000 build/IMG.wav` (+ a 16 kHz copy for ASR).
2. Denoise: DeepFilterNet `deep-filter -D --pf -a 20 -o build/df build/IMG.wav`.
3. Transcribe with sherpa-onnx Whisper turbo (`scripts/utter.py`, `LANG1=hi`). Whisper loops on short windows, so verify suspected repeats with longer windows (`scripts/tr.py`).
4. Build the KEEP list (`scripts/master_long_audio.py`, dict `K`): for **every script sentence**, keep the **last complete clean take**, and cut false starts and stutters inside a take (two-range pieces).
5. Tighten silences > 0.45 s, 12 ms fades, −74 dB room tone between pieces.
6. Speed 1.10x (rubberband, formant-preserved). The user approved 1.10x delivery.
7. Voice chain: adeclick → HPF 80 → EQ (+2.5 @138, −2.5 @300, +3 @4k, +1.5 shelf 10k) → de-esser → 2 compressors → softclip → gain + oversampled limiter to about −10 LUFS (peaks −1 dBFS).
8. **Verify against the script** with the transcriber (doubled phrases, missing lines) → `out/long_take_report.txt`.
9. Send an audio preview and wait for "voice approved" before visuals.

## 2. News clips (long videos)
- `scripts/extract_clips.py`: exact windows, 1920×1080 lanczos, 30 fps, two-pass loudnorm to −12 LUFS, 200 ms fades. It writes `src/data/clips.json`.
- Check host-free: first and last frames of every clip, plus ASR on the edges (`scripts/hostscan.py`).
- Burned-in subtitles are hidden by a 120 px letterbox crop. Our own captions go in `src/data/clip_captions.json` (timed from subtitle-strip images).

## 3. Timeline
`scripts/build_timeline.py` interleaves clips and segments (0.30–0.35 s gaps) and writes `src/data/long_timeline.json` with per-line and syllable-weighted per-word times. Scenes look words up with `W()` / `WL()` in `src/time.ts`, so the visuals stay in sync even if the voice is re-cut.

## 4. Visuals (Remotion 4.0.242)
- One scene component per segment (`src/S01.tsx` … `S07.tsx`). Shared UI in `ui.tsx` and `kit.tsx` (Lock, Key, Phone, QR, Hacker, Head, Chip).
- Three.js only for hero scenes (CPU rendering is slow). Everything else is CSS-3D/SVG.
- QC stills: `node scripts/stills.mjs 12.5,40,90 build/qc 0 0.5` → `python3 scripts/sheet.py build/qc` (contact sheets).
- Palette: #07080B obsidian, silver/white, Emerald #16C784, Crimson #FF2A3C, Cyan #00F0FF, Gold #FFB800. 3% grain.

## 5. Mix (`scripts/mix_long_audio.py`)
- Voice + clips + BGM + SFX.
- The BGM is mapped section by section (intro, bed, soft, stingers, build), plays **only under narration** (silent in clips), and has a 2–4 kHz pocket. It sits at −18 dB under voice and rises 4 dB in pauses (voice-keyed).
- SFX at about −15 to −25 dB, placed with the same word timings as the visuals.
- Final limiter at −1 dBFS.

## 6. Render
```bash
npx remotion render src/index.ts Doc build/full_v.mp4 --gl=angle --codec=h264 --crf=17 --muted --concurrency=3
ffmpeg -i build/full_v.mp4 -i build/mix_full.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest -movflags +faststart out/FINAL.mp4
```
- Render a 45-second opening test first and get approval before the full render.
- For sharing (500 MB chat limit): two-pass 5.1 Mbps 1080p copy, plus a 720p CRF 23 preview.
- **Never send a file while its mux is still writing.**

## 7. Thumbnails and upload kit
- Remotion `Thumb` composition renders text-free backgrounds. `scripts/thumb_long.py` (PIL) adds the person cut-out (rembg `u2net_human_seg`), glow text, and pills.
- Fonts: Montserrat 900 (instanced from the variable font), JetBrains Mono 800, and Inter Black for the ₹ glyph.
- Upload kit `out/*_Upload_Details.md`: 3 titles, description with chapters, disclaimer, credits, tags, pinned comment, IG caption and hashtags, posting time.
