# 📐 MotuPlay Arcade — Game Development & Quality Standard (GDQS)

> **Standard Version**: 1.0.0  
> **Target Audience**: Internal studios, external HTML5 developers, and publisher partners.  
> **Enforcement**: Mandatory for admission to the MotuPlay Arcade game registry.

---

## 1. Core Principles

Every game admitted into MotuPlay Arcade must provide **instant, high-framerate, family-safe entertainment**. Games that require mandatory downloads, force external account creation, display intrusive tracking popups, or rely on aggressive pay-to-win mechanics will be rejected.

---

## 2. Technical Requirements Checklist

### A. Lifecycle & SDK Compliance
- [x] Must include and initialize the MotuPlay SDK: `<script src="/sdk/motuplay-sdk.js"></script>`
- [x] Must invoke `MotuPlay.init({ gameId: '<slug>' })` on `DOMContentLoaded`.
- [x] Must signal readiness via `MotuPlay.gameReady()` when all assets/shaders are initialized.
- [x] Must signal gameplay start via `MotuPlay.gameStart()` when the player leaves the start screen.
- [x] Must support pausing/resuming via `onPause` and `onResume` callbacks.
- [x] Must report high scores via `MotuPlay.submitScore(score)`.

### B. Display & Viewport
- [x] Must adapt seamlessly to both portrait (mobile) and landscape (desktop/tablet) viewport containers without clipping text or UI buttons.
- [x] Must disable double-tap zoom, pinch zoom, and elastic overscroll:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  ```
- [x] Must prevent default context menu (`oncontextmenu="return false;"`) and text selection on game canvases.

### C. Input & Controls
- [x] Must support both **Touch Gestures** (on-screen buttons / swipe / drag) and **Keyboard / Mouse** equivalents.
- [x] Keyboard mapping standard:
  - Movement: Arrow Keys and WASD
  - Primary Action / Jump / Shoot: Space Bar or Left Mouse Click
  - Pause: Escape or P Key
  - Horn / Secondary: H Key
- [x] Touch buttons must have a minimum interactive tap target of 48x48 CSS pixels.

### D. Audio Architecture
- [x] Must not autoplay loud sound prior to the first user gesture (to comply with browser Web Audio autoplay policies).
- [x] Must support muted mode (`MotuPlay.isMuted`) and respect user audio volume settings.
- [x] Recommended practice: Synthesize procedural audio effects via the Web Audio API (`AudioContext`) to eliminate external audio loading delays and network dependency errors.

### E. Performance & Asset Budget
- [x] Initial download bundle size must not exceed **5 MB** (prefer < 1 MB for lightweight 2D canvas games).
- [x] Target frame rate: **60 FPS** sustained on mid-tier mobile hardware.
- [x] Memory footprint: Max 120 MB RAM usage during sustained gameplay.
- [x] Zero memory leaks on restart / level retry cycles.

---

## 3. Game Design & Playability Rules

1. **Five-Second Rule**: The player must be able to start an active gameplay run within five seconds of loading the game. Never show unskippable logo animations, long intro movies, or tutorial walls of text.
2. **Instant Tutorial by Play**: Mechanics should be intuitive. Teach controls using brief on-screen indicators (e.g., "◀ / ▶ to Steer") rather than interactive modal interruptions.
3. **Rewarding Progression**: Even on failed runs, players should earn virtual coins or distance metrics that feel like meaningful progress.
4. **No Forced Ads on First Launch**: Never trigger an interstitial advertisement immediately upon loading the game or during the player's very first game run.
5. **Age-Appropriate Content**: Games must be suitable for all ages. Zero realistic violence, gore, gambling mechanics, or adult themes.
