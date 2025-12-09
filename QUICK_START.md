# Quick Start Guide

This guide will help you get started with the Collaborative Doto monorepo.

## Initial Setup

1. **Clone the repository** (if not already done)

   ```bash
   git clone <your-repo-url>
   cd colaborative-doto-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will install all dependencies for all workspaces (web, mobile, shared, ui).

## Running the Applications

### Web Application

1. Start the development server:

   ```bash
   npm run web
   ```

2. Open your browser to [http://localhost:3000](http://localhost:3000)

3. You should see the Collaborative Doto web app with a counter button.

### Mobile Application

1. Install Expo Go on your phone:

   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the Expo development server:

   ```bash
   npm run mobile
   ```

3. A QR code will appear in the terminal. Scan it with:

   - **iOS**: Camera app
   - **Android**: Expo Go app

4. Alternatively, run on simulators/emulators:

   ```bash
   # For iOS simulator (Mac only)
   npm run mobile -- --ios

   # For Android emulator
   npm run mobile -- --android
   ```

## Development Workflow

### Making Changes

1. **Web-specific changes**: Edit files in `apps/web/src/`
2. **Mobile-specific changes**: Edit files in `apps/mobile/app/`
3. **Shared code**: Edit files in `packages/shared/src/`
4. **Shared UI components**: Edit files in `packages/ui/src/`

Changes will hot-reload automatically in both web and mobile apps.

### Adding New Features

1. **Add shared utilities** in `packages/shared/src/utils.ts`
2. **Add shared types** in `packages/shared/src/types.ts`
3. **Create new UI components** in `packages/ui/src/`
4. **Export them** from `packages/ui/src/index.ts`

### Installing Packages

```bash
# For web app
npm install <package-name> --workspace=@doto/web

# For mobile app
npm install <package-name> --workspace=@doto/mobile

# For shared package
npm install <package-name> --workspace=@doto/shared

# For UI package
npm install <package-name> --workspace=@doto/ui

# For root (dev dependencies)
npm install -D <package-name>
```

## Project Structure

```
colaborative-doto-frontend/
├── apps/
│   ├── web/                    # React web app (Vite)
│   │   ├── src/
│   │   │   ├── App.tsx        # Main app component
│   │   │   ├── main.tsx       # Entry point
│   │   │   └── ...
│   │   ├── index.html
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── mobile/                 # React Native mobile app (Expo)
│       ├── app/
│       │   ├── index.tsx      # Home screen
│       │   └── _layout.tsx    # Layout wrapper
│       ├── assets/            # Images, fonts, etc.
│       ├── app.json           # Expo configuration
│       ├── package.json
│       └── babel.config.js
│
├── packages/
│   ├── shared/                 # Shared utilities and types
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── utils.ts
│   │   │   └── types.ts
│   │   └── package.json
│   │
│   └── ui/                     # Shared UI components
│       ├── src/
│       │   ├── index.ts
│       │   ├── Button.tsx
│       │   ├── Input.tsx
│       │   └── Card.tsx
│       └── package.json
│
├── package.json                # Root package.json with workspaces
├── tsconfig.json              # Shared TypeScript config
├── .eslintrc.js              # ESLint configuration
├── .gitignore
└── README.md
```

## Common Commands

```bash
# Development
npm run web              # Start web dev server
npm run mobile           # Start Expo dev server

# Building
npm run web:build        # Build web app for production
npm run mobile:build     # Export mobile app

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript type checking

# Maintenance
npm run clean            # Clean all build artifacts and node_modules
```

## Troubleshooting

### Web App Issues

**Port 3000 already in use:**

```bash
# The vite config can be updated to use a different port
# Or kill the process using port 3000
```

**Module not found errors:**

```bash
# Reinstall dependencies
npm install
```

### Mobile App Issues

**Metro bundler errors:**

```bash
# Clear Expo cache
npm run mobile -- --clear
```

**Can't connect on physical device:**

- Make sure your computer and phone are on the same Wi-Fi network
- Check firewall settings

**iOS simulator not opening:**

- Make sure Xcode is installed (Mac only)
- Check that Xcode command line tools are configured

**Android emulator not opening:**

- Make sure Android Studio is installed
- Set up an Android Virtual Device (AVD) in Android Studio

## Next Steps

1. **Customize the apps**: Update the UI and functionality in `apps/web/src/` and `apps/mobile/app/`
2. **Add shared features**: Create reusable code in `packages/shared/`
3. **Build UI library**: Add more components to `packages/ui/`
4. **Set up CI/CD**: Configure automated testing and deployment
5. **Add state management**: Consider Redux, Zustand, or React Query
6. **Connect to API**: Set up API integration for backend communication

## Resources

- [React Documentation](https://react.dev)
- [React Native Documentation](https://reactnative.dev)
- [Expo Documentation](https://docs.expo.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
