# Game Design Document: Tiny Wheels: City Rush

## 1. Executive Summary
- **Game Title:** Tiny Wheels: City Rush
- **Developer/Publisher:** Potentia Motus Ventures Ltd / Potentia Motus Games
- **Tagline:** Drive. Dodge. Collect. Upgrade. Race Again!
- **Platform:** Android & iOS (Portrait Orientation)
- **Target Audience:** All ages, families, children, and casual mobile gamers
- **Engine:** Unity 6 LTS (URP) & Native Mobile Toolchains

---

## 2. Core Game Loop
1. **Launch:** Player starts game within 2-5 seconds with instant cheerful city view.
2. **Drive:** Vehicle automatically accelerates along a 3-lane road.
3. **Maneuver:** Player swipes or taps to dodge traffic cones, roadwork barriers, and traffic cars.
4. **Collect:** Pick up coins, stars, magnets, shields, and speed boosts.
5. **Objective:** Complete school bus stops, survive endless distances, or finish in top 3 in races.
6. **Reward:** Earn coins, star ratings, and unlockable vehicle upgrades.
7. **Replay:** Instant retry or advance to new missions.

---

## 3. Game Modes
### Mode A: School Bus Adventure
- Flagship educational & fun mode.
- Player guides the Sunny School Bus through urban streets.
- Must pull into marked green bus stop zones in the right lane.
- Timer: 60 seconds.
- 3-Star Rating criteria:
  - 1 Star: Reaching all target bus stops (e.g., 3 stops).
  - 2 Stars: Reaching all stops with > 15s remaining.
  - 3 Stars: Reaching all stops with 0 obstacle collisions.

### Mode B: Endless City Dash
- Infinite procedural road runner.
- Progressive difficulty scaling: vehicle speed and obstacle frequency gently increase over distance.
- Collectible power-ups (Shield, Magnet, Boost, 2x Multiplier).
- High-score tracking stored locally.

### Mode C: Mini Racing Championship
- Arcade circuit sprint against 3–5 computer-controlled AI opponents.
- Opponent rubber-banding ensures close, exciting races.
- Live race position tracking (1st, 2nd, 3rd, 4th).
- Finish line celebration and championship cups.

---

## 4. Vehicle Mechanics & Upgrades
Each vehicle possesses 4 distinct parameters:
1. **Speed (1–10):** Maximum forward velocity.
2. **Acceleration (1–10):** Rate of reaching top speed from stops or bumps.
3. **Handling (1–10):** Horizontal lane transition speed and responsiveness.
4. **Durability/Health (1–5):** Number of collision hits sustained before a run concludes.

Upgrades:
- Stat upgrades (Levels 1–5) cost incrementally scaled coins (e.g. 150 × level).
- All vehicles and upgrades are unlockable purely through gameplay without paying real money.

---

## 5. Visual & Audio Style
- **Graphics:** Stylized low-poly vibrant 3D aesthetic with soft pastel and energetic primary palettes.
- **Lighting:** Soft daylight directional illumination with skybox gradient and gentle fog depth.
- **Audio:** Original procedural synthesizers generating bouncy engine rumbles, cheerful two-tone horn beeps, crisp coin arpeggios, fanfare victory melodies, and upbeat arcade background music loops.
