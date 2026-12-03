# Quantum Montra ($PQM)

Official website for **Quantum Montra ($PQM)**, launching on [montramarkets.xyz](https://montramarkets.xyz). Built for instant deployment on **GitHub + Vercel**.

## Customize Before Launch

Edit `COIN_CONFIG` at the top of `script.js`:
- `contractAddress`
- `links.buy` / `links.chart` (currently set to `https://montramarkets.xyz`)
- `links.twitter`, `links.telegram`

## Deploy via GitHub & Vercel

```bash
git init
git add .
git commit -m "Launch Quantum Montra ($PQM) website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/quantum-montra.git
git push -u origin main
```

Then import `quantum-montra` into Vercel (Framework Preset: **Other**).
