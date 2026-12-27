# New video checklist

1. [ ] Copy the latest Remotion project (`projects/15_…`) to `projects/16_<topic>/` (code only), then `npm install`.
2. [ ] Put the script in `docs/` or the project folder; split it into segments.
3. [ ] Voice takes → extract → DeepFilterNet → ASR (`utter.py`) → KEEP list in `master_long_audio.py` (last clean take per sentence).
4. [ ] Verify against the script (no doubled phrases, no missing lines) → send a voice preview at 1.10x → **approval**.
5. [ ] Clips: `extract_clips.py`, host-free check, captions JSON.
6. [ ] `build_timeline.py` → scenes in `src/Sxx.tsx` using `W()` / `WL()` word timings.
7. [ ] QC stills and contact sheets for every scene.
8. [ ] `mix_long_audio.py` (music only under the voice, SFX on word cues).
9. [ ] 45-second opening test → **approval** → full render → mux.
10. [ ] Shareable copies (< 500 MB 1080p, 720p preview).
11. [ ] 3 thumbnails (no yellow backgrounds) + `*_Upload_Details.md` (YouTube + Instagram).
12. [ ] Commit code, data and thumbnails here; upload heavy media to Drive.
