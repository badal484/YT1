# Environment setup

| Tool | Version / path used | Install |
|---|---|---|
| ffmpeg (with rubberband, loudnorm, ebur128) | system | `apt-get install -y ffmpeg` |
| Python 3 + numpy, soundfile, Pillow, fontTools, rembg | | `pip install numpy soundfile pillow fonttools rembg onnxruntime` |
| sherpa-onnx Whisper **turbo** (ASR, hi/en) | `~/asr/sherpa-onnx-whisper-turbo/` | `pip install sherpa-onnx` + download `sherpa-onnx-whisper-turbo.tar.bz2` from the sherpa-onnx GitHub releases |
| DeepFilterNet (denoise) | `~/tools/df/deep-filter` | download the `deep-filter` binary from the DeepFilterNet GitHub releases |
| Node 18+ / Remotion 4.0.242 | `projects/13–15` | `npm install` in the project |
| Chromium headless shell | `/opt/pw-browsers/...` (see `remotion.config.ts`) | Playwright Chromium, or let Remotion download one |
| rembg model | `~/.u2net/u2net_human_seg.onnx` | downloaded automatically on first use |

## Media that is NOT in git (restore before re-building)
For each project, keep a matching folder on Drive or an external disk:
- `public/input/takes/IMG_*.MOV`: raw voice takes
- `public/input/reference.mp4`: reference video (for clip extraction)
- `public/clips/clip_0X.mp4`: extracted news clips (re-create with `scripts/extract_clips.py`)
- `public/audio/seg_0X.wav`: mastered narration (re-create with `scripts/master_long_audio.py`)
- `public/music/news.wav`: background music (user-supplied "Breaking News Intro" track)
- `public/sfx/*`: sound effects (Mixkit plus synthesized ones)
- `out/*.mp4`: final renders

Remotion config: JPEG quality 92, concurrency 4, `gl=angle` (Three.js on CPU). About 2 s/frame for Three.js scenes and well under 1 s for CSS/SVG scenes.
