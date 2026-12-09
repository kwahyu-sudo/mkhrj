# MKHRJ

Interactive web app that teaches **makhraj** — the articulation points of the 29 Arabic letters — so Quran learners pronounce each letter from the right place.

Live: **https://makhraj.akalimitasi.my.id**

## What it does

- 29 letters, each on an interactive mouth diagram showing exactly where the sound comes from
- Audio per letter, with a plain explanation of its makhraj in Indonesian and English (ID/EN toggle)
- Built for Indonesian Quran learners, kids and adults, who recite daily but were never taught where each sound comes from

## Run it

Static site, no build step. Serve the folder with any static server:

```text
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Built for

BuildGood Ramadan Global Buildathon 2026 — Quran track, 7–13 Dec 2026. Solo build.

## Notes

- Source material: the 13-page "Poster Makhraj" by Say Nabila (@qudwah_tc).
- The `anatomy-3d-b/` folder holds the plan and sourcing notes for a 3D anatomy figure (HRA atlas organs). The 3D figure itself is parked until after BuildGood; the large `.glb` model files are not in this repo.
- Per-letter audio: planned post-BuildGood, recorded voice (clean licence).
