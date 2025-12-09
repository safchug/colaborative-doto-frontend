# Monorepo Architecture

This document describes the architecture and design decisions for the Collaborative Doto monorepo.

## Why Monorepo?

A monorepo approach offers several benefits for projects with multiple related applications:

1. **Code Sharing**: Share utilities, types, and UI components between web and mobile
2. **Consistent Tooling**: Single set of development tools and configurations
3. **Atomic Changes**: Make changes across multiple packages in a single commit
4. **Easier Refactoring**: Refactor shared code and see impacts across all apps
5. **Simplified Dependency Management**: One lockfile for all packages

## Workspace Structure

This monorepo uses npm workspaces to manage multiple packages:

```
root/
├── apps/           # Applications (deployable)
└── packages/       # Libraries (reusable)
```

### Applications (`apps/`)

**Purpose**: End-user facing applications that are independently deployable.

- `apps/web`: React web application built with Vite
- `apps/mobile`: React Native mobile app built with Expo

### Packages (`packages/`)

**Purpose**: Shared libraries consumed by applications.

- `packages/shared`: Business logic, utilities, and types
- `packages/ui`: Reusable UI components

## Dependency Flow

```
┌─────────────────────────────────────┐
│         Root Dependencies           │
│  (TypeScript, ESLint, etc.)        │
└─────────────────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
   ┌────▼────┐      ┌────▼────┐
   │   Web   │      │ Mobile  │
   └────┬────┘      └────┬────┘
        │                │
        └────────┬───────┘
                 │
          ┌──────▼──────┐
          │   Packages  │
          │             │
          │ • Shared    │
          │ • UI        │
          └─────────────┘
```

## Technology Stack

### Web App

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: CSS (easily extensible to CSS Modules, Styled Components, etc.)

### Mobile App

- **Framework**: React Native
- **Platform**: Expo (~50.0.0)
- **Language**: TypeScript
- **Navigation**: Expo Router

### Shared Packages

- **Language**: TypeScript
- **Module System**: ESM (ES Modules)

## Code Sharing Strategy

### What to Share

✅ **Should be shared:**

- Type definitions and interfaces
- Business logic and algorithms
- Utility functions (date formatting, validation, etc.)
- API client code
- Constants and configuration
- Basic UI components (with platform abstraction)

❌ **Should NOT be shared:**

- Platform-specific UI code
- Navigation logic
- Device-specific features
- Platform-specific optimizations

### Shared Package Design

#### `@doto/shared`

Contains platform-agnostic code:

```typescript
// Good: Pure functions
export function formatDate(date: Date): string {}

// Good: Type definitions
export interface User {}

// Bad: Platform-specific code
import { Platform } from "react-native"; // Don't do this here
```

#### `@doto/ui`

Contains UI components that work across platforms:

```typescript
// Use platform detection for conditional rendering
if (typeof window !== "undefined") {
  // Web-specific code
} else {
  // React Native code
}
```

## TypeScript Configuration

### Strategy: Composite Projects

We use TypeScript's project references for:

- Faster builds
- Better editor performance
- Clear dependency graph

```
root tsconfig.json (base config)
├── apps/web/tsconfig.json (extends root)
├── apps/mobile/tsconfig.json (extends root)
├── packages/shared/tsconfig.json (extends root)
└── packages/ui/tsconfig.json (extends root)
```

### Path Mapping

TypeScript is configured with path mappings for clean imports:

```typescript
// Instead of:
import { greet } from "../../packages/shared/src/utils";

// Use:
import { greet } from "@doto/shared";
```

## Build and Development

### Development Mode

Each app runs its own development server:

- **Web**: Vite dev server (HMR)
- **Mobile**: Expo dev server (Fast Refresh)

Shared packages are imported directly from source, enabling real-time updates.

### Production Builds

For production, apps bundle everything including shared packages:

- **Web**: `vite build` creates optimized bundles
- **Mobile**: `expo export` creates native bundles

## Versioning Strategy

### Internal Packages

- Use `*` version for internal dependencies
- Ensures latest local version is always used
- Example: `"@doto/shared": "*"`

### External Packages

- Pin to specific versions in root `package.json`
- Ensures consistency across workspaces
- Update carefully with testing

## Testing Strategy (Recommended)

### Unit Tests

- Test shared packages independently
- Use Jest for both web and mobile
- Aim for high coverage in `packages/`

### Integration Tests

- Test interaction between packages
- Focus on critical user flows

### E2E Tests

- **Web**: Playwright or Cypress
- **Mobile**: Detox or Maestro

## CI/CD Considerations

### Suggested Pipeline

1. **Install**: `npm install` (single command for all workspaces)
2. **Lint**: `npm run lint`
3. **Type Check**: `npm run type-check`
4. **Test**: Run tests for all packages
5. **Build**:
   - Web: `npm run web:build`
   - Mobile: `eas build` (Expo Application Services)
6. **Deploy**:
   - Web: Deploy to Vercel, Netlify, etc.
   - Mobile: Submit to App Store/Play Store

### Environment Variables

Each app should have its own `.env` file:

- `apps/web/.env.local`
- `apps/mobile/.env.local`

Never commit these files (use `.env.example` instead).

## Scaling Considerations

### Adding New Apps

```bash
# Create new app
mkdir -p apps/new-app
cd apps/new-app
npm init -y
# Update package.json with workspace structure
```

### Adding New Packages

```bash
# Create new package
mkdir -p packages/new-package
cd packages/new-package
npm init -y
# Update package.json with appropriate exports
```

### When to Split Packages

Consider creating a new package when:

- Code is reused across 2+ apps
- Functionality is logically independent
- Team ownership is clear
- Package has stable API

## Best Practices

### 1. Keep Packages Focused

Each package should have a single, clear responsibility.

### 2. Minimize Dependencies

Only add dependencies when necessary, especially in shared packages.

### 3. Export Public API

Use index files to control what's exposed:

```typescript
// packages/shared/src/index.ts
export * from "./utils";
export * from "./types";
// Don't export internal helpers
```

### 4. Document Exports

Add JSDoc comments to exported functions and types.

### 5. Version Control

Commit lockfiles (`package-lock.json`) to ensure reproducible builds.

### 6. Regular Cleanup

Periodically review and remove unused dependencies.

## Migration Path

If you need to break up the monorepo later:

1. Each package is already independent
2. Publish packages to npm registry
3. Update apps to use published packages
4. Split repositories as needed

## Resources

- [npm Workspaces Documentation](https://docs.npmjs.com/cli/v8/using-npm/workspaces)
- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [Expo Monorepos Guide](https://docs.expo.dev/guides/monorepos/)
