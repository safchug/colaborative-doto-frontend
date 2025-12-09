# Collaborative Doto - Monorepo

A monorepo containing both web (React) and mobile (React Native) applications for the Collaborative Doto project.

## Structure

```
├── apps/
│   ├── web/          # React web application (Vite)
│   └── mobile/       # React Native mobile app (Expo)
├── packages/
│   ├── shared/       # Shared code between web and mobile
│   └── ui/           # Shared UI components
```

## Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0

## Getting Started

### Install Dependencies

```bash
npm install
```

### Running the Applications

#### Web App

```bash
npm run web
```

The web app will start at [http://localhost:3000](http://localhost:3000)

#### Mobile App

```bash
npm run mobile
```

This will start the Expo development server. You can then:

- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Scan the QR code with Expo Go app on your physical device

### Building for Production

#### Web App

```bash
npm run web:build
```

#### Mobile App

```bash
npm run mobile:build
```

## Development

### Adding a New Package

Create a new package in `packages/` directory following the existing structure.

### Adding Dependencies

```bash
# Add to specific workspace
npm install <package> --workspace=@doto/web
npm install <package> --workspace=@doto/mobile

# Add to root (dev dependencies)
npm install -D <package>
```

### Project Structure Explained

- **apps/web**: Vite-based React web application
- **apps/mobile**: Expo-based React Native mobile application
- **packages/shared**: Shared utilities and types
- **packages/ui**: Shared UI components

### Common Tasks

```bash
# Run type checking across all packages
npm run type-check

# Run linting
npm run lint

# Clean all node_modules and build artifacts
npm run clean
```

## License

MIT
