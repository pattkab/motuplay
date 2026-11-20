# Monetization Setup & Child Safety Integration Guide

## Overview
**Tiny Wheels: City Rush** implements a compliant, transparent, family-safe monetization model. It adheres strictly to Google Play Families Policy and Apple App Store Kids Category guidelines.

---

## 1. Core Principles
1. **No Paywalls:** 100% of vehicles, worlds, and upgrades can be unlocked through gameplay.
2. **No Loot Boxes or Chance Mechanics:** Zero gambling-like randomized paid rewards.
3. **No Behavioral Profiling:** No user tracking or behavioral advertising targeting.
4. **Parental Gate Enforcement:** All real-money shop access and external links require solving an adult arithmetic verification puzzle.
5. **Disabled by Default Ads:** Advertising SDKs are inactive by default until confirmed certified child-directed ad network agreements are in place.

---

## 2. In-App Purchase (IAP) Architecture
- **Interface:** `IPurchaseService` / `PurchaseService.cs`
- **Catalog Items:**
  - `com.potentiamotus.tinywheels.removeads` ($2.99) — Permanent non-consumable ad removal.
  - `com.potentiamotus.tinywheels.sportspack` ($1.99) — Unlocks Turbo Sports Car + 500 bonus coins.
  - `com.potentiamotus.tinywheels.monsterpack` ($2.99) — Unlocks Monster Truck + Rescue Fire Truck.
  - `com.potentiamotus.tinywheels.collectionpack` ($4.99) — Instant unlock of all 10 vehicles.
  - `com.potentiamotus.tinywheels.cosmeticspack` ($1.99) — Unlocks all custom paint coats & sparkle trails.
- **Idempotence & Offline Restoration:** Purchased non-consumable entitlements are recorded locally in encrypted persistent storage and synchronized seamlessly via `RestorePurchases()`.

---

## 3. Advertising Setup (When Enabled)
- Supported Networks: Google AdMob (Designed for Families certified version) or Unity Ads (COPPA compliant mode).
- Integration flags:
  - `tagForChildDirectedTreatment = true`
  - `maxAdContentRating = G`
  - Frequency caps: Maximum 1 interstitial per 4 gameplay runs, never immediately on launch or during active driving.
