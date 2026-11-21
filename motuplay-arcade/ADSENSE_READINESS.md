# 💼 Google AdSense & Monetization Readiness Plan

> **Platform**: MotuPlay Arcade (`motuplay-arcade`)  
> **Corporate Publisher**: Potentia Motus Ventures Ltd / Potentia Motus Games  
> **Status**: Monetization architecture fully implemented; live ads safely disabled pending account review.

---

## 1. Compliance Architecture & Default Safety

To safeguard the user experience, maintain strict COPPA/GDPR-K compliance, and prevent policy violations before domain ownership is verified, MotuPlay Arcade adheres to a **Safe-by-Default** monetization posture:

1. **`ADS_ENABLED = false`**:
   Configured in `packages/game-sdk/src/monetization/adsense-config.ts` and `apps/arcade-web/src/pages/admin/index.astro`.
2. **Safe Fallback Bypass**:
   When a game calls `MotuPlay.showAd('rewarded')` or `MotuPlay.showAd('interstitial')`, the SDK immediately resolves successfully (`{ success: true, rewarded: true }`), ensuring players never experience frozen screens or missing reward items.
3. **No Placeholders or Blank Ad Boxes**:
   Per Google AdSense policies, empty ad containers that push layout or look like broken elements are forbidden. Unpopulated ad slots are completely suppressed in the HTML markup until valid client IDs are configured.

---

## 2. Ad Formats & Placement Guidelines

When live monetization is activated, MotuPlay Arcade supports three compliant ad formats:

### Format A — Google H5 Games Ads (Ad Placement API)
- **Technology**: Google Ad Placement API (`window.adsbygoogle.push({ ... })`).
- **Trigger**: Natural breaks between game runs (e.g. after player wrecks in Tiny Wheels or completes a level in Traffic Tangle).
- **Rules**:
  - Minimum 120-second cooldown between interstitial breaks.
  - No ads on first gameplay launch or during active steering/puzzle inputs.
  - Mutes game audio automatically during ad playback.

### Format B — Rewarded Video Placements
- **Purpose**: Optional player-initiated bonus rewards (e.g. revive vehicle, 2x coins, extra 30s shift timer in Street Food Tycoon).
- **Player Consent**: Explicitly initiated by tapping a button marked with a video icon (▶).
- **Safety**: Unconditionally awards virtual items regardless of ad load success.

### Format C — Portal Sidebar & Footer Display Banners
- **Location**: Non-intrusive positions below the game iframe and on editorial guides.
- **Rule**: Minimum 100px clearance from the game canvas container to prevent accidental clicks.

---

## 3. Publisher Checklist for Launching Live Monetization

Before setting `ADS_ENABLED = true`:

1. [ ] **Domain Verification**: Verify ownership of the registered domain in Google Search Console.
2. [ ] **AdSense Account Approval**: Submit domain for review in the Google AdSense dashboard.
3. [ ] **Publish `ads.txt`**: Place the validated `ads.txt` file at `apps/arcade-web/public/ads.txt`:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
4. [ ] **Update Configuration**:
   Update `packages/game-sdk/src/monetization/adsense-config.ts`:
   ```typescript
   export const ADSENSE_CONFIG = {
     publisherId: 'pub-XXXXXXXXXXXXXXXX', // Real publisher ID
     adsEnabled: true,
     h5GamesAdsEnabled: true,
     coppaCompliantMode: true // Enforces non-personalized ads (NPA)
   };
   ```
5. [ ] **Parental Verification Gate**: Verify that store links and external purchase opportunities trigger the math challenge dialog.
