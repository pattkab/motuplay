# 🛡️ Child Safety, Privacy & COPPA Compliance Guide

> **Platform**: MotuPlay Arcade (`motuplay-arcade`)  
> **Publisher**: Potentia Motus Ventures Ltd / Potentia Motus Games  
> **Applicable Laws**: US COPPA (Children’s Online Privacy Protection Act), EU GDPR-K (General Data Protection Regulation for Kids), Google Play Families Policy

---

## 1. Zero-PII Data Policy

MotuPlay Arcade is engineered from the ground up to **collect zero Personally Identifiable Information (PII)** from its players:

- **No User Accounts**: Registration, passwords, email addresses, and phone numbers are completely absent from core gameplay.
- **No Third-Party Analytics Trackers**: No third-party behavior tracking SDKs (e.g. Facebook Pixel, AppsFlyer) are loaded.
- **No Biometric or Voice Recording**: Microphone and camera permissions are never requested.
- **No Geolocation Access**: GPS coordinates and precise locations are never requested or stored.
- **Local Storage Only**: High scores, vehicle customizations, and volume preferences are stored strictly inside the player's local browser memory (`localStorage`). This data never leaves the player's device.

---

## 2. The Parental Verification Gate

To protect young players and provide peace of mind for parents and educators, all links leading to external websites, social channels, or real-money stores are guarded by a **Parental Verification Gate**:

```
┌──────────────────────────────────────────────────────────┐
│                   PARENTAL VERIFICATION                  │
├──────────────────────────────────────────────────────────┤
│  For your family's safety, please ask a parent or adult  │
│  to solve this problem before proceeding:                │
│                                                          │
│                     What is 14 + 19?                     │
│                     [ ____________ ]                     │
│                                                          │
│             [ CANCEL ]            [ VERIFY ]             │
└──────────────────────────────────────────────────────────┘
```

### Technical Specification
- Dynamically generates randomized two-digit arithmetic challenges (e.g. `23 + 17` or `42 - 15`).
- Requires correct input before opening external URLs or store modals.
- Implemented in `apps/arcade-web/src/components/ParentalGate.astro` and `packages/game-sdk/src/monetization/privacy-manager.ts`.

---

## 3. Advertising & Child-Directed Flags

When advertising is enabled:
- All ad tags explicitly pass child-directed flags:
  - `data-ad-frequency-hint="120s"` (caps ad frequency)
  - `tag_for_child_directed_treatment=1` (forces non-personalized ads per COPPA)
  - `tag_for_under_age_of_consent=1` (GDPR-K compliance)
- Contextual ads only; zero behavioral remarketing or cross-site tracking profiles.

---

## 4. Contact & Compliance Officer

For parents, educators, or regulators with questions regarding our child privacy protections:

- **Email**: `privacy@potentiamotus.biz`
- **Corporate Headquarters**: Potentia Motus Ventures Ltd, Kampala, Uganda / London, UK.
- **Official Privacy Policy Page**: Accessible at `/privacy` on the web portal.
