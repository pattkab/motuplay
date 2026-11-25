# MotuPlay Game Development Standard (v2.0)

**Owner:** Potentia Motus Ventures Ltd / Potentia Motus Games  
**Target Platform:** MotuPlay Arcade (https://motuplay.com)  

---

## 1. Principles & Philosophy

Every game deployed on MotuPlay must satisfy four pillars:

1. **Lifelike & Satisfying Gameplay First:** Physics, responsiveness, and tactile polish take precedence over static decoration.
2. **Minimalist, Professional Interface:** Zero emoji crutches for icons, no redundant cards, no verbose instructions, short action-oriented verbs.
3. **Mobile-First Responsive Architecture:** Support portrait/landscape naturally, respect device notches, and prevent browser gesture interference.
4. **Universal Integration:** All games must integrate the standardized MotuPlay SDK, Shell, and Audio engines.

---

## 2. Minimal UI Rules

- **Button Labels:** Use concise action verbs:
  - Good: `Play`, `Shoot`, `Restart`, `Resume`, `Pause`, `Next`
  - Bad: `Click here to start playing this exciting game`
- **In-Game HUD:** Keep HUD elements inside compact, semi-transparent `.hud-pill` containers. Never block critical gameplay space.
- **Tutorials:** First-time interactive hints only. Use auto-dismissing toast pills or visual demonstration overlays. Never display permanent text tutorials on screen during active play.
- **Iconography:** Use clean SVG vector graphics (pause, play, audio, settings, fullscreen). **Never use emojis as icons or game characters.**

---

## 3. Universal MotuPlay Game Shell (`/sdk/motuplay-shell.js`)

All games must link and initialize `MotuShell`:

```html
<link rel="stylesheet" href="/sdk/motuplay-shell.css">
<script src="/sdk/motuplay-sdk.js"></script>
<script src="/sdk/motuplay-audio.js"></script>
<script src="/sdk/motuplay-shell.js"></script>
```

### Initialization

```javascript
window.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Core SDK
  if (typeof MotuPlay !== 'undefined') {
    MotuPlay.init({ gameId: 'my-game-slug' }).then(() => MotuPlay.gameReady());
  }

  // 2. Initialize MotuShell
  if (typeof MotuShell !== 'undefined') {
    MotuShell.init({
      gameName: 'My Game Title',
      tutorial: 'Short one-sentence how to play hint.',
      onPause: () => {
        // Pause physics and animation loops
      },
      onResume: () => {
        // Resume physics and animation loops
      },
      onRestart: () => {
        // Reset level state
      },
      onQualityChange: (quality) => {
        // Adjust graphics quality: 'low' | 'medium' | 'high' | 'ultra'
        const config = MotuShell.getQualityConfig();
        // apply config.dpr, config.particles, config.shadowMap, etc.
      }
    });
  }
});
```

### Supported Quality Levels

| Level | Target DPR | Shadow Map | Particle Budget | Update Step |
|---|---|---|---|---|
| `low` | 1.0 | Disabled | 35% | 30 Hz fixed |
| `medium` | min(DPR, 1.25) | 1024x1024 | 70% | 60 Hz |
| `high` | min(DPR, 1.75) | 2048x2048 | 100% | 60 Hz |
| `ultra` | min(DPR, 2.0) | 2048x2048 | 140% | 60/120 Hz |

---

## 4. Procedural Audio Engine (`/sdk/motuplay-audio.js`)

To ensure instantaneous loading without large MP3/OGG downloads, games must use `MotuAudio`:

```javascript
// Initialize on first user interaction
MotuAudio.init();

// Vehicle sounds
MotuAudio.playEngineSound(pitch, volume);
MotuAudio.playScreech();
MotuAudio.playHorn();

// Action & Sports sounds
MotuAudio.playWhoosh();
MotuAudio.playImpact();
MotuAudio.playClick();
MotuAudio.playSuccess();

// Custom synthesis
MotuAudio.playTone(frequency, waveform, duration);
```

---

## 5. Mobile & Viewport Guidelines

- Viewport meta tag must be configured:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  ```
- Canvas elements must enforce:
  ```css
  canvas {
    touch-action: none;
    -webkit-touch-callout: none;
    user-select: none;
    -webkit-user-select: none;
  }
  ```
- Multi-touch inputs must call `e.preventDefault()` on active canvas `touchstart` and `touchmove` listeners.

---

## 6. Asset Guidelines & Legal Compliance

- All assets (textures, 3D models, fonts, audio) must be legally sourced from approved repositories (Poly Haven, ambientCG, Kenney, Quaternius, or proprietary original creations).
- Every asset must be catalogued in `ASSET_REGISTER.md` with:
  - Asset Name & File Path
  - Author / Creator
  - Source URL
  - License Type (e.g., CC0, MIT, Apache 2.0)
  - Attribution Notice (if required by license)
- **Cover Artwork Requirements:**
  - Standard Cover: `1200x675` WebP (16:9 ratio, high quality, real in-game 3D rendering)
  - Standard Thumbnail: `600x338` WebP (16:9 ratio, optimized under 75KB)
