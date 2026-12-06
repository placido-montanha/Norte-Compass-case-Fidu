# Fidu · Norte Compass case, 2035

A website for a company that exists in 2035. Every ad is generated for one person, and shopping agents buy for people. Fidu is the AI that stays on the shopper's side.

**Start here:** `/historia`, which tells the story from 2026 to 2035, year by year.

| Route | What it is |
|---|---|
| `/` | Home: the thesis, the four agents and the 2035 numbers |
| `/historia` | The story, 2026 to 2035, with a 1-minute context video |
| `/produto` | The app, step by step (Shield, Guard, Claim, Pocket) |
| `/relatorio-2035` | Fidu Research 2035: findings, business model and the market math |
| `/imprensa` | A 2035 magazine feature on Fidu's US launch |

Data up to 2026 is real and linked to its source. Everything after 2026 is fiction, labeled as projection.

Made by Plácido Gomes.

## Run

```
npm install
npm run dev
npm run build
```

Deploys to Vercel as is. `vercel.json` rewrites every route to `index.html`, so links like `/historia` open directly.

## Where to edit

- Story: `src/content/story.ts`
- Numbers, agents, plans, founder letter, testimonial: `src/content/numbers.ts`
- Research 2035: `src/content/report.ts`
- Magazine feature: `src/content/press.ts`
- Product demo steps: `src/content/demo.json`
- Scene layers: originals in `assets-originais/`, optimized in `public/assets/scene/` (`node scripts/layers.mjs`)
- Context video: `public/video/`
