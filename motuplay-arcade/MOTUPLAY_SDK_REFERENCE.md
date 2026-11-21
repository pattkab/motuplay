# 📖 MotuPlay SDK Reference Manual

> **Library**: `motuplay-sdk.js`  
> **TypeScript Definitions**: `motuplay-sdk.d.ts`  
> **Version**: 1.0.0  
> **Namespace**: `window.MotuPlay`

---

## 1. Quick Integration Guide

Include the SDK script tag in the `<head>` or at the beginning of the `<body>` of your game's `index.html`:

```html
<script src="/sdk/motuplay-sdk.js"></script>
<script>
  window.addEventListener('DOMContentLoaded', () => {
    MotuPlay.init({
      gameId: 'your-game-slug',
      onPause: () => {
        // Pause game physics & animation loops
      },
      onResume: () => {
        // Resume game loops
      }
    }).then((platformInfo) => {
      console.log('MotuPlay initialized on', platformInfo.platform);
      MotuPlay.gameReady();
    });
  });
</script>
```

---

## 2. API Specification

### `MotuPlay.init(config): Promise<PlatformInfo>`
Initializes the SDK session. Automatically binds host `postMessage` listeners and connects to local storage.

**Parameters:**
- `config.gameId` *(string, required)*: Unique identifier matching the registry manifest.
- `config.onPause` *(function, optional)*: Callback triggered when host portal pauses the game (e.g. ad display, browser tab switch).
- `config.onResume` *(function, optional)*: Callback triggered when host portal resumes the game.
- `config.onMute` *(function, optional)*: Callback triggered when sound preferences toggle.

---

### `MotuPlay.gameReady()`
Signals to the host portal that all assets, 3D meshes, textures, and canvas contexts have loaded and the game menu is visible.

---

### `MotuPlay.gameStart()`
Signals that the player pressed "Play" and active gameplay has commenced. Disables portal scrolling and focuses game canvas.

---

### `MotuPlay.submitScore(score: number): Promise<boolean>`
Submits the player's run score. Automatically records local high score if the score exceeds the previous record and dispatches `motuplay:score` to the parent window.

---

### `MotuPlay.gameOver(summary: Record<string, any>)`
Notifies the platform that the player's vehicle wrecked, lives reached zero, or timer expired. Includes run metrics (e.g., `{ score: 1420, deliveries: 4, distance: 850 }`).

---

### `MotuPlay.saveProgress(key: string, data: any): Promise<boolean>`
Persists game data (e.g. unlocked vehicles, level stars, customization colors) into the game's scoped `localStorage` bucket.

```javascript
MotuPlay.saveProgress('garageState', {
  selectedVehicle: 'school-bus',
  unlockedVehicles: ['school-bus', 'sports-car'],
  coins: 450
});
```

---

### `MotuPlay.loadProgress(key: string, defaultValue?: any): Promise<any>`
Retrieves previously saved data from the game's scoped bucket. Returns `defaultValue` if no save exists.

```javascript
const saved = await MotuPlay.loadProgress('garageState', null);
if (saved) {
  playerCoins = saved.coins;
}
```

---

### `MotuPlay.showAd(type?: 'interstitial' | 'rewarded'): Promise<AdResult>`
Requests an advertisement placement from the platform. Resolves with `{ success: boolean, rewarded: boolean }`.
If ads are currently disabled or the user is offline, the promise resolves immediately with `{ success: true, rewarded: true }` without disrupting gameplay.

---

### `MotuPlay.returnToArcade()`
Sends a request to the parent host window to navigate back to the arcade homepage.

---

## 3. Platform Export Adapters

MotuPlay SDK includes built-in shim adapters that map foreign game portal APIs to MotuPlay calls for frictionless multi-platform distribution:

### CrazyGames Bridge (`window.CrazyGames.SDK`)
```javascript
// Automatically handled by MotuPlay SDK:
window.CrazyGames.SDK.game.gameplayStart() -> MotuPlay.gameStart()
window.CrazyGames.SDK.game.gameplayStop()  -> MotuPlay.gameOver()
window.CrazyGames.SDK.ad.requestAd()      -> MotuPlay.showAd('interstitial')
```

### Poki Bridge (`window.PokiSDK`)
```javascript
// Automatically handled by MotuPlay SDK:
window.PokiSDK.gameplayStart()            -> MotuPlay.gameStart()
window.PokiSDK.gameplayStop()             -> MotuPlay.gameOver()
window.PokiSDK.commercialBreak()          -> MotuPlay.showAd('interstitial')
window.PokiSDK.rewardedBreak()            -> MotuPlay.showAd('rewarded')
```
