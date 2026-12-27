# 15: Encryption Apocalypse (16:9 long documentary, 11:48)

Hinglish explainer on quantum computers vs RSA/ECC, "Harvest Now, Decrypt Later", lattices, and the opportunities this creates for India. Seven third-party news clips alternate with seven narration segments.

**Final:** `out/Encryption_Apocalypse_Long_1080p.mp4`, 1920×1080, 30 fps, H.264 CRF 17, AAC 320k, −10.1 LUFS (not in git).
**Thumbnails:** `out/Long_Thumbnail_1–3` (1 recommended). **Upload kit:** `out/Long_Upload_Details.md`. **Take report:** `out/long_take_report.txt`.

## Timeline
| Item | Start | Content |
|---|---|---|
| clip_01 | 0:00 | Bill Gates (cyber attacks "never seen in history"); interviewer cut |
| seg_01 | 0:07 | 3D red cyber globe |
| clip_02 | 0:17 | Australia / Canada news |
| seg_02 | 0:31 | US market shockwave → Big Tech vs Cybersecurity bar race |
| clip_03 | 1:08 | US financial news / NSA |
| seg_03 | 1:20 | NSA document, NASDAQ vs 15 cyber stocks, BSI / Musk / EU cards |
| clip_04 | 1:48 | Henna Virkkunen (EU) |
| seg_04 | 1:52 | India map, CERT-In alert, WhatsApp/UPI/Aadhaar/Bank/Bitcoin |
| clip_05 | 2:10 | WION / Business Today / Dr. Pavan Duggal |
| seg_05 | 2:35 | ₹20 chai → UPI path → padlocks → RSA → elliptic curve → quantum → HNDL → 2015 breach |
| clip_06 | 8:22 | WION: hackers near Ladakh |
| seg_06 | 8:34 | Lattices → Anthropic research → fact check |
| clip_07 | 9:38 | Dario Amodei, Elon Musk, Jensen Huang |
| seg_07 | 10:00 | Market surge → 3 opportunities → Y2K → founders → CHAOS → ladder |

## Rebuild
```bash
npm install
python3 scripts/master_long_audio.py      # needs the takes in public/input/takes
python3 scripts/extract_clips.py          # needs public/input/reference.mp4; then rebuild clip_03 (below)
python3 scripts/build_timeline.py
python3 scripts/mix_long_audio.py         # → build/mix_full.wav (needs public/music/news.wav, public/sfx)
npx remotion render src/index.ts Doc build/full_v.mp4 --gl=angle --codec=h264 --crf=17 --muted --concurrency=3
node scripts/thumbs.mjs && python3 scripts/thumb_long.py
```
Note: clip_01 was re-trimmed to 6.54 s after extraction (interviewer removed). `clips.json` already reflects that.

clip_03 freeze-frame fix (run after every extract):
```bash
ffmpeg -ss 72.9 -t 10.3 -i public/input/reference.mp4 -an -vf "scale=1920:1080:flags=lanczos,fps=30,tpad=start_mode=clone:start_duration=1.5" -c:v libx264 -crf 16 build/c3v.mp4
ffmpeg -i build/c3v.mp4 -i public/clips/clip_03.mp4 -map 0:v -map 1:a -c copy -t 11.8 build/c3.mp4 && mv build/c3.mp4 public/clips/clip_03.mp4
```
