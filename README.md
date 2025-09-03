# React Template

Modern React template with CLI for GitHub distribution, featuring enterprise-grade tooling and pnpm workspace management.

## Quick Start

### Using CLI (Recommended)

```bash
# Interactive setup
npx create-modern-react-app

# Or with project name
npx create-modern-react-app my-awesome-app

# With options
npx create-modern-react-app my-project \
  --template=enterprise \
  --package-manager=pnpm
```

### Direct Clone

```bash
# Clone the repository
git clone https://github.com/username/react-template.git my-project
cd my-project

# Use the template
mv packages/template/* .
mv packages/template/.* . 2>/dev/null || true
rm -rf packages/

# Install and start
pnpm install
pnpm dev
```

### Using degit

```bash
npx degit username/react-template/packages/template my-project
cd my-project
pnpm install
pnpm dev
```

```js
```

## Repository Structure

This repository uses pnpm workspaces for multi-package management:

```
react-template/
├── packages/
│   ├── cli/              # Interactive CLI for creating projects
│   │   ├── src/
│   │   ├── package.json
│   │   └── README.md
│   └── template/         # React template source
│       ├── src/          # Template source code
│       ├── public/       # Static assets
│       ├── package.json  # Template dependencies
│       └── template.json # Template configuration
├── pnpm-workspace.yaml   # Workspace configuration
├── package.json          # Root package management
└── CREATE_TEMPLATE_GUIDE.md  # Guide for creating templates
```

## Template Features

✨ **Modern React 19** with TypeScript support  
⚡ **Vite 7** for lightning-fast development  
🏗️ **Feature-Slice Design** architecture  
🎨 **Chakra UI v3** with bundle optimization  
🌐 **TanStack Router** with i18n support  
🧪 **Vitest** for comprehensive testing  
🔍 **Biome** for unified linting and formatting  
🪝 **Lefthook** for git hooks automation  

## Template Variants

### Default
Full-featured React template with all tools:
- React 19 + TypeScript
- TanStack Router + i18n
- Chakra UI v3 + theme system
- Vitest testing setup
- Biome linting

### Minimal  
Lightweight template with essentials:
- React 19 + TypeScript
- TanStack Router
- Chakra UI v3

### Enterprise
Advanced tooling for production:
- All default features
- Enhanced testing setup
- Additional development tools
- Docker support (planned)

## Development

### Working with the Template

```bash
# Install dependencies for all packages
pnpm install

# Development (template)
pnpm dev

# Build template
pnpm build

# Test template
pnpm test:template
```

### Working with the CLI

```bash
# Build CLI
pnpm build:cli

# Test CLI locally
pnpm cli:local my-test-project

# Test CLI
pnpm test:cli
```

### Repository Commands

```bash
# Format and lint all packages
pnpm lint

# Type check all packages  
pnpm check-types

# Test all packages
pnpm test

# Build everything
pnpm build:all
```

## Architecture

### Feature-Slice Design

```
src/
├── app/           # Application layer (providers, router)
├── pages/         # Page components with routing
├── features/      # Business logic features
└── shared/        # Reusable utilities and UI components
    ├── api/       # API client and contracts
    ├── lib/       # Utility libraries
    ├── i18n/      # Internationalization
    └── ui/        # UI components and themes
```

### Key Design Principles

- **Type Safety First**: Zod validation + TypeScript
- **Performance Optimized**: Bundle splitting and lazy loading
- **Developer Experience**: Hot reload, comprehensive tooling
- **Production Ready**: Testing, linting, and deployment configs

## Customization

### Template Configuration

Edit `packages/template/template.json` to customize variants:

```json
{
  "variants": {
    "custom": {
      "name": "Custom Template",
      "description": "Your custom configuration",
      "features": ["router", "chakra"],
      "exclude": ["src/features/"]
    }
  }
}
```

### CLI Configuration

Modify `packages/cli/src/types.ts` to add new options or variants.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Commit changes: `git commit -m 'feat: ✨ add amazing feature'`
4. Push to branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

## License

MIT © [Your Name]
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```


