# @motuplay/game-sdk

Universal Browser Gaming Platform SDK for **MotuPlay Arcade**.

## Features
- **Lifecycle hooks**: `init()`, `gameReady()`, `gameStart()`, `gamePause()`, `gameResume()`, `gameOver()`, `levelComplete()`.
- **Safe Persistence**: Local-only, COPPA/GDPR-K safe storage for user progression, vehicle unlocks, and high scores.
- **Sound Sync**: System-wide audio mute and volume coordination.
- **Monetization abstraction**: Child-safe interstitial and rewarded ad hooks with auto-bypassing fallback.
- **Multi-platform adapters**: Native compatibility with MotuPlay Arcade, CrazyGames, Poki, and GamePix.

## Quick Start
```html
<script src="/sdk/motuplay-sdk.js"></script>
<script>
  MotuPlay.init({ gameId: 'my-game' }).then(info => {
    MotuPlay.gameReady();
  });
</script>
```
