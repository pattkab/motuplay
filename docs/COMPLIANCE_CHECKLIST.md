# Compliance & Privacy Review Checklist

## Target Regulations
- **US:** Children's Online Privacy Protection Act (COPPA)
- **EU/UK:** GDPR-K (General Data Protection Regulation for Kids)
- **Google Play:** Google Play Families Policy Requirements
- **Apple:** Apple App Store Kids Category Guidelines (Section 1.3 & 5.1.4)

---

## Compliance Audit Checklist

| Item | Requirement | Status | Verification Detail |
|---|---|---|---|
| **Zero PII Collection** | Do not collect names, emails, addresses, phones, or device IDs. | **PASSED** | No sign-in, no registration, no tracking SDKs. |
| **No Location Access** | No GPS, coarse location, or IP geolocation requests. | **PASSED** | Manifest contains zero location permissions. |
| **Local-Only Storage** | Game saves, stats, and coins stored locally on device. | **PASSED** | `SaveManager` stores data via local persistent storage. |
| **No Social Features** | No chat, forums, multiplayer matchmaking, or user profiles. | **PASSED** | Single-player arcade gameplay with local AI opponents. |
| **Parental Gate** | Adult verification required before purchases or outbound links. | **PASSED** | `ParentalGateUI` displays dynamic multiplication challenge. |
| **Child-Safe Ads** | Ads disabled by default; non-personalized when active. | **PASSED** | `AdsService` enforces `areAdsEnabled = false` default. |
| **Transparent Pricing** | Clear display of localized store pricing without deceptive UX. | **PASSED** | Store shows localized currency amounts retrieved via store API. |
| **No Loot Boxes** | No paid random-chance rewards or gambling simulators. | **PASSED** | Only direct vehicle packs and non-consumable entitlements. |
| **Privacy Policy Link** | Publicly accessible policy explaining data practices. | **PASSED** | Dedicated link protected behind parental gate in Settings. |

---

## Data Safety Disclosures (Google Play & App Store)
- **Data Collected:** None.
- **Data Shared:** None.
- **Security Practices:** Encrypted communication if connecting to official storefront APIs; local storage for all game state.
- **Children's Privacy:** "Our app is designed for children and does not collect any personal information."
