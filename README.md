# Kosi Veda

Premium makhana (fox nuts) brand storytelling site — scroll-driven multi-plane parallax, built in the spirit of Google’s Nano Banana Parallax demo lab workflow.

## Run locally

```bash
cd ~/Voyages/kosi-veda-website
npm run dev
```

Open [http://localhost:5177](http://localhost:5177).

## Structure

- `index.html` / `styles.css` / `app.js` — fixed stage + scroll progress parallax
- `assets/layers/` — `sN-scene|mid|near.webp` depth planes
- `SHOT_PLAN.md` — scene, sightline, and continuity plan
- `.skills/` — cached Nano Banana Parallax skill notes

## Image pipeline

Nano Banana 3 plates were generated in Google Flow project  
`https://flow.google.com/project/66e61ad4-09a3-4f48-987b-5fdb8c129b90`

- Opaque `sN-scene.webp` backgrounds for all 5 beats
- Transparent `s1-mid` / `s1-near` cutouts (bowl + lotus frame); additional mid/near cutouts may still be regenerating

Drop replacements into `assets/layers/` using the same filenames.
