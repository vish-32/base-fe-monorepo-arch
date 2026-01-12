# Frontend Monorepo Architecture

A production-ready frontend monorepo built with **Turborepo**, **Next.js**, **TypeScript**, and **SCSS**. This architecture demonstrates clean code organization, component reuse, and professional frontend engineering practices.

## 🏗️ Architecture Overview

This monorepo follows a **component-driven architecture** where shared UI components and utilities are centralized in packages and consumed by multiple applications. This approach ensures:

- **Code Reusability**: Write once, use everywhere
- **Consistency**: Shared design system across all apps
- **Maintainability**: Single source of truth for components
- **Scalability**: Easy to add new apps and packages
- **Type Safety**: Full TypeScript support across the monorepo

## 📸 Screenshots

### Web Application (Port 3000)
![Web App Screenshot](assets/web-app-sample.png)

### Admin Dashboard (Port 3001)
![Admin App Screenshot](assets/admin-app-sample.png)

## 📁 Project Structure

```
base-fe-monorepo-arch/
├── apps/
│   ├── web/                    # Public-facing Next.js app (port 3000)
│   │   ├── src/
│   │   │   └── app/
│   │   │       ├── globals.scss
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       └── page.module.scss
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── admin/                  # Admin dashboard Next.js app (port 3001)
│       ├── src/
│       │   └── app/
│       │       ├── globals.scss
│       │       ├── layout.tsx
│       │       ├── page.tsx
│       │       └── page.module.scss
│       ├── next.config.js
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── ui/                     # Shared UI components
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Button/
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── Button.scss
│   │   │   │   ├── Input/
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── Input.scss
│   │   │   │   └── Card/
│   │   │   │       ├── index.tsx
│   │   │   │       └── Card.scss
│   │   │   ├── styles/
│   │   │   │   ├── tokens.scss    # Design system variables
│   │   │   │   ├── mixins.scss    # Reusable SCSS mixins
│   │   │   │   └── index.scss
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── utils/                  # Shared utility functions
│   │   ├── src/
│   │   │   ├── classNames.ts
│   │   │   ├── formatters.ts
│   │   │   ├── performance.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── config/                 # Shared configurations
│       ├── eslint-config.js
│       └── package.json
│
├── package.json                # Root package.json with workspaces
├── turbo.json                  # Turborepo pipeline configuration
├── tsconfig.base.json          # Base TypeScript configuration
└── .prettierrc                 # Code formatting rules
```

## 🎨 Design System

The monorepo includes a comprehensive design system in `packages/ui/src/styles/`:

### Design Tokens (`tokens.scss`)
- **Colors**: Primary, secondary, success, danger, warning, and neutral colors
- **Spacing**: 8px-based spacing scale (xs, sm, md, lg, xl)
- **Typography**: Font families, sizes, and weights
- **Border Radius**: Consistent corner rounding
- **Shadows**: Elevation system for depth
- **Transitions**: Standardized animation timings

### SCSS Mixins (`mixins.scss`)
- Flexbox utilities (`flex-center`, `flex-between`)
- Focus ring for accessibility
- Text truncation
- Responsive breakpoints (mobile, tablet, desktop)

## 🧩 Shared Components

### Button Component
```tsx
import { Button } from '@repo/ui';

<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost'`
- `size`: `'sm' | 'md' | 'lg'`
- `fullWidth`: boolean
- `loading`: boolean

### Input Component
```tsx
import { Input } from '@repo/ui';

<Input
  label="Email"
  type="email"
  placeholder="you@example.com"
  error={errors.email}
  helperText="We'll never share your email"
/>
```

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `fullWidth`: boolean
- All standard HTML input attributes

### Card Component
```tsx
import { Card } from '@repo/ui';

<Card title="User Profile" subtitle="Manage your account" hoverable>
  <p>Card content goes here</p>
</Card>
```

**Props:**
- `title`: string
- `subtitle`: string
- `footer`: ReactNode
- `hoverable`: boolean
- `padding`: `'none' | 'sm' | 'md' | 'lg'`

## 🛠️ Shared Utilities

### Formatters
```tsx
import { formatDate, formatCurrency } from '@repo/utils';

formatDate(new Date());              // "Jan 12, 2026"
formatCurrency(1234.56);             // "$1,234.56"
formatCurrency(999.99, 'EUR', 'de-DE'); // "999,99 €"
```

### Performance Utilities
```tsx
import { debounce, throttle } from '@repo/utils';

const debouncedSearch = debounce((query) => search(query), 300);
const throttledScroll = throttle(() => handleScroll(), 100);
```

### Class Name Utility
```tsx
import { cn } from '@repo/utils';

cn('btn', isActive && 'btn--active', className);
// Returns: "btn btn--active my-class"
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build all packages:**
   ```bash
   npm run build
   ```

3. **Start development servers:**
   ```bash
   npm run dev
   ```

   This will start:
   - Web app: http://localhost:3000
   - Admin app: http://localhost:3001

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in development mode |
| `npm run build` | Build all apps and packages |
| `npm run lint` | Lint all apps and packages |
| `npm run format` | Format code with Prettier |
| `npm run clean` | Clean all build artifacts |

## 🔧 Configuration Details

### TypeScript Path Aliases

Both apps use path aliases for clean imports:

```tsx
// Instead of: import { Button } from '../../packages/ui/src/components/Button'
import { Button } from '@repo/ui';

// Instead of: import { formatDate } from '../../packages/utils/src/formatters'
import { formatDate } from '@repo/utils';

// App-specific imports
import { Component } from '@/components/Component';
```

### Turborepo Pipeline

The `turbo.json` configuration optimizes build and development workflows:

- **Build**: Builds packages before apps (dependency graph)
- **Dev**: Runs all dev servers concurrently
- **Lint**: Lints with proper dependency ordering
- **Caching**: Intelligent caching for faster rebuilds

### Next.js Configuration

Both apps use `transpilePackages` to process monorepo packages:

```js
transpilePackages: ['@repo/ui', '@repo/utils']
```

This is **required** for Next.js to properly handle workspace packages.

## 📦 Adding New Components

1. **Create component in `packages/ui/src/components/`:**
   ```tsx
   // packages/ui/src/components/NewComponent/index.tsx
   export interface NewComponentProps {
     // props
   }
   
   export const NewComponent: React.FC<NewComponentProps> = (props) => {
     // implementation
   };
   ```

2. **Create styles:**
   ```scss
   // packages/ui/src/components/NewComponent/NewComponent.scss
   @import '../../styles/index.scss';
   
   .new-component {
     // styles using design tokens
   }
   ```

3. **Export from package:**
   ```tsx
   // packages/ui/src/index.ts
   export { NewComponent } from './components/NewComponent';
   export type { NewComponentProps } from './components/NewComponent';
   ```

4. **Use in apps:**
   ```tsx
   import { NewComponent } from '@repo/ui';
   ```

## 🎯 Key Architectural Decisions

### Why Turborepo?
- **Fast**: Intelligent caching and parallel execution
- **Simple**: Minimal configuration required
- **Scalable**: Handles monorepos of any size
- **Developer Experience**: Great tooling and error messages

### Why SCSS over Tailwind?
- **Design System Control**: Full control over design tokens
- **Component Encapsulation**: Styles colocated with components
- **No Runtime**: Zero JavaScript overhead
- **Professional**: Industry-standard approach for large applications

### Why npm Workspaces?
- **Native**: Built into npm, no additional tools
- **Simple**: Straightforward dependency management
- **Compatible**: Works seamlessly with Turborepo

### TypeScript Path Aliases
- **Clean Imports**: No relative path hell
- **Refactoring**: Easy to move files around
- **Developer Experience**: Better autocomplete and navigation

## 🔒 Best Practices Implemented

1. **Strict TypeScript**: All code is fully typed
2. **Accessibility**: Components follow WCAG guidelines
3. **Performance**: Debouncing, throttling, and optimized renders
4. **Code Quality**: ESLint and Prettier enforced
5. **Documentation**: Comprehensive JSDoc comments
6. **Separation of Concerns**: Clear boundaries between packages
7. **Reusability**: DRY principle throughout
8. **Scalability**: Easy to extend and maintain

## 📚 Next Steps

To extend this monorepo:

1. **Add more shared components** (Modal, Dropdown, Table, etc.)
2. **Create a Storybook** for component documentation
3. **Add unit tests** with Vitest or Jest
4. **Implement E2E tests** with Playwright
5. **Add more utilities** (validation, API clients, etc.)
6. **Create additional apps** (mobile, marketing site, etc.)
7. **Set up CI/CD** for automated testing and deployment

## 📄 License

This is a demonstration project for educational purposes.

---

**Built with ❤️ using Turborepo, Next.js, TypeScript, and SCSS**
