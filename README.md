# Cally Mobile 👋

Cally Mobile is a universal application built with [Expo](https://expo.dev) and React Native.

## 🚀 Overview

This project is a mobile application featuring the "Cally" feature set, including authentication, chat screens, and a profile management system. It is built using the latest Expo SDK 54, leveraging Expo Router for file-based navigation and React 19.

## 📋 Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) (included with Node.js)
- [Expo CLI](https://docs.expo.dev/more/expo-cli/) (`npx expo`)
- [iOS Simulator](https://docs.expo.dev/workflow/ios-simulator/) (macOS only) or [Android Emulator](https://docs.expo.dev/workflow/android-studio-emulator/)

## 🛠️ Setup & Run

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run start
   ```

3. **Open the app**

   In the terminal output, you'll find options to open the app:
   - Press `i` to open in the iOS simulator.
   - Press `a` to open in the Android emulator.
   - Press `w` to open in the web browser.

## 📜 Scripts

| Script | Description |
| :--- | :--- |
| `npm run start` | Start the Expo development server. |
| `npm run ios` | Start the app in the iOS simulator. |
| `npm run android` | Start the app in the Android emulator. |
| `npm run web` | Start the app in the web browser. |
| `npm run lint` | Run ESLint to check for code quality issues. |
| `npm run reset-project` | Reset the project to a blank state (moves current app to `app-example`). |

## 🏗️ Project Structure

The project follows a modular structure with the main source code located in the `src/` directory.

- `src/app/`: [Expo Router](https://docs.expo.dev/router/introduction) file-based routing.
- `src/components/`: Shared UI components.
- `src/features/cally/`: Core functionality for the Cally feature (Auth, Chats, Profile).
- `src/hooks/`: Custom React hooks.
- `src/constants/`: Application constants and theme definitions.
- `assets/`: Images, fonts, and other static assets.

## 🔐 Environment Variables

- TODO: Define required environment variables (e.g., API URLs, keys).

## 🧪 Tests

- TODO: Add testing framework and write unit/integration tests.

## 📄 License

- TODO: Add license information (e.g., MIT, Apache 2.0).

## 🏗 CODEX USAGE 
https://chatgpt.com/codex/cloud/settings/analytics?utm_source=chatgpt.com#usage использование codex в %

Built with [Expo](https://docs.expo.dev) 🚀


## Что б пробросить запуск через телефон:
kubectl port-forward service/auth-service 8081:8081 --address 0.0.0.0
kubectl port-forward service/chat-service 8082:8082 --address 0.0.0.0
kubectl port-forward service/calendar-service 8083:8083 --address 0.0.0.0
kubectl port-forward service/ai-service 8084:8084 --address 0.0.0.0