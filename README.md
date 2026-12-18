# Xylonova Learning App

Xylonova is an Expo and React Native plant-learning application for teachers and students. It includes an interactive 8-session learning journey, quizzes, badges, plant-health and points systems, account management, student progress reports, and Google account sign-in.

## Requirements

- Node.js 20 or newer
- npm
- Android Studio with an Android emulator, or a physical Android device
- A Google Cloud OAuth Web Client ID for web sign-in
- An Android OAuth Client ID for native Android sign-in

## Setup

1. Clone the repository.

   ```bash
   git clone https://github.com/<your-account>/xylonova.git
   cd xylonova
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Start Expo.

   ```bash
   npx expo start
   ```

Choose Android or web from the Expo terminal menu.

For web:

```bash
npx expo start --web
```

For Android:

```bash
npx expo run:android
```

Android Google sign-in requires a development build; it is not available in Expo Go.

## Google sign-in configuration

Create OAuth 2.0 client IDs in Google Cloud Console.

Create a `.env.local` file in the project root:

```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=YOUR_WEB_CLIENT_ID.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com
```

Do not commit `.env.local` or OAuth secrets.

Configure the web client with:

- Authorized JavaScript origin: `http://localhost:8081`
- The deployed HTTPS web origin, for production

Configure the Android client with:

- Package name: `com.xylonova.app`
- SHA-1 fingerprint of the debug or release signing certificate

To create an account, enter the user's full name, Gmail address as the username, and password. The user can use **Use Google account** to request Google permission and fill the name and Gmail address automatically.

## Accounts and progress

- The first account must be a teacher account.
- Teachers create and manage their own student accounts.
- Student progress is stored locally in SQLite on Android and by local web storage on web.
- Progress stays on the same device or browser because the current storage is not cloud-synchronized.
- Guest play is available, but guest progress is not saved.

## Validation

```bash
npm run typecheck
npm run lint
npx expo export --platform web --output-dir dist-web
```

## Project structure

- `src/app/` - Expo Router entry and navigation
- `src/screens/` - account and application screens
- `src/components/` - reusable UI and game components
- `src/modules/` - audio, navigation, game, Google sign-in, and utility logic
- `src/storage/` - account database and learning progress storage
- `src/data/` - application and educational content
- `assets/` - images and audio
