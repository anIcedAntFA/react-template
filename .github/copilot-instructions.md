# Copilot Instructions

This codebase is a modern React template with enterprise-grade tooling, designed for maintainability and performance. AI agents should follow these patterns and workflows for maximum productivity.

## 🏗️ Architecture Overview

- **Feature-Slice Design**:  
  - `src/app/` – Application layer (routing, providers, global styles)  
  - `src/pages/` – Page-level components  
  - `src/features/` – Business logic features  
  - `src/shared/` – Reusable utilities, UI, and configs

- **Routing & i18n**:  
  - Uses TanStack Router with locale in path (`/$locale/...`)  
  - Dynamic i18n loading: component name → kebab-case file  
  - Always use `useLocaleNavigate()` for navigation

## 🔑 Key Patterns & Conventions

- **Import Order (Biome-enforced)**:
  1. External packages
  2. Internal absolute imports (`@/`)
  3. Relative imports

- **Barrel Exports**:  
  - Use `index.ts` for module exports (e.g. `TEXT_LIB`, `TIMER_LIB`)

- **Type Safety**:  
  - All API boundaries use Zod validation  
  - Errors normalized via `getErrorInfo()`

- **Chakra UI Integration**:  
  - Theme is ejected and modularized for bundle optimization  
  - Only recipes/slotRecipes for used components are included (see `src/shared/ui/chakra/theme/optimized-system.ts`)
  - Extend Chakra components in `src/shared/ui/chakra/`  
  - Use `bun chakra:snippet:add` for new component snippets

- **Testing**:  
  - Use Vitest (`bun test`, `bun test:coverage`, `bun test:ui`)  
  - Real timers for async utilities  
  - Tests live in `__tests__` folders next to code

- **Code Quality**:  
  - Biome for formatting/linting (`bun format-and-lint`)  
  - Circular dependency check (`bun check-circular`)  
  - TypeScript validation (`bun check-types`)

## 🛠️ Developer Workflows

- **Build**: `bun build` (Vite + SWC)
- **Test**: `bun test`, `bun test:coverage`, `bun test:ui`
- **Lint/Format**: `bun format-and-lint`
- **Chakra Theme**:  
  - Eject: `bun chakra:eject`  
  - Typegen: `bun chakra:typegen`
  - Analyze usage: `bun chakra:analyze` (see `scripts/analyze-chakra-usage.ts`)

## ⚡ Critical Implementation Details

- **Locale Routing**: All routes must include locale; missing locale triggers redirect
- **API Layer**: All responses validated with Zod; errors normalized
- **Chakra Theme**: Only import recipes/slotRecipes for used components to minimize bundle size (see `optimizedSystem`)
- **Do not edit**: `src/route-tree.gen.ts` (auto-generated)

## 🧩 Example Patterns

```typescript
// API contract validation
const response = await API_CLIENT.get('/endpoint');
return responseContract(MySchema)(response);

// Modular Chakra theme (optimized)
export const optimizedSystem = createSystem(defaultBaseConfig, {
  theme: {
    recipes: { button: buttonRecipe, input: inputRecipe },
    slotRecipes: { tooltip: tooltipSlotRecipe }
  }
});
```

## 📝 When adding features

- Follow import order and barrel export conventions
- Add only necessary Chakra recipes to theme for bundle optimization
- Use Zod for all API validation
- Place tests in `__tests__` folders next to code

When implementing new features, follow the established patterns for imports, error handling, and component organization. The codebase prioritizes type safety, maintainability, and developer experience through comprehensive tooling.
