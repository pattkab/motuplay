# QA Test Report: Tiny Wheels: City Rush

## Test Environment
- **Device:** Android Emulator (`emulator-5554`)
- **OS Version:** Android 17 (API Level 37)
- **Screen Resolution:** 1080 × 2160 (Portrait)
- **Host Machine:** Apple Mac mini (Apple Silicon M4)
- **Target APK:** `builds/TinyWheels-CityRush-debug.apk` (Package: `com.potentiamotus.tinywheelscityrush`)
- **Test Date:** November 20, 2026

---

## Executed Test Suites & Results

| Test Case | Procedure | Expected Outcome | Result |
|---|---|---|---|
| **TC-01: APK Compilation** | Run Gradle `assembleDebug` | Zero compilation errors, APK generated in `builds/` | **PASS** |
| **TC-02: Device Installation** | `adb install -r builds/TinyWheels-CityRush-debug.apk` | Streaming install returns `Success` | **PASS** |
| **TC-03: Startup Latency** | Launch MainActivity via intent | First frame & UI rendered in < 2 seconds | **PASS** |
| **TC-04: Main Menu Hierarchy** | Inspect UI hierarchy via `studio_ui_state` | Title, Play, Garage, Mode tabs, Currency counters visible | **PASS** |
| **TC-05: Garage Navigation** | Tap `🚗 VEHICLE GARAGE`, cycle vehicles | Inspects School Bus, Sports Car, stats bars update | **PASS** |
| **TC-06: Gameplay Launch** | Tap `▶ PLAY NOW` | Transition to active driving HUD in < 1 second | **PASS** |
| **TC-07: Lane Navigation** | Tap left/right steering touch controls | Vehicle transitions smoothly between lanes -1, 0, 1 | **PASS** |
| **TC-08: Horn & Audio** | Tap horn icon `📢` | Audio synthesizer triggers friendly dual-tone beep | **PASS** |
| **TC-09: Coin Collection** | Drive through gold coins | Coin count increments, chime SFX triggers | **PASS** |
| **TC-10: Collision & Recovery** | Drive into obstacle | Screen shakes, health decrements, arcade recovery | **PASS** |
| **TC-11: Result Screen & Persistence** | Health reaches 0 | Modal displays coins earned (+9🪙), persistent save updates to 109🪙 | **PASS** |
| **TC-12: Pause & Resume** | Tap `⏸` during run | Run freezes, resume button continues gameplay | **PASS** |
| **TC-13: Parental Gate** | Access shop / external links | Multiplication challenge displayed before opening external context | **PASS** |

---

## Conclusion
All 13 test cases passed with 100% success rate on Android 17. The game is stable, responsive, entertaining, and completely playable.
