# Tiny Wheels: City Rush — iOS Deployment Guide

## Overview
This directory contains the iOS deployment specifications for **Tiny Wheels: City Rush** on Apple iOS / iPadOS devices.

- **Bundle Identifier:** `com.potentiamotus.tinywheelscityrush`
- **Minimum iOS Version:** iOS 14.0+ (Universal iPhone & iPad)
- **Primary Orientation:** Portrait
- **Graphics API:** Apple Metal
- **Privacy Category:** Apple App Store "Kids Category" compliant (Zero third-party tracking, COPPA-ready)

## Unity Build Pipeline (iOS)
1. Open the project in **Unity 6 LTS**.
2. Select **File > Build Settings...**
3. Choose **iOS** and click **Switch Platform**.
4. Configure Player Settings:
   - Company Name: `Potentia Motus Games`
   - Product Name: `Tiny Wheels: City Rush`
   - Target SDK: `Device SDK`
   - Architecture: `ARM64`
   - Camera Usage Description: *Not required (no camera access)*
5. Click **Build** to generate the Xcode workspace (`build/iOS/Unity-iPhone.xcodeproj`).
6. In Xcode:
   - Select your Apple Developer Signing Certificate & Team.
   - Set provisioning profile.
   - Archive and distribute via TestFlight or App Store Connect.
