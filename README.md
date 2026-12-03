# Frontend Monorepo Architecture

A production-ready frontend monorepo demonstrating scalable architecture patterns using Turborepo, Next.js, TypeScript, and SCSS. Built to showcase component-driven development, code reuse, and clean separation of concerns across multiple applications.

> **For detailed documentation**, including component APIs, design system tokens, and implementation guides, see [docs/README.md](docs/README.md).

## Why this project?

Most production codebases I've worked on are private. This project demonstrates the architectural patterns and engineering practices I apply in real-world scenarios: shared component libraries, centralized design systems, and efficient build pipelines. It's a simplified but representative example of how I structure large-scale frontend applications.

## Architecture Overview

This monorepo contains two Next.js applications (`web` and `admin`) that consume shared packages (`ui`, `utils`, `config`). The architecture prioritizes:

- **Code reuse**: Shared components and utilities eliminate duplication
- **Type safety**: Full TypeScript coverage with strict mode
- **Build efficiency**: Turborepo's caching and parallel execution
- **Scalability**: Easy to add new apps or packages without restructuring

Both applications use the same design system (SCSS tokens, mixins) and component library, ensuring visual and behavioral consistency.

## Screenshots

Both applications use shared components from `@repo/ui` (Button, Input, Card) and utilities from `@repo/utils`, demonstrating consistent design and behavior across different contexts.

### Web Application
![Web App](assets/web-app-sample.png)
*Public-facing application showcasing shared component library and design system*

### Admin Dashboard
![Admin App](assets/admin-app-sample.png)
*Admin interface built with the same shared components, different use case*






## Project Structure

```
base-fe-monorepo-arch/
├── apps/
│   ├── web/                    # Public-facing Next.js app (port 3000)
│   └── admin/                  # Admin dashboard (port 3001)
├── packages/
│   ├── ui/                     # Shared React components
│   ├── utils/                  # Shared utility functions
│   └── config/                 # Shared ESLint config
├── package.json                # Workspace configuration
├── turbo.json                  # Build pipeline
└── tsconfig.base.json          # Base TypeScript config
```

## Shared Packages

### `@repo/ui`
Reusable React components with TypeScript interfaces and SCSS modules:
- **Button**: Multiple variants (primary, secondary, outline, ghost), sizes, loading states
- **Input**: Form input with label, error handling, helper text
- **Card**: Container component with title, subtitle, footer, hover effects

Includes a design system (`tokens.scss`, `mixins.scss`) with colors, spacing, typography, and responsive breakpoints.

### `@repo/utils`
Common utilities used across applications:
- **Formatters**: `formatDate()`, `formatCurrency()` with locale support
- **Performance**: `debounce()`, `throttle()` for event optimization
- **Class names**: `cn()` for conditional className composition

### `@repo/config`
Shared ESLint configuration extending Next.js best practices with TypeScript support.

## Tech Stack

- **Turborepo**: Monorepo build system with intelligent caching
- **Next.js 14**: App Router for both applications
- **TypeScript**: Strict mode, path aliases (`@repo/*`, `@/*`)
- **SCSS**: Design system with tokens and mixins (no Tailwind)
- **npm workspaces**: Native dependency management

## Getting Started

```bash
# Install dependencies
npm install

# Build all packages and apps
npm run build

# Start development servers
npm run dev
```

Applications will be available at:
- Web: http://localhost:3000
- Admin: http://localhost:3001

## Key Architectural Decisions

**Turborepo over Nx/Lerna**: Simpler configuration, faster builds, better developer experience for this use case.

**SCSS over Tailwind**: Full control over design tokens, component-scoped styles, no runtime overhead. Better suited for large applications with strict design systems.

**npm workspaces**: Native solution, no additional tooling required, works seamlessly with Turborepo.

**TypeScript path aliases**: Clean imports (`@repo/ui` instead of `../../packages/ui`), easier refactoring, better IDE support.

**Next.js App Router**: Modern routing patterns, server components support, better performance characteristics.

## Notes

This is a portfolio project demonstrating frontend architecture patterns. My professional work lives in private company repositories and cannot be shared publicly. This project uses no company-specific code, branding, or proprietary logic.

---

**Built with Turborepo, Next.js, TypeScript, and SCSS**
