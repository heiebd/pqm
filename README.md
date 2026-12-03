# Post Quantum Montra ($PQM) — pqm.lat

Official website for **Post Quantum Montra ($PQM)** (`https://pqm.lat`), launching on [montramarkets.xyz](https://montramarkets.xyz). Built for instant deployment on **GitHub + Vercel**.

## Customize Before Launch

Edit `COIN_CONFIG` at the top of `script.js`:
- `contractAddress`
- `links.buy` / `links.chart` (currently set to `https://montramarkets.xyz`)
- `links.twitter`, `links.telegram`

## Deploy via GitHub & Vercel

```bash
git init
git add .
git commit -m "Launch Post Quantum Montra ($PQM) website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/post-quantum-montra.git
git push -u origin main
```

Then import into Vercel (Framework Preset: **Other**) and add `pqm.lat` under **Settings → Domains**.
