# @doto/ui

Shared UI components for Collaborative Doto web and mobile apps.

## Components

### Button

A customizable button component with variants.

```typescript
import { Button } from "@doto/ui";

<Button onClick={handleClick} variant="primary">
  Click Me
</Button>;
```

### Input

A form input component with error handling.

```typescript
import { Input } from "@doto/ui";

<Input
  value={value}
  onChange={setValue}
  placeholder="Enter text"
  error={errorMessage}
/>;
```

### Card

A card container component.

```typescript
import { Card } from "@doto/ui";

<Card title="My Card" shadow>
  Content goes here
</Card>;
```

## Development

This package is consumed by both web and mobile apps in the monorepo. Components are designed to work across platforms where possible.
