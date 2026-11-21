# 🏛️ MotuPlay Arcade — Technical Architecture Specification

> **Platform**: MotuPlay Arcade (`motuplay-arcade`)  
> **Entity**: Potentia Motus Ventures Ltd / Potentia Motus Games  
> **Revision**: 1.0.0 (Production Release)

---

## 1. Architectural Philosophy & Principles

MotuPlay Arcade is built on five core architectural pillars:
1. **Zero-Latency Static Generation**: Pre-rendering all catalog pages, category listings, and game metadata using Astro 5 static site generation (SSG) to achieve sub-100ms Time-to-First-Byte (TTFB) on global CDN edge nodes.
2. **Deterministic Sandboxed Execution**: Every game runs inside an isolated iframe with well-defined permissions (`allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"`), preventing cross-game memory leaks, namespace collisions, or unauthorized DOM access.
3. **Offline-First & On-Device Persistence**: Zero user accounts or backend database requests are required to play. High scores, unlocked vehicles, and audio preferences persist locally via scoped `localStorage` keys (`MotuPlay_<gameId>_<key>`).
4. **Resilient Two-Way Message Bridge**: Communication between host portal and game playables is mediated via a validated `postMessage` protocol with origin verification.
5. **COPPA / Child-Safe Compliance by Architecture**: The system collects zero personally identifiable information (PII). Monetization scripts (Google AdSense, H5 Games Ads) operate with non-personalized ad flags and automatic parental challenge gates.

---

## 2. Platform Component Topology

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            PLAYER BROWSER CLIENT                            │
├─────────────────────────────────────────────────────────────────────────────┤
│  Astro Web Portal (Host Window: /games/[slug])                              │
│  ├── SEO & Meta Tags (Schema.org VideoGame JSON-LD, OpenGraph)              │
│  ├── Viewport Shell (Header, Fullscreen Toggle, Restart Button, Audio Sync) │
│  ├── Editorial Guides & Controls Card                                       │
│  └── Parental Gate Verification Modal                                       │
│                                                                             │
│      ↕ bidirectional postMessage bridge ('motuplay:ready', 'motuplay:score')│
│                                                                             │
│  Game Iframe Sandbox (/playables/[slug]/index.html)                         │
│  ├── Game Engine (Three.js WebGL or Responsive HTML5 Canvas 2D)             │
│  ├── Procedural Audio Synthesizer (Web Audio API - Oscillator / Gain Nodes) │
│  └── MotuPlay SDK Runtime (motuplay-sdk.js)                                 │
│      ├── Lifecycle Dispatcher (init, ready, start, pause, resume, gameOver) │
│      ├── Storage Adapter (localStorage / IndexedDB)                         │
│      └── Platform Export Adapters (Poki & CrazyGames Bridges)               │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
                   Static Hosting / CDN (Cloudflare Pages)
                   ├── Edge Cache (dist/ static bundle)
                   ├── Brotli & Gzip Compression
                   └── Global Anycast Routing (<50ms latency)
```

---

## 3. Communication Bridge Specification

The `MotuPlay` SDK (`motuplay-sdk.js`) and host portal communicate using JSON-serialized messages over window `postMessage`.

### Message Envelope Structure
```typescript
interface MotuPlayMessage {
  type: string;
  gameId: string;
  payload?: Record<string, any>;
  timestamp: number;
}
```

### Standard Event Matrix

| Event Name | Direction | Payload | Description |
|------------|-----------|---------|-------------|
| `motuplay:init` | Host → Game | `{ isMuted: boolean, sfxVol: number }` | Informs game of platform sound preferences. |
| `motuplay:ready` | Game → Host | `{ version: string, engine: string }` | Game engine finished loading assets and is ready. |
| `motuplay:start` | Game → Host | `{ timestamp: number }` | Gameplay has actively begun (menu exited). |
| `motuplay:pause` | Host ↔ Game | `{}` | Requests or acknowledges game pause. |
| `motuplay:resume` | Host ↔ Game | `{}` | Resumes paused gameplay. |
| `motuplay:score` | Game → Host | `{ score: number }` | Reports high score or run score for leaderboard. |
| `motuplay:gameOver` | Game → Host | `{ score: number, stats?: any }` | Reports end of run; host displays replay & rewards. |
| `motuplay:requestAd` | Game → Host | `{ adType: 'interstitial' \| 'rewarded' }` | Requests an ad insertion point. |
| `motuplay:adComplete`| Host → Game | `{ success: boolean, reward: boolean }` | Notifies game that ad closed; game resumes/rewards. |

---

## 4. Storage & Persistence Schema

To ensure privacy compliance and prevent storage cross-contamination, all keys in `localStorage` are prefixed:

```
MotuPlay_<gameId>_saveState  -> JSON-serialized game progress / unlocks
MotuPlay_<gameId>_highScore  -> Integer best score
MotuPlay_global_soundMuted   -> Boolean audio mute flag
MotuPlay_global_sfxVol       -> Float 0.0 - 1.0 sound effects volume
MotuPlay_global_musicVol     -> Float 0.0 - 1.0 background music volume
MotuPlay_portal_favorites    -> Array of favorited game slugs
MotuPlay_portal_recentlyPlayed -> Array of recently accessed game slugs with timestamps
```

---

## 5. Security & Isolation Controls

1. **Sandboxed Iframes**:
   Games are served from dedicated static sub-paths (`/playables/<slug>/index.html`) without cookies, session tokens, or credentials passed in URL query parameters.
2. **Cross-Origin Resiliency**:
   When embedded on third-party publisher portals (CrazyGames, Poki, or schools), `motuplay-sdk.js` detects whether `window.top !== window.self`. If the parent origin does not respond to handshake messages, the SDK seamlessly falls back to standalone local mode.
3. **No Dynamic Code Injection**:
   All games use static JavaScript code without `eval()`, `new Function()`, or unvetted external CDN script tags. Audio is generated natively via the Web Audio API without fetching external `.mp3` files from untrusted third parties.
