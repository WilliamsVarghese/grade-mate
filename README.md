<div align="center">

<img src="./public/logo.png" alt="GradeMate Logo" width="128" height="128" />

# GradeMate

**Offline-first academic companion, internal marks calculator, encrypted notes & passwords vault, and exam scheduler for Web & Android.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Capacitor](https://img.shields.io/badge/Capacitor-8-119EFF?style=flat-square&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Android APK](https://img.shields.io/badge/Android-Offline_APK-3DDC84?style=flat-square&logo=android&logoColor=black)](https://github.com/WilliamsVarghese/grade-mate/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](https://opensource.org/licenses/MIT)

[Overview](#overview) • [Visual Showcase](#visual-showcase) • [Key Features](#key-features) • [Tech Stack](#tech-stack) • [Getting Started](#getting-started) • [Android APK Build](#android-apk-build)

</div>

---

## Overview

**GradeMate** (`com.grademate.app`) is a privacy-focused, offline-first student productivity application built with React, Vite, Tailwind CSS, and Capacitor 8. Designed to run seamlessly both in modern browsers and as a native Android APK, GradeMate keeps all academic records, credentials, and schedules stored strictly on your device—with zero external backend or cloud tracking.

Starting cleanly with a blank slate on first launch (`src/utils/initialData.js`), new users can personalize their profile, track CGPA and credits, compute internal marks across evaluation schemes, safeguard sensitive notes and passwords behind SHA-256 PIN + biometric authentication, and receive scheduled exam reminders with custom native sound alerts.

---

## Visual Showcase

### Academic Dashboard (Desktop & Mobile)

<table>
  <tr>
    <td width="68%" valign="top">
      <img src="./docs/screenshots/dashboard.png" alt="GradeMate Desktop Dashboard" />
      <p align="center"><em>Desktop Dashboard — CGPA hero summary, minor/elective tracking, and editable Student Bio-Data &amp; Links</em></p>
    </td>
    <td width="32%" valign="top">
      <img src="./docs/screenshots/mobile-dashboard.png" alt="GradeMate Mobile Dashboard" />
      <p align="center"><em>Mobile View — Responsive header, CGPA card, and floating bottom navigation</em></p>
    </td>
  </tr>
</table>

### Security, Calculators, Notes & Calendar

<table>
  <tr>
    <td width="34%" valign="top">
      <img src="./docs/screenshots/lock-screen.png" alt="GradeMate Encrypted Lock Screen" />
      <p align="center"><em>Encrypted Lock Screen — SHA-256 PIN keypad &amp; native biometric unlock</em></p>
    </td>
    <td width="66%" valign="top">
      <img src="./docs/screenshots/calculator.png" alt="Internal Marks Calculator Modal" />
      <p align="center"><em>Internal Marks Calculator — Supports 40/50 total modes, CAT conversion, attendance, assignments, and project evaluation</em></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/screenshots/notes.png" alt="Notes and Passwords Vault" />
      <p align="center"><em>Notes &amp; Passwords Vault — Instant search, pinned items, custom subject tags, and scheduled reminder pills</em></p>
    </td>
    <td width="50%" valign="top">
      <img src="./docs/screenshots/calendar.png" alt="Academic Calendar and Notifications" />
      <p align="center"><em>Academic Calendar — Monthly grid with color-coded Exam &amp; Assignment indicators and alert tracking</em></p>
    </td>
  </tr>
</table>

---

## Key Features

### Privacy & Device-Level Security
- **Encrypted App Lock (`src/context/AppLockContext.jsx`)**: Protects your workspace on startup with SHA-256 PIN hashing (`grademate_pin_hash_v1`, default PIN `1234` until customized).
- **Native Biometric Unlock**: Integrates Android `BiometricPrompt` via `@capgo/capacitor-native-biometric` (with WebAuthn fallback on supported browsers).
- **100% Local Persistence (`src/services/storageService.js`)**: Student settings, notes, passwords, subjects, and schedules live exclusively in device `localStorage`.

### Academic Tracking & Marks Computation
- **CGPA & Credit Hero Card**: Displays current CGPA (`/ 10.0`), earned credits, and Minor / Elective / Open Elective tracking at a glance.
- **Internal Marks Calculator**: Dedicated calculation modal supporting both **40 Marks** and **50 Marks** totals, automatic CAT scaling (`12.5` / `7.5`), Attendance, Assignment, CAT 1 & CAT 2 breakdown, and Project Evaluation scoring.
- **Student Bio-Data & Quick Links**: Store personal academic details and external links (such as LinkedIn or portfolio profiles) with quick copy-link or open actions straight from the dashboard.

### Notes Vault, Calendar & Sound Alerts
- **Notes & Passwords Manager**: Switch cleanly between academic notes and encrypted credential entries with a sliding toggle, search bar, pinned cards, user-defined free-text subject labels, and reminder tags.
- **Academic Calendar**: Visual monthly overview distinguishing **Exams** and **Assignments** with color-coded markers alongside upcoming notifications.
- **Native Sound Notifications (`src/services/notificationService.js`)**:
  - **Android**: Schedules exact local alarms (`SCHEDULE_EXACT_ALARM`, `POST_NOTIFICATIONS`) via `@capacitor/local-notifications` using dedicated channel `grademate_reminders_sound_v1` and custom alert tone (`grademate_alert.wav`).
  - **Browser**: Falls back seamlessly to the Web Notifications API paired with a synthesized Web Audio chime.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React `18.3` + React Router DOM `6.26` |
| **Build Tooling** | Vite `5.4` |
| **Styling & UI** | Tailwind CSS `3.4`, `clsx`, `tailwind-merge`, Lucide React |
| **Charts** | Recharts `2.13` |
| **Mobile Runtime** | Capacitor `8` (`@capacitor/core`, `@capacitor/android`) |
| **Native Capabilities** | `@capacitor/local-notifications` `8.3`, `@capgo/capacitor-native-biometric` `8.9` |
| **CI/CD** | GitHub Actions (Node `22`, Java `21` Temurin, Gradle Debug APK) |

---

## Project Structure

```text
grade-mate/
├── .github/workflows/
│   └── build-apk.yml                # Automated GitHub Actions Android APK workflow
├── android/                         # Native Capacitor Android project & Gradle config
│   └── app/src/main/
│       ├── AndroidManifest.xml      # Biometric, exact alarm & notification permissions
│       └── res/raw/grademate_alert.wav
├── docs/screenshots/                # README showcase screenshots (excluded from web dist)
├── public/
│   └── logo.png                     # GradeMate GM application icon
├── src/
│   ├── context/AppLockContext.jsx   # SHA-256 PIN + biometric authentication context
│   ├── services/
│   │   ├── storageService.js        # LocalStorage persistence layer
│   │   └── notificationService.js   # Native Android & Web notification scheduler
│   └── utils/initialData.js         # Clean first-launch defaults for new users
├── capacitor.config.json            # Capacitor appId, webDir & LocalNotifications config
└── package.json                     # Dependencies and npm scripts
```

---

## Getting Started

### Prerequisites
- **Node.js** `20+` (CI builds on Node `22`)
- **npm**
- *(Optional for local Android builds)* **Android Studio / Android SDK** & **JDK 21**

### Local Web Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/WilliamsVarghese/grade-mate.git
   cd grade-mate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Create a production bundle**
   ```bash
   npm run build
   ```
   To inspect the production build locally, run `npm run preview`.

---

## Android APK Build

### Option 1: Download Prebuilt APK from GitHub Actions
Every push to `main` (or manual `workflow_dispatch`) triggers `.github/workflows/build-apk.yml` to compile an offline Android Debug APK:
1. Open the repository's **Actions** tab on GitHub.
2. Select the latest successful **Build Android APK** workflow run.
3. Download the **`GradeMate-Debug-APK`** artifact containing `app-debug.apk`.
4. Transfer and install `app-debug.apk` on your Android device *(allow installs from unknown sources if prompted)*.

### Option 2: Build Locally via Capacitor
```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```
The compiled APK will be generated at:
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Default Lock PIN

On a clean installation, the app lock defaults to **`1234`**. Update your PIN and configure biometric unlock from **Settings** inside the application.

---

<div align="center">
  <sub>Built for students who value speed, clarity, and complete data ownership.</sub>
</div>
