# GradeMate – Personal Academic Companion & Offline Android App

GradeMate is a modern, 100% offline-ready student academic companion and organizer built with **React, Vite, Tailwind CSS, and Capacitor**, featuring an OLED-friendly dark fintech aesthetic.

![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20TailwindCSS-61DAFB?style=flat-square)
![Mobile](https://img.shields.io/badge/Android-Capacitor%208%20Offline%20APK-3DDC84?style=flat-square)
![Design](https://img.shields.io/badge/Design-Dark%20Fintech%20OLED-9AF04F?style=flat-square)
![Routing](https://img.shields.io/badge/Routing-React%20Router%20v6-CA4245?style=flat-square)

---

## ✨ Features

### 🔐 Encrypted App Lock & Biometrics
- **4-Digit PIN Lock**: Protected with **SHA-256** hashing in local storage (default PIN: `1234`, customizable in **Settings**).
- **Native Fingerprint Unlock**: Integrated with `@capgo/capacitor-native-biometric` for native Android `BiometricPrompt` fingerprint unlock (plus WebAuthn support on desktop browsers).
- **Instant Lock**: Lock the app anytime from the sidebar or Settings.

### 🎓 Dashboard & Student Bio-Data
- **Editable Academic Card**: OLED-friendly dark emerald card with smooth entrance/transition animations displaying **Current CGPA**, **Total & Semester Credits**, **Minor**, **Elective**, and **Open Elective**—all editable inline.
- **Student Bio-Data & Links**: Store and edit your personal/academic bio-data (Name, Register ID, College, Department, Batch, DOB, Blood Group, Phone, Email, Location, About Me, Skills) and clickable **LinkedIn**, **GitHub**, **Portfolio**, and **Resume** links.

### 🧮 Internal Marks Calculator
- **40-Mark Scheme**: Attendance (`5`) + Assignment 1 (`5`) + Assignment 2 (`5`) + CAT 1 & 2 scaled to `12.5` each.
- **50-Mark Scheme**: Attendance (`5`) + Assignment (`5`) + CAT 1 & 2 scaled to `7.5` each + Project Evaluation (`10` Review 1 + `10` Review 2 + `5` Report).
- **Live & Ephemeral**: Instant real-time calculation and percentage cutoff indicator without cluttering storage.

### 📝 Notes, Reminders & Passwords Vault
- **Smooth Sliding Toggle**: Hardware-accelerated sliding switch between **Notes** and **Passwords**.
- **Study Notes & Native Android Reminders**: Pin notes, tag subjects, and schedule reminders that trigger native Android notifications via `@capacitor/local-notifications` (`POST_NOTIFICATIONS`).
- **Passwords Vault**: Save portal/Wi-Fi credentials with 1-click copy, masked password toggle, and a built-in password generator.

### 📅 Academic Calendar
- Interactive monthly calendar aligned with upcoming **Assignments** and **Exam Timetable** entries.

### ⚙️ Settings & Appearance
- Configure **4-Digit PIN** and **Fingerprint Unlock**, switch between **Fintech Dark**, **System**, or **Light** themes, and reset or clear local data.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS, Lucide React
- **Mobile Runtime**: Capacitor 8 (`@capacitor/android`)
- **Native Plugins**: `@capacitor/local-notifications`, `@capgo/capacitor-native-biometric`
- **Persistence**: LocalStorage (100% offline-capable, zero backend required)
- **CI/CD**: GitHub Actions (`.github/workflows/build-apk.yml`) for cloud Android APK builds

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher; v22 recommended)
- npm

### Run Locally (Web)

```bash
# Clone the repository
git clone https://github.com/WilliamsVarghese/grade-mate.git
cd grade-mate

# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📱 Building the Offline Android APK

You do **not** need Android Studio installed locally.

### Option A: Automated Cloud Build (GitHub Actions)
1. Push changes to `main` (or trigger **Build Android APK** manually from the GitHub **Actions** tab).
2. Open the completed workflow run and download **`GradeMate-Debug-APK`** from **Artifacts**.
3. Extract and install `app-debug.apk` on your Android device.

### Option B: Sync & Build Locally (if Android SDK is installed)

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`.

---

## 📄 License

This project is licensed under the MIT License.
