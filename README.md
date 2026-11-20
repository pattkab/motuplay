# Tiny Wheels: City Rush 🚗💨

**Drive. Dodge. Collect. Upgrade. Race Again!**

An arcade driving and racing mobile game featuring miniature vehicles, cheerful cartoon cities, modular environments, and family-friendly progression.

- **Publisher:** Potentia Motus Ventures Ltd
- **Portfolio:** Potentia Motus Games
- **Platforms:** Android and iOS
- **Engines & Toolchains:** Unity 6 LTS (URP) & Native Android Studio
- **Architecture:** C# Modular Game Architecture & Standalone Playable WebGL Client

---

## 🎮 Game Modes

1. **Mode A — School Bus Adventure (Flagship Mode)**
   - Drive the cheerful Sunny School Bus through urban zones.
   - Arrive at marked school stops and pick up cartoon passengers.
   - Dodge traffic obstacles, cones, and barriers.
   - Race against the route timer and earn 1, 2, or 3 stars.

2. **Mode B — Endless City Dash**
   - Infinite procedural road generation with guaranteed solvable obstacle patterns.
   - Collect coins, stars, and power-ups (Coin Magnet, Shield, Speed Boost, 2x Multiplier).
   - High score tracking stored locally.

3. **Mode C — Mini Racing Championship**
   - Compact circuit races against 3–5 computer-controlled AI opponents.
   - Dynamic race position tracking (1st, 2nd, 3rd, 4th).
   - Finish-line celebrations and championship trophies.

---

## 🚗 Vehicle Collection (10 Original Stylized Vehicles)

1. **Sunny School Bus** — Cheerful yellow bus, high durability, available from start.
2. **Turbo Sports Car** — Aerodynamic red wedge racer with rear spoiler and top speed.
3. **Cruiser 99 Police Car** — Navy blue squad car with dual flashing emergency lights.
4. **Rescue Fire Truck** — Heavy rescue chassis with emergency ladder and maximum armor.
5. **Big Wheeler Monster Truck** — Giant high-lift tires and bouncy arcade suspension.
6. **Speedy Scooter Motorbike** — Agile orange two-wheeler with instant acceleration.
7. **City Tuk-Tuk** — Three-wheeled open-cabin cruiser with cheerful canopy.
8. **Metro Cab Taxi** — Urban yellow cab with illuminated roof sign.
9. **Sweet Treats Van** — Pastel pink ice cream truck with giant roof cone.
10. **Volt GT Electric Car** — Modern aerodynamic dome with glowing cyan accents.

---

## 🏗️ Project Architecture

```
tiny wheels city rush/
├── Assets/
│   ├── Scripts/
│   │   ├── Core/                # GameManager, SaveManager, CurrencyManager, AudioManager
│   │   ├── Vehicles/            # PlayerVehicleController, VehicleData, AIVehicleController
│   │   ├── Gameplay/            # RoadSegmentGenerator, ObstacleSpawner, Modes
│   │   ├── Procedural/          # VehicleMeshBuilder, EnvironmentMeshBuilder, AudioGenerator
│   │   ├── UI/                  # UIManager, HUDController, GarageUI, ParentalGateUI
│   │   ├── Monetization/        # AdsService, PurchaseService, MonetizationManager
│   │   └── Privacy/             # PrivacyManager (COPPA, Google Play Families compliance)
│   └── Scenes/
│       └── MainGame.unity       # Scene 0 entry point
├── android/                     # Complete Android Studio Gradle Project
│   ├── app/src/main/
│   │   ├── AndroidManifest.xml  # Portrait, Hardware Accelerated, Zero Permissions
│   │   ├── java/                # MainActivity.java (Immersive Sticky Fullscreen)
│   │   └── assets/game/         # Complete Offline 3D Game Client
│   └── build.gradle
├── ios/                         # iOS deployment specifications & Info.plist
├── WebPlayable/                 # Standalone Playable 3D Client (Zero-dependency WebGL)
├── docs/                        # Complete GDD, Monetization, Compliance, QA Reports
└── builds/                      # Tested & Verified Android Debug APK
```

---

## 🚀 How to Run & Test

### 1. Run on Android Device / Emulator
The debug APK is compiled and ready in `builds/`:
```bash
adb install -r builds/TinyWheels-CityRush-debug.apk
adb shell am start -n com.potentiamotus.tinywheelscityrush/.MainActivity
```

### 2. Run in Unity Editor (Unity 6 LTS)
1. Launch **Unity Hub** and click **Open**.
2. Select the `/Volumes/XPATT2/GAMES/tiny wheels city rush` directory.
3. Open `Assets/Scenes/MainGame.unity` and click **Play**.

### 3. Run Instant Browser Playable
Open `WebPlayable/index.html` in Safari, Chrome, Edge, or Firefox. Starts immediately within 2 seconds.

---

## 🛡️ Child Safety & Privacy Compliance

- **Google Play Families & Apple Kids Category Compliant.**
- **Zero PII Collection:** No names, emails, contacts, or location data requested or stored.
- **Local Progression:** All coins, stars, unlocks, and high scores are persisted strictly on-device.
- **Parental Gate:** Protected math verification challenge before store or external link access.
- **Child-Safe Ads Policy:** Ads are disabled by default until verified network compliance is active.
- **Transparent Economy:** All vehicles, cosmetics, and levels can be unlocked entirely through gameplay.
