# 🕹️ MotuPlay Arcade

> **Endless Fun. Just Play.**  
> Official Browser Gaming Platform of **Potentia Motus Games** (A division of Potentia Motus Ventures Ltd).  
> Corporate: [https://potentiamotus.biz](https://potentiamotus.biz) • Contact: `info@potentiamotus.biz`

---

## 🌟 Overview

**MotuPlay Arcade** is an ultra-fast, family-friendly, browser-based gaming portal designed to deliver instant, high-quality gaming experiences across mobile, tablet, and desktop devices without mandatory app downloads, registrations, or intrusive paywalls.

The platform is anchored by its flagship 3D title, **Tiny Wheels: City Rush**, alongside an initial portfolio of 15 fully playable original HTML5 & WebGL titles spanning driving, racing, puzzle, action, casual, and sports categories.

---

## 🎮 The Game Portfolio (15 Playable Games)

| # | Game Title | Category | Engine | Tagline | Slug |
|---|------------|----------|--------|---------|------|
| 1 | **Tiny Wheels: City Rush** *(Flagship)* | Driving | Three.js WebGL | Drive. Dodge. Collect. Upgrade. Race Again! | `tiny-wheels` |
| 2 | **Boda Rush: City Rider** | Racing | HTML5 Canvas | Weave through city traffic and deliver express packages! | `boda-rush` |
| 3 | **Highway Rush: Desert Outrun** | Driving | HTML5 Canvas | High-speed desert highway racing with nitro boosts! | `highway-rush` |
| 4 | **Monster Truck Arena** | Driving | HTML5 Canvas | Launch monster trucks over ramps and crush junk cars! | `monster-stunts` |
| 5 | **Traffic Tangle: Gridlock Puzzle** | Puzzle | HTML5 Canvas | Slide vehicles to free the red hero car from traffic gridlock! | `traffic-tangle` |
| 6 | **Safari Rush: Savannah Run** | Action | HTML5 Canvas | Leap over obstacles and dodge rhinos in the golden Serengeti! | `safari-rush` |
| 7 | **Arrow Escape: Maze Puzzle** | Puzzle | HTML5 Canvas | Clear the maze by flying arrows off unobstructed paths! | `arrow-escape` |
| 8 | **Sort Master: Color Cascade** | Puzzle | HTML5 Canvas | Pour colorful liquids between test tubes to sort colors! | `sort-master` |
| 9 | **Fruit Merge: Watermelon Drop** | Puzzle | HTML5 Canvas | Drop cute fruits and merge matching pairs up to Giant Watermelon! | `fruit-merge` |
| 10 | **Block Mania: 10x10 Puzzle** | Puzzle | HTML5 Canvas | Place polyomino blocks on a 10x10 grid to clear lines! | `block-mania` |
| 11 | **Bubble Pop: Arcade Blitz** | Arcade | HTML5 Canvas | Aim, bounce, and pop clusters of 3+ colored ceiling bubbles! | `bubble-pop` |
| 12 | **Street Food Tycoon** | Casual | HTML5 Canvas | Sizzle Rolex wraps, grill beef skewers, and serve hungry patrons! | `street-food-tycoon` |
| 13 | **Penalty Kings: World Cup Shootout** | Sports | HTML5 Canvas | Swipe curve shots past the diving goalie to win the cup! | `penalty-kings` |
| 14 | **Basketball Blitz: Arcade Hoops** | Sports | HTML5 Canvas | 60-second basketball arcade frenzy with moving hoops and streaks! | `basketball-blitz` |
| 15 | **Word Safari: Jungle Word Hunter** | Educational | HTML5 Canvas | Connect letter tiles to find hidden African animal words! | `word-safari` |

---

## 🏛️ Project Architecture

```
motuplay-arcade/
├── apps/
│   └── arcade-web/                 # Astro 5.4 + React + Tailwind Web Portal
│       ├── src/
│       │   ├── layouts/            # Global HTML layouts & meta tags
│       │   ├── components/         # Navbar, Footer, GameCard, ParentalGate
│       │   └── pages/              # Astro static routes (33 static pages)
│       │       ├── index.astro     # Homepage hero & category shelves
│       │       ├── games/[slug].astro # Game player viewport & controls guide
│       │       ├── category/[category].astro # Category browse pages
│       │       ├── guides/         # Editorial game guides & tips
│       │       ├── admin/          # Platform telemetry & game management
│       │       └── privacy.astro   # COPPA & zero-PII privacy policies
│       └── public/
│           ├── playables/          # Standalone playable games (iframes)
│           └── sdk/                # Hosted motuplay-sdk.js
├── packages/
│   └── game-sdk/                   # Shared TypeScript Game SDK & Types
│       ├── src/
│       │   ├── motuplay-sdk.js     # Universal client runtime SDK
│       │   ├── motuplay-sdk.d.ts   # TypeScript definitions
│       │   ├── adapters/           # Poki & CrazyGames export bridges
│       │   ├── monetization/       # Safe H5 Games Ads & Parental Gate
│       │   └── registry/           # Typed manifest schemas for all 15 games
└── games/                          # Source repositories for all 15 standalone games
```

---

## 🚀 Quick Start & Development

### Prerequisites
- Node.js 18+ (tested on Node v20 & v26)
- npm 9+

### Installation & Build
```bash
# Navigate to web application
cd apps/arcade-web

# Install dependencies
npm install

# Start development server (serves at http://localhost:3000)
npm run dev

# Build production static website (dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## 🛡️ Child Safety, Privacy & Monetization Compliance

- **Zero PII Collection**: MotuPlay Arcade does not require registration, track personal identifiers, or record geolocation.
- **COPPA & GDPR-K Compliant**: All game progress, settings, and high scores are preserved strictly on-device using isolated `localStorage`.
- **Parental Gate**: External links and store pages are guarded by age-verification math challenges.
- **Compliant Monetization**: Google AdSense and Google H5 Games Ads integrations are pre-architected with safe bypasses enabled until production publisher verification.

---

## 📚 Technical Documentation Suite

- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — System architecture, iframe sandboxing, and postMessage bridges.
- [`GAME_DEVELOPMENT_STANDARD.md`](./GAME_DEVELOPMENT_STANDARD.md) — Game Quality Standard and requirements for new titles.
- [`MOTUPLAY_SDK_REFERENCE.md`](./MOTUPLAY_SDK_REFERENCE.md) — MotuPlay SDK API documentation.
- [`ADSENSE_READINESS.md`](./ADSENSE_READINESS.md) — Google AdSense compliance checklist and configuration.
- [`H5_GAMES_ADS_INTEGRATION.md`](./H5_GAMES_ADS_INTEGRATION.md) — H5 Games Placement API integration guide.
- [`CHILD_SAFETY_AND_PRIVACY.md`](./CHILD_SAFETY_AND_PRIVACY.md) — Privacy policies and children's safeguards.
- [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md) — Production deployment instructions for Cloudflare Pages / Workers.

---

## 📄 License & Credits

Copyright © 2026 **Potentia Motus Ventures Ltd** / **Potentia Motus Games**. All rights reserved.
All games, original characters, audio synthesis routines, and brand assets are intellectual property of Potentia Motus Ventures Ltd.
