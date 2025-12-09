# Contributing Guide

Thank you for contributing to Collaborative Doto! This guide will help you get started.

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Create a feature branch: `git checkout -b feature/your-feature-name`

## Project Structure

- `apps/web` - React web application
- `apps/mobile` - React Native mobile application
- `packages/shared` - Shared utilities and types
- `packages/ui` - Shared UI components

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types for all functions and components
- Avoid `any` type when possible
- Export types from `packages/shared/src/types.ts`

### React Components

```typescript
// Use functional components with TypeScript
interface MyComponentProps {
  title: string;
  count: number;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, count }) => {
  return (
    <div>
      {title}: {count}
    </div>
  );
};
```

### File Naming

- Components: PascalCase (e.g., `Button.tsx`, `UserProfile.tsx`)
- Utilities: camelCase (e.g., `utils.ts`, `dateHelpers.ts`)
- Types: PascalCase (e.g., `User`, `ApiResponse`)

### Import Order

```typescript
// 1. External dependencies
import React from "react";
import { View } from "react-native";

// 2. Internal packages
import { greet } from "@doto/shared";
import { Button } from "@doto/ui";

// 3. Relative imports
import { helper } from "./utils";
import styles from "./styles.css";
```

## Adding Features

### 1. Shared Utilities

Add to `packages/shared/src/utils.ts`:

```typescript
/**
 * Description of what the function does
 */
export function myUtility(param: string): string {
  // Implementation
}
```

Export from `packages/shared/src/index.ts`:

```typescript
export * from "./utils";
```

### 2. Shared Types

Add to `packages/shared/src/types.ts`:

```typescript
export interface MyType {
  id: string;
  name: string;
}
```

### 3. UI Components

Create in `packages/ui/src/MyComponent.tsx`:

```typescript
import React from "react";

export interface MyComponentProps {
  // Props definition
}

export const MyComponent: React.FC<MyComponentProps> = (props) => {
  // Component implementation
};
```

Export from `packages/ui/src/index.ts`:

```typescript
export * from "./MyComponent";
```

### 4. Web-Specific Features

Add to `apps/web/src/`:

```typescript
// Use web-specific libraries freely
import { useNavigate } from "react-router-dom";
```

### 5. Mobile-Specific Features

Add to `apps/mobile/app/`:

```typescript
// Use React Native components
import { View, Text } from "react-native";
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests for specific package
npm test --workspace=@doto/shared
```

### Writing Tests

```typescript
// MyComponent.test.tsx
import { render, screen } from "@testing-library/react";
import { MyComponent } from "./MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent title="Test" />);
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
```

## Code Quality

### Before Committing

```bash
# Run linter
npm run lint

# Run type checking
npm run type-check

# Fix linting issues
npm run lint -- --fix
```

### ESLint Rules

- Follow the existing ESLint configuration
- Prefer `const` over `let`
- Use arrow functions
- No unused variables

## Commit Messages

Follow conventional commits:

```
feat: add user authentication
fix: resolve button click issue
docs: update README
style: format code
refactor: simplify utility function
test: add tests for Button component
chore: update dependencies
```

## Pull Request Process

1. **Update Documentation**: Update relevant README files
2. **Add Tests**: Include tests for new features
3. **Run Quality Checks**: Ensure lint and type-check pass
4. **Test Both Apps**: Verify changes work in web and mobile
5. **Update CHANGELOG**: Document your changes
6. **Create PR**:
   - Use a descriptive title
   - Reference related issues
   - Describe what changed and why
   - Include screenshots for UI changes

### PR Template

```markdown
## Description

[Describe your changes]

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Tested on web
- [ ] Tested on mobile (iOS)
- [ ] Tested on mobile (Android)
- [ ] Added unit tests
- [ ] All tests passing

## Screenshots

[If applicable]

## Checklist

- [ ] Code follows style guidelines
- [ ] Performed self-review
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
- [ ] Added tests
```

## Branching Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation updates

## Adding Dependencies

### Think Before Adding

- Is it necessary?
- Is it well-maintained?
- What's the bundle size?
- Are there alternatives?

### Installation

```bash
# Add to specific workspace
npm install package-name --workspace=@doto/web

# Add dev dependency to root
npm install -D package-name
```

### Update Documentation

Update the relevant README when adding significant dependencies.

## Debugging

### Web App

Use browser DevTools:

- React DevTools extension
- Console for logs
- Network tab for API calls

### Mobile App

Use Expo DevTools:

- Press `m` to open menu
- Enable Remote Debugging
- Use Reactotron for debugging

## Performance

### Web Optimization

- Use code splitting
- Lazy load components
- Optimize images
- Use React.memo for expensive components

### Mobile Optimization

- Minimize re-renders
- Use FlatList for long lists
- Optimize images
- Profile with React DevTools Profiler

## Accessibility

- Add proper ARIA labels
- Support keyboard navigation
- Test with screen readers
- Ensure color contrast

## Questions?

- Open an issue for bugs
- Start a discussion for questions
- Check existing issues first

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow community guidelines

Thank you for contributing! 🎉
