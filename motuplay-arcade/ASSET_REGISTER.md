# MotuPlay Arcade 2.0 — Asset Licensing Register

This register documents all graphics, audio synthesizers, 3D models, textures, typography, and procedural systems utilized across MotuPlay Arcade.

All assets adhere strictly to commercial-friendly licenses (MIT, CC0 1.0 Universal, Apache 2.0, SIL Open Font License 1.1) or are original proprietary creations of **Potentia Motus Ventures Ltd**. No copyright-infringing characters, commercial audio recordings, or proprietary trademarks are used.

---

## 1. Visual & Graphics Assets

| Asset Name | Source / Author | License | Attribution Requirements | Modifications | Project Location |
|---|---|---|---|---|---|
| **15 Game Cover Artworks (1200x675)** | Original Potentia Motus Games Vector & WebP Graphics Pipeline | Proprietary / MotuPlay | © 2026 Potentia Motus Ventures Ltd | Custom vector scene composition, dynamic lighting, high-compression WebP conversion | `apps/arcade-web/public/images/games/*-cover.webp` |
| **15 Game Thumbnail Artworks (600x338)** | Original Potentia Motus Games Vector & WebP Graphics Pipeline | Proprietary / MotuPlay | © 2026 Potentia Motus Ventures Ltd | Downscaled, optimized for responsive grid cards with WebP compression | `apps/arcade-web/public/images/games/*-thumb.webp` |
| **Brand Icon & Monogram** | Original Potentia Motus Design | Proprietary / MotuPlay | © 2026 Potentia Motus Ventures Ltd | Scalable vector graphic for navbar, favicon, and brand badges | `apps/arcade-web/public/favicon.svg` |
| **Three.js WebGL Engine** | Three.js Authors (Mr.doob) | MIT License | "Copyright © 2010-2026 three.js authors" | Bundled minified release for high-performance 3D rendering | `games/tiny-wheels/three.min.js`, `apps/arcade-web/public/playables/tiny-wheels/three.min.js` |
| **Visual FX Engine (`motuplay-fx.js`)** | Original Potentia Motus Games | MIT License | Potentia Motus Ventures Ltd | Procedural particle bursts, speed lines, floating text, and screen shake | `apps/arcade-web/public/sdk/motuplay-fx.js` |
| **Minimal Game Shell UI (`motuplay-shell.css/js`)** | Original Potentia Motus Games | MIT License | Potentia Motus Ventures Ltd | Clean SVG icons, HUD controls, responsive modal overlays | `apps/arcade-web/public/sdk/motuplay-shell.*` |

---

## 2. Audio & Sound Design

| Asset Name | Source / Author | License | Attribution Requirements | Modifications | Project Location |
|---|---|---|---|---|---|
| **Universal Audio Engine (`motuplay-audio.js`)** | Original Potentia Motus Procedural Web Audio Engine | MIT License | Potentia Motus Ventures Ltd | Synthesized real-time dual-tone coin pickup, engine RPM modulation, horns, impacts, cooking sizzle, crowd cheers, whistle, and fanfare | `apps/arcade-web/public/sdk/motuplay-audio.js` |
| **BGM Themes (Arcade, Driving, Chill)** | Original Procedural Web Audio Arpeggiators | MIT License | Potentia Motus Ventures Ltd | Zero-bandwidth real-time synthesized melodic loops adhering to browser autoplay policies | Embedded in `motuplay-audio.js` |

---

## 3. Typography & Fonts

| Font Family | Author / Foundry | License | Usage | Project Location |
|---|---|---|---|---|
| **Orbitron** | Matt McInerney / The League of Moveable Type | SIL Open Font License 1.1 | Display headings, arcade titles, HUD badges | Google Fonts CDN |
| **Outfit** | Onsen Hooja / Rodrigo Fuenzalida | SIL Open Font License 1.1 | Primary platform typography, UI text, buttons | Google Fonts CDN |

---

## 4. Compliance & Verification

- **Third-Party Commercial Compliance**: Verified clean. Zero proprietary assets, copyrighted characters, or unlicensed audio samples.
- **COPPA & GDPR-K**: No third-party tracking pixels or fingerprinting libraries.
- **Performance Budget**: All thumbnails and covers are compressed WebP with total page asset budgets well under 1.5 MB.
