# create-modern-react-app

Interactive CLI for creating modern React applications from a GitHub template.

## Features

- 🚀 **Interactive prompts** - Choose your preferred package manager, template variant, and features
- 📦 **Multiple package managers** - Support for npm, yarn, pnpm, and bun
- 🎨 **Template variants** - Default, minimal, and enterprise configurations
- ⚡ **Fast setup** - Automated project scaffolding and dependency installation
- 🔧 **Customizable** - Toggle TypeScript, i18n, testing, and other features

## Usage

### Interactive Mode

```bash
npx create-modern-react-app
```

### With Project Name

```bash
npx create-modern-react-app my-awesome-app
```

### With CLI Arguments

```bash
npx create-modern-react-app my-project \
  --template=enterprise \
  --package-manager=pnpm \
  --no-git-init \
  --skip-install
```

## Options

- `--template, -t` - Template variant (default, minimal, enterprise)
- `--package-manager, -pm` - Package manager (npm, yarn, pnpm, bun)
- `--no-git-init` - Skip git repository initialization
- `--skip-install` - Skip dependency installation
- `--no-typescript` - Disable TypeScript
- `--no-i18n` - Disable internationalization
- `--no-testing` - Disable testing setup

## Template Variants

### Default
Full-featured React template with all tools including:
- React 19 + TypeScript
- Vite build system
- TanStack Router
- Chakra UI v3
- Internationalization
- Vitest testing
- Biome linting

### Minimal
Lightweight template with basic setup:
- React 19 + TypeScript
- Vite build system
- TanStack Router
- Chakra UI v3

### Enterprise
Enterprise-ready with advanced tooling:
- All default features
- Storybook (planned)
- Docker support (planned)
- Advanced CI/CD configurations

## Development

```bash
# Install dependencies
pnpm install

# Build CLI
pnpm build

# Test locally
pnpm cli:local my-test-project

# Run tests
pnpm test
```

## License

MIT
