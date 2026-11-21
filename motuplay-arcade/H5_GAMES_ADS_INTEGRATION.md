# 🎮 Google H5 Games Ads Integration Manual

> **API**: Google Ad Placement API for HTML5 Games (`window.adsbygoogle`)  
> **Package Implementation**: `packages/game-sdk/src/monetization/h5-ads-service.ts`  
> **Status**: Production-ready service class with automated cooldown throttling & safe fallback.

---

## 1. Overview

Google H5 Games Ads (formerly AdSense for Games) allows web games to serve compliant interstitial and rewarded advertisements seamlessly overlaid within the browser window.

In MotuPlay Arcade, the host portal manages the top-level Google Ad Placement API scripts, while child game iframes communicate ad requests through the `MotuPlay.showAd()` SDK interface.

---

## 2. Technical Implementation Architecture

### A. Host Portal Setup (`apps/arcade-web/src/layouts/Layout.astro`)
When monetization is enabled, the Google H5 script is loaded asynchronously with child-directed settings:

```html
<script
  async
  data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
  data-ad-frequency-hint="120s"
  data-ad-channel="arcade-games"
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js">
</script>
<script>
  window.adsbygoogle = window.adsbygoogle || [];
  window.adBreak = function(o) { window.adsbygoogle.push(o); };
  window.adConfig = function(o) { window.adsbygoogle.push(o); };
</script>
```

### B. H5 Ads Service Class (`packages/game-sdk/src/monetization/h5-ads-service.ts`)
The `H5AdsService` singleton handles:
- **Rate Limiting**: Enforces a minimum 120-second cooldown between non-rewarded ad breaks.
- **Audio Muting**: Dispatches `motuplay:pause` and mutes audio channels before the ad begins, restoring them when the ad closes.
- **Reward Callbacks**: Triggers the reward logic even if the ad fails to fill (to maintain user trust).

```typescript
export class H5AdsService {
  private static lastAdTime = 0;
  private static readonly COOLDOWN_MS = 120000; // 2 minutes

  static async showInterstitial(): Promise<boolean> {
    if (!ADSENSE_CONFIG.adsEnabled) return true;

    const now = Date.now();
    if (now - this.lastAdTime < this.COOLDOWN_MS) {
      console.log('MotuPlay Ads: Skipped due to cooldown');
      return true;
    }

    return new Promise((resolve) => {
      if (typeof window.adBreak === 'function') {
        window.adBreak({
          type: 'next',
          name: 'restart-run',
          beforeAd: () => { window.MotuPlay?.pause(); },
          afterAd: () => { window.MotuPlay?.resume(); },
          adBreakDone: () => {
            this.lastAdTime = Date.now();
            resolve(true);
          }
        });
      } else {
        resolve(true); // Fallback bypass
      }
    });
  }
}
```

---

## 3. Best Practices for Game Developers

1. **Never Call Ads in the Middle of Action**:
   Only request ads at natural game breaks (Game Over screen, Level Transition, or clicking Double Coins).
2. **Handle Interrupted Audio**:
   Always connect game audio mute states to the `MotuPlay.onPause` callback.
3. **Graceful Offline Degradation**:
   Always assume network requests might be blocked by ad-blockers, school firewalls, or offline mode. Never write code that prevents gameplay from continuing if an ad fails.
