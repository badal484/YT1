# YT1: faceless explainer video studio (Hindi / Hinglish)

All the code, scripts, data, thumbnails and upload kits for every video made so far, organised so any project can be re-built or reused later.

> **Heavy media is not in git** (raw takes `.MOV`, voice `.wav`, rendered `.mp4`, music). Keep those on Google Drive / an external disk using the same folder names as `projects/`. See [`docs/ENVIRONMENT_SETUP.md`](docs/ENVIRONMENT_SETUP.md).

## Projects

| # | Folder | Format | Final deliverables (in `output/` or `out/`) | Stack |
|---|---|---|---|---|
| 01 | [`01_indigo_business_model_reel`](projects/01_indigo_business_model_reel) | 9:16 reel | IndiGo business-model reel | Python + ffmpeg |
| 02 | [`02_katrina_vs_deepika_reel`](projects/02_katrina_vs_deepika_reel) | 9:16 reel | Katrina vs Deepika brand reel, covers, Instagram kit | Python + ffmpeg |
| 03 | [`03_nykaa_82e_video_and_shorts`](projects/03_nykaa_82e_video_and_shorts) | 16:9 + 3 shorts | Nykaa × 82°E full video + 3 shorts, thumbnails | Python + ffmpeg |
| 04 | [`04_satyam_scam_reel`](projects/04_satyam_scam_reel) | 9:16 reel | Satyam scam reel + cover | Python + ffmpeg |
| 05 | [`05_carpet_area_reel`](projects/05_carpet_area_reel) | 9:16 reel | Carpet-area reel + cover | Python + ffmpeg |
| 06 | [`06_dmart_secret_reel`](projects/06_dmart_secret_reel) | 9:16 reel | DMart secret reel + cover | Python + ffmpeg |
| 07 | [`07_no_cost_emi_reel`](projects/07_no_cost_emi_reel) | 9:16 reel | No-Cost EMI reel, 2 thumbnails | Python + ffmpeg |
| 08 | [`08_hermes_birkin_reel`](projects/08_hermes_birkin_reel) | 9:16 reel | Hermès Birkin reel, 2 thumbnails | Python + ffmpeg |
| 09 | [`09_byjus_22b_to_0_reel`](projects/09_byjus_22b_to_0_reel) | 9:16 reel | Byju's $22B → $0 reel, 2 thumbnails | Python + ffmpeg |
| 10 | [`10_generic_medicine_short`](projects/10_generic_medicine_short) | 9:16 short | Generic-medicine short, 2 thumbnails | Python + ffmpeg |
| 11 | [`11_srk_king_empire_reel`](projects/11_srk_king_empire_reel) | 9:16 reel | SRK "King" empire reel, 2 thumbnails | Python + ffmpeg |
| 12 | [`12_srk_business_empire_documentary`](projects/12_srk_business_empire_documentary) | 16:9 doc + shorts | SRK Business Empire documentary + shorts | Python + ffmpeg |
| 13 | [`13_short1_cybersecurity_remotion`](projects/13_short1_cybersecurity_remotion) | 9:16 short | Short #1 cybersecurity (VFX + motion-graphics versions) | Remotion + Three.js |
| 14 | [`14_short2_chai_quantum_remotion`](projects/14_short2_chai_quantum_remotion) | 9:16 short | Short #2 "₹20 Ki Chai, RSA Math & Harvest Now, Decrypt Later", 3 covers | Remotion + Three.js |
| 15 | [`15_encryption_apocalypse_long_remotion`](projects/15_encryption_apocalypse_long_remotion) | 16:9 long (11:48) | Encryption Apocalypse documentary, 3 thumbnails, YT + IG kit | Remotion + Three.js |

Every project folder has its `*_Upload_Details.md` (titles, description, tags, hashtags, posting tips) next to its thumbnails.

## Docs
- [`docs/WORKFLOW.md`](docs/WORKFLOW.md): the end-to-end pipeline (takes → clean voice → visuals → mix → render → thumbnails → upload kit)
- [`docs/RULES_AND_PREFERENCES.md`](docs/RULES_AND_PREFERENCES.md): creative and editing rules learned on these projects (read before starting a new video)
- [`docs/ENVIRONMENT_SETUP.md`](docs/ENVIRONMENT_SETUP.md): tools, models, install commands, where media lives
- [`docs/ASSETS_AND_CREDITS.md`](docs/ASSETS_AND_CREDITS.md): music, SFX, fonts, image sources and licences
- [`docs/NEW_VIDEO_CHECKLIST.md`](docs/NEW_VIDEO_CHECKLIST.md): a copy-paste checklist for the next video

## Quick start (latest Remotion project)
```bash
cd projects/15_encryption_apocalypse_long_remotion
npm install
npx remotion studio           # preview in browser
```
Media that must be restored first: `public/clips/`, `public/audio/`, `public/music/`, `public/sfx/` (see the project README).
