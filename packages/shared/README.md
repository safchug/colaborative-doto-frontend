# @doto/shared

Shared utilities, types, and business logic for Collaborative Doto web and mobile apps.

## Contents

- **utils.ts**: Common utility functions
- **types.ts**: Shared TypeScript types and interfaces

## Usage

```typescript
import { greet, formatDate, isEmpty } from "@doto/shared";
import type { User, Task, ApiResponse } from "@doto/shared";

const message = greet("John");
const formattedDate = formatDate(new Date());
const isEmptyString = isEmpty("");
```

## Development

This package is consumed by both web and mobile apps in the monorepo.
