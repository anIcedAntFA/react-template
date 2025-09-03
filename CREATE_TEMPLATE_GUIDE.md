# Modern React Template - GitHub Distribution Guide

This guide shows how to create and distribute a modern React template via GitHub repository with CLI support and workspace management using pnpm. Users can use it via CLI or direct Git clone.

## Table of Contents

1. [Repository Structure Setup](#1-repository-structure-setup)
2. [Workspace Configuration](#2-workspace-configuration)
3. [CLI Tool Development](#3-cli-tool-development)
4. [Template Configuration](#4-template-configuration)
5. [Distribution Methods](#5-distribution-methods)
6. [Usage Examples](#6-usage-examples)
7. [Advanced Features](#7-ad### Method 4: Git Clone with Degit

Users can use degit for clean cloning:

```bash
# Install degit globally
npm install -g degit

# Clone template without git history
degit username/react-template/packages/template my-project
cd my-project
git init && git add . && git commit -m "feat: ✨ initial commit"
```

## 6. Usage Examples

### CLI Usage with Interactive Prompts

```bash
# Start the CLI
npx create-modern-react-app

# Follow interactive prompts:
# ✓ Project name: my-awesome-app
# ✓ Package manager: pnpm
# ✓ Template variant: default
# ✓ Include TypeScript: Yes
# ✓ Include internationalization: Yes
# ✓ Include testing setup: Yes

# CLI creates project and installs dependencies
cd my-awesome-app
pnpm dev
```

### Direct Usage with Arguments

```bash
# Skip prompts with command line arguments
npx create-modern-react-app my-project \
  --template=enterprise \
  --package-manager=pnpm \
  --no-git-init \
  --skip-install

# Or use short flags
npx create-modern-react-app my-project -t minimal -pm yarn
```

### GitHub Clone with Customization

```bash
# Clone and customize
git clone https://github.com/username/react-template.git my-project
cd my-project/packages/template

# Customize package.json
jq '.name = "my-custom-app" | .description = "My awesome React app"' package.json > tmp.json
mv tmp.json package.json

# Move to project root
cd ../..
mv packages/template/* .
rm -rf packages/

# Initialize new git repository
git init
git add .
git commit -m "feat: ✨ initial commit from template"
```

## 7. Advanced Features

### Template Variants

Configure different template variants for different use cases:

**packages/template/template-config.json:**
```json
{
  "variants": {
    "default": {
      "name": "Default React Template",
      "description": "Full-featured React template with all tools",
      "features": ["router", "i18n", "chakra", "testing", "linting"]
    },
    "minimal": {
      "name": "Minimal React Template", 
      "description": "Lightweight template with basic setup",
      "features": ["router", "chakra"],
      "exclude": ["src/features/", "src/shared/i18n/"]
    },
    "enterprise": {
      "name": "Enterprise React Template",
      "description": "Enterprise-ready with advanced tooling",
      "features": ["router", "i18n", "chakra", "testing", "linting", "storybook", "docker"],
      "include": ["docker/", ".dockerignore", "Dockerfile"]
    }
  }
}
```

### Template Transformations

**packages/cli/src/transformers/package-json.ts:**
```typescript
import type { TemplateConfig } from '../types.js';

export function transformPackageJson(
  content: string,
  config: TemplateConfig
): string {
  const pkg = JSON.parse(content);
  
  // Update package metadata
  pkg.name = config.projectName;
  pkg.description = config.description || '';
  pkg.version = '0.1.0';
  pkg.author = config.author || '';
  
  // Update dependencies based on variant
  if (config.variant === 'minimal') {
    delete pkg.dependencies['@tanstack/react-query'];
    delete pkg.devDependencies['@storybook/react'];
  }
  
  // Update scripts based on package manager
  if (config.packageManager === 'pnpm') {
    pkg.scripts = {
      ...pkg.scripts,
      'install:clean': 'pnpm store prune && pnpm install',
    };
  }
  
  return JSON.stringify(pkg, null, 2);
}
```

### GitHub Actions Integration

**.github/workflows/template-release.yml:**
```yaml
name: Template Release

on:
  push:
    tags: ['v*']

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build CLI
        run: pnpm --filter cli build
        
      - name: Create template archives
        run: |
          cd packages/template
          tar -czf ../../template-default.tar.gz .
          cd ../..
          
      - name: Create GitHub Release
        uses: softprops/action-gh-release@v1
        with:
          files: |
            template-*.tar.gz
            packages/cli/dist/*
          generate_release_notes: true
```

### Step 2: Build and Test Package)

## 1. Repository Structure Setup

Setup your repository with pnpm workspace to manage both the template and CLI:

```
react-template/                  # GitHub repository root
├── package.json                 # Root workspace configuration
├── pnpm-workspace.yaml         # pnpm workspace config
├── README.md                   # Repository documentation
├── LICENSE
├── .github/
│   ├── workflows/
│   │   └── release.yml         # CI/CD for releases
│   └── copilot-instructions.md
├── packages/
│   ├── cli/                    # CLI package
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── index.ts        # CLI entry point
│   │   │   ├── commands/
│   │   │   ├── utils/
│   │   │   └── templates/
│   │   └── bin/
│   │       └── create-app.js
│   └── template/               # Template package
│       ├── package.json
│       ├── README.md
│       ├── template.json
│       ├── .gitignore
│       ├── index.html
│       ├── vite.config.ts
│       ├── vitest.config.ts
│       ├── tsconfig.json
│       ├── biome.jsonc
│       ├── lefthook.yml
│       ├── .vscode/
│       ├── src/                # Feature-Slice Design structure
│       │   ├── app/
│       │   ├── pages/
│       │   ├── features/
│       │   └── shared/
│       └── public/
└── scripts/
    ├── build-template.ts       # Template building scripts
    └── release.ts              # Release automation
```
│       │   └── i18next.d.ts
│       ├── app/              # Application layer
│       │   ├── main.tsx
│       │   ├── layout/
│       │   ├── provider/
│       │   ├── routes/
│       │   └── styles/
│       ├── pages/            # Page components
│       │   └── about/
│       ├── features/         # Business logic features
│       ├── shared/           # Shared utilities & components
│       │   ├── api/          # API layer with contracts
│       │   ├── asset/        # Static assets
│       │   ├── config/       # Configuration files
│       │   ├── i18n/         # Internationalization
│       │   ├── lib/          # Utility libraries
│       │   ├── store/        # State management
│       │   └── ui/           # UI components (Chakra + custom)
│       └── route-tree.gen.ts # Auto-generated routes
└── bin/                     # CLI scripts (optional)
    └── create-app.js
```

## 2. Workspace Configuration

### Root package.json
```json
{
  "name": "react-template",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "Modern React template with enterprise-grade tooling",
  "repository": {
    "type": "git",
    "url": "https://github.com/username/react-template.git"
  },
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "build": "pnpm run --recursive build",
    "dev": "pnpm run --filter template dev",
    "test": "pnpm run --recursive test",
    "lint": "pnpm run --recursive lint",
    "clean": "pnpm run --recursive clean",
    "cli:dev": "pnpm run --filter cli dev",
    "cli:build": "pnpm run --filter cli build",
    "template:dev": "pnpm run --filter template dev",
    "release": "pnpm run cli:build && node scripts/release.js"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "tsx": "^4.0.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "pnpm": ">=8.0.0"
  }
}
```

### pnpm-workspace.yaml
```yaml
packages:
  - 'packages/*'
  
# Shared dependencies hoisting
shared-workspace-lockfile: true
prefer-workspace-packages: true
```

## 3. CLI Tool Development

### CLI Package Structure (packages/cli/)

#### packages/cli/package.json
```json
{
  "name": "create-modern-react-app",
  "version": "1.0.0",
  "description": "CLI tool to create modern React applications",
  "type": "module",
  "bin": {
    "create-modern-react-app": "./bin/index.js"
  },
  "files": [
    "bin",
    "dist",
    "templates"
  ],
  "scripts": {
    "build": "tsc",
    "dev": "tsx src/index.ts",
    "test": "vitest"
  },
  "dependencies": {
    "commander": "^11.0.0",
    "inquirer": "^9.0.0",
    "chalk": "^5.0.0",
    "ora": "^7.0.0",
    "fs-extra": "^11.0.0",
    "execa": "^8.0.0",
    "validate-npm-package-name": "^5.0.0"
  },
  "devDependencies": {
    "@types/fs-extra": "^11.0.0",
    "@types/inquirer": "^9.0.0",
    "typescript": "^5.0.0",
    "tsx": "^4.0.0",
    "vitest": "^1.0.0"
  }
}
```

### Step 2: Create Template-specific package.json

Create `template/package.json` with placeholder values:

```json
{
  "name": "{{projectName}}",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "chakra:eject": "chakra eject --outdir src/theme",
    "chakra:snippet:add": "chakra snippet add --outdir src/shared/ui/chakra",
    "chakra:snippet:add-all": "chakra snippet add --all --outdir src/shared/ui/chakra",
    "chakra:typegen": "chakra typegen ./src/shared/ui/chakra/theme.ts",
    "check-types": "tsc --noEmit",
    "check-circular": "dpdm --exit-code circular:1 --no-warning --no-tree --progress ./src/app/main.tsx",
    "clean": "rm -rf dist .turbo node_modules/.cache",
    "format-and-lint": "biome check --write --unsafe",
    "lint": "biome lint --write",
    "prepare": "lefthook install",
    "test": "vitest",
    "test:coverage": "vitest run --coverage --passWithNoTests",
    "test:run": "vitest run --passWithNoTests",
    "test:ui": "vitest --ui",
    "test:watch": "vitest --watch"
  },
  "dependencies": {
    "@chakra-ui/react": "^3.26.0",
    "@emotion/react": "^11.14.0",
    "@tanstack/react-devtools": "^0.5.5",
    "@tanstack/react-query": "^5.85.9",
    "@tanstack/react-query-devtools": "^5.85.9",
    "@tanstack/react-router": "^1.131.32",
    "@tanstack/react-router-devtools": "^1.131.32",
    "axios": "^1.11.0",
    "i18next": "^25.4.2",
    "next-themes": "^0.4.6",
    "query-string": "^9.2.2",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-hook-form": "^7.62.0",
    "react-i18next": "^15.7.3",
    "react-icons": "^5.5.0",
    "zod": "^4.1.5",
    "zustand": "^5.0.8"
  },
  "devDependencies": {
    "@biomejs/biome": "2.2.2",
    "@chakra-ui/cli": "^3.26.0",
    "@commitlint/cli": "^19.8.1",
    "@tanstack/devtools-vite": "^0.2.10",
    "@tanstack/router-plugin": "^1.131.32",
    "@testing-library/jest-dom": "^6.8.0",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/node": "^24.3.0",
    "@types/react": "^19.1.10",
    "@types/react-dom": "^19.1.7",
    "@vitejs/plugin-react-swc": "^4.0.0",
    "commitizen": "^4.3.1",
    "commitlint-config-gitmoji": "^2.3.1",
    "cz-git": "^1.12.0",
    "dpdm": "^3.14.0",
    "glob": "^11.0.3",
    "globals": "^16.3.0",
    "i18next-browser-languagedetector": "^8.2.0",
    "i18next-resources-to-backend": "^1.2.1",
    "jsdom": "^26.1.0",
    "jsdom-testing-mocks": "^1.15.2",
    "lefthook": "^1.12.3",
    "typescript": "~5.8.3",
    "validate-branch-name": "^1.3.2",
    "vite": "^7.1.2",
    "vite-tsconfig-paths": "^5.1.4",
    "vitest": "^3.2.4"
  }
}
```

### Step 3: Create Template README

Create `template/README.md`:

```markdown
# {{projectName}}

A modern React application built with enterprise-grade tooling and Feature-Slice Design architecture.

## 🚀 Quick Start

1. Install dependencies:
   \`\`\`bash
   bun install
   \`\`\`

2. Start development server:
   \`\`\`bash
   bun dev
   \`\`\`

3. Build for production:
   \`\`\`bash
   bun build
   \`\`\`

## ✨ Features

### 🏗️ Architecture
- 📁 Feature-Slice Design for scalable structure
- 🌐 File-based routing with TanStack Router
- 🌍 Internationalization (i18n) with dynamic loading
- 🔄 Type-safe API layer with Zod validation

### 🎨 UI & Styling
- ⚡ Chakra UI v3 with emotion-based styling
- � Custom component extensions and hooks
- 🌙 Dark/light theme support
- 📱 Responsive design ready

### 🔧 Developer Experience
- 🦄 Biome for formatting and linting
- 🧪 Vitest for testing with coverage
- 🔒 TypeScript strict mode
- 🪝 Git hooks with Lefthook
- 📊 Bundle analysis and circular dependency detection

### 🗃️ State Management
- 🔄 TanStack Query for server state
- 🏪 Zustand for client state
- 📝 React Hook Form for forms

## 📚 Available Scripts

- \`bun dev\` - Start development server
- \`bun build\` - Build for production  
- \`bun test\` - Run tests
- \`bun test:coverage\` - Run tests with coverage
- \`bun format-and-lint\` - Format and lint code
- \`bun check-types\` - TypeScript type checking
- \`bun chakra:snippet:add [Component]\` - Add Chakra UI components

## 🏗️ Project Structure

\`\`\`
src/
├── app/          # Application layer
├── pages/        # Page components  
├── features/     # Business logic features
└── shared/       # Shared utilities & components
    ├── api/      # API layer with contracts
    ├── i18n/     # Internationalization
    ├── lib/      # Utility libraries
    ├── store/    # State management
    └── ui/       # UI components
\`\`\`

Enjoy coding! 🚀
```

## 4. Template Configuration

### Template Package Structure (packages/template/)

Your template should be a complete, working React application with all your enterprise features:

#### packages/template/package.json
```json
{
  "name": "{{PROJECT_NAME}}",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "chakra:eject": "chakra eject --outdir src/shared/ui/chakra/theme",
    "chakra:snippet:add": "chakra snippet add --outdir src/shared/ui/chakra",
    "chakra:typegen": "chakra typegen ./src/shared/ui/chakra/theme.ts",
    "chakra:analyze": "bun scripts/analyze-chakra-usage.ts",
    "check-types": "tsc --noEmit",
    "check-circular": "dpdm --exit-code circular:1 --no-warning --no-tree --progress ./src/app/main.tsx",
    "format-and-lint": "biome check --write --unsafe",
    "lint": "biome lint --write",
    "prepare": "lefthook install",
    "test": "vitest",
    "test:coverage": "vitest run --coverage --passWithNoTests",
    "test:ui": "vitest --ui"
  },
  "dependencies": {
    "@chakra-ui/react": "^3.26.0",
    "@emotion/react": "^11.14.0",
    "@tanstack/react-query": "^5.85.9",
    "@tanstack/react-router": "^1.131.32",
    "axios": "^1.11.0",
    "i18next": "^25.4.2",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-hook-form": "^7.62.0",
    "react-i18next": "^15.7.3",
    "zod": "^4.1.5",
    "zustand": "^5.0.8"
  },
  "devDependencies": {
    "@biomejs/biome": "2.2.2",
    "@chakra-ui/cli": "^3.26.0",
    "@testing-library/react": "^16.3.0",
    "@types/node": "^24.3.0",
    "@types/react": "^19.1.10",
    "@types/react-dom": "^19.1.7",
    "@vitejs/plugin-react-swc": "^4.0.0",
    "@vitest/coverage-v8": "3.2.4",
    "lefthook": "^1.12.3",
    "typescript": "~5.8.3",
    "vite": "^7.1.2",
    "vitest": "^3.2.4"
  }
}
```

### Template Variants

Create multiple template variants in `packages/cli/templates/`:

```
packages/cli/templates/
├── default/          # Full-featured template
├── minimal/          # Lightweight version
└── enterprise/       # Extended with additional tools
```

#### Template Metadata (template.json)
```json
{
  "name": "Modern React Template",
  "description": "Enterprise-grade React template with Feature-Slice Design",
  "version": "1.0.0",
  "author": "Your Name",
  "repository": "https://github.com/username/react-template",
  "features": [
    "⚡ Vite + SWC",
    "🎨 Chakra UI v3 + Bundle Optimization", 
    "🏗️ Feature-Slice Design Architecture",
    "🌍 i18n with TanStack Router",
    "🧪 Vitest + Testing Library",
    "🔍 Biome (Format + Lint)",
    "🎯 TypeScript + Zod Validation",
    "🔄 Lefthook Git Hooks",
    "📊 Bundle Analysis Tools"
  ],
  "engines": {
    "node": ">=18.0.0"
  },
  "packageManager": {
    "npm": ">=8.0.0",
    "yarn": ">=1.22.0", 
    "pnpm": ">=8.0.0",
    "bun": ">=1.0.0"
  }
}
```

```json
{
  "name": "create-modern-react-app",
  "version": "1.0.0",
  "description": "A modern React template with Feature-Slice Design, TanStack Router, Chakra UI, and enterprise-grade tooling",
  "main": "index.js",
  "bin": {
    "create-modern-react-app": "./bin/create-app.js"
  },
  "files": ["template", "template.json", "bin"],
  "keywords": [
    "react",
    "vite",
    "typescript",
    "template",
    "boilerplate",
    "create-app",
    "feature-slice-design",
    "tanstack-router",
    "chakra-ui",
    "biome",
    "vitest",
    "i18n",
    "zustand",
    "react-query"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/your-username/modern-react-template.git"
  },
  "author": "Your Name <your.email@example.com>",
  "license": "MIT",
  "engines": {
    "node": ">=18.0.0"
  },
  "peerDependencies": {
    "bun": ">=1.0.0"
  }
}
```

## 4. Template Metadata

Create `template.json` for additional template configuration:

```json
{
  "package": {
    "dependencies": {
      "@chakra-ui/react": "^3.26.0",
      "@emotion/react": "^11.14.0",
      "@tanstack/react-devtools": "^0.5.5",
      "@tanstack/react-query": "^5.85.9",
      "@tanstack/react-query-devtools": "^5.85.9",
      "@tanstack/react-router": "^1.131.32",
      "@tanstack/react-router-devtools": "^1.131.32",
      "axios": "^1.11.0",
      "i18next": "^25.4.2",
      "next-themes": "^0.4.6",
      "query-string": "^9.2.2",
      "react": "^19.1.1",
      "react-dom": "^19.1.1",
      "react-hook-form": "^7.62.0",
      "react-i18next": "^15.7.3",
      "react-icons": "^5.5.0",
      "zod": "^4.1.5",
      "zustand": "^5.0.8"
    },
    "devDependencies": {
      "@biomejs/biome": "2.2.2",
      "@chakra-ui/cli": "^3.26.0",
      "@commitlint/cli": "^19.8.1",
      "@tanstack/devtools-vite": "^0.2.10",
      "@tanstack/router-plugin": "^1.131.32",
      "@testing-library/jest-dom": "^6.8.0",
      "@testing-library/react": "^16.3.0",
      "@testing-library/user-event": "^14.6.1",
      "@types/node": "^24.3.0",
      "@types/react": "^19.1.10",
      "@types/react-dom": "^19.1.7",
      "@vitejs/plugin-react-swc": "^4.0.0",
      "commitizen": "^4.3.1",
      "commitlint-config-gitmoji": "^2.3.1",
      "cz-git": "^1.12.0",
      "dpdm": "^3.14.0",
      "glob": "^11.0.3",
      "globals": "^16.3.0",
      "i18next-browser-languagedetector": "^8.2.0",
      "i18next-resources-to-backend": "^1.2.1",
      "jsdom": "^26.1.0",
      "jsdom-testing-mocks": "^1.15.2",
      "lefthook": "^1.12.3",
      "typescript": "~5.8.3",
      "validate-branch-name": "^1.3.2",
      "vite": "^7.1.2",
      "vite-tsconfig-paths": "^5.1.4",
      "vitest": "^3.2.4"
    },
    "scripts": {
      "dev": "vite",
      "build": "tsc -b && vite build",
      "preview": "vite preview",
      "chakra:snippet:add": "chakra snippet add --outdir src/shared/ui/chakra",
      "check-types": "tsc --noEmit",
      "format-and-lint": "biome check --write --unsafe",
      "test": "vitest",
      "test:coverage": "vitest run --coverage --passWithNoTests"
    }
  }
}
```

## 5. Distribution Methods

### Method 1: Direct GitHub Clone

Users can clone your repository directly:

```bash
# Clone the repository
git clone https://github.com/username/react-template.git my-project
cd my-project

# Remove git history and reinitialize
rm -rf .git
git init
git add .
git commit -m "feat: ✨ initial commit"

# Move template files to root and clean up
mv packages/template/* .
mv packages/template/.* . 2>/dev/null || true
rm -rf packages/

# Install dependencies with preferred package manager
pnpm install  # or npm/yarn/bun
```

### Method 2: CLI Tool via npx/bunx

Publish your CLI to npm registry for easier use:

```bash
# Build the CLI
cd packages/cli
npm run build
npm publish

# Users can then use:
npx create-modern-react-app my-project
# or
bunx create-modern-react-app my-project
```

### Method 3: GitHub Releases with Assets

Create release assets for different package managers:

```bash
# In your release workflow
pnpm build
pnpm pack --pack-destination ./dist

# Create release with template archives
gh release create v1.0.0 \
  ./dist/template-default.tar.gz \
  ./dist/template-minimal.tar.gz \
  ./dist/template-enterprise.tar.gz
```

### Method 4: Git Clone with Degit

Users can use degit for clean cloning:

```bash
# Install degit globally
npm install -g degit

# Clone template without git history
degit username/react-template/packages/template my-project
cd my-project
git init && git add . && git commit -m "feat: ✨ initial commit"
```

### Step 2: Version and Publish

1. **Update version** (if needed):

   ```bash
   npm version patch  # or minor, major
   ```

2. **Publish to npm**:
   ```bash
   npm publish
   ```

### Step 3: Publishing with Different Scopes

For scoped packages (recommended to avoid name conflicts):

```bash
# Update package.json name to:
"name": "@your-username/create-react-app"

# Publish
npm publish --access public
```

## 6. Usage Examples

After publishing, users can create new projects using:

### With npm:

```bash
npm create @your-username/react-app my-app
# or
npx create-@your-username/react-app my-app
```

### With Bun:

```bash
bun create @your-username/react-app my-app
```

### With Yarn:

```bash
yarn create @your-username/react-app my-app
```

### With pnpm:

```bash
pnpm create @your-username/react-app my-app
```

## 7. Advanced Features

### Option 1: Add CLI Script

Create `bin/create-app.js`:

```javascript
#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

const projectName = process.argv[2];

if (!projectName) {
  console.error('Please specify a project name:');
  console.log('  npm create modern-react-app my-app');
  process.exit(1);
}

console.log(`Creating a modern React app in ${projectName}...`);

const templatePath = path.join(__dirname, '..', 'template');
const targetPath = path.join(process.cwd(), projectName);

// Copy template files
const cp = spawn('cp', ['-r', templatePath, targetPath], { stdio: 'inherit' });

cp.on('close', (code) => {
  if (code === 0) {
    console.log(`\nSuccess! Created ${projectName} at ${targetPath}`);
    console.log('Inside that directory, you can run several commands:');
    console.log('');
    console.log('  bun dev');
    console.log('    Starts the development server.');
    console.log('');
    console.log('  bun build');
    console.log('    Bundles the app into static files for production.');
    console.log('');
    console.log('  bun test');
    console.log('    Runs the test suite.');
    console.log('');
    console.log('  bun format-and-lint');
    console.log('    Formats and lints your code.');
    console.log('');
    console.log('We suggest that you begin by typing:');
    console.log('');
    console.log(`  cd ${projectName}`);
    console.log('  bun install');
    console.log('  bun dev');
    console.log('');
    console.log('Happy hacking!');
  }
});
```

### Option 2: Enterprise Features Included

Your template now includes several enterprise-grade features:

#### 🏗️ Feature-Slice Design Architecture
```
src/
├── app/          # Application layer (router, providers)
├── pages/        # Page-level components  
├── features/     # Business logic features
└── shared/       # Reusable utilities, UI, configurations
```

#### 🌐 Internationalization & Routing
- File-based routing with locale parameters: `/$locale/about`
- Dynamic i18n loading via camelCase → kebab-case transformation
- Locale-aware navigation with `useLocaleNavigate()` hook

#### 🎨 Modern UI System
- Chakra UI v3 with emotion-based styling
- Custom component extensions (Field, InputGroup, Tooltip)
- Hook-form integration for type-safe forms
- Theme customization via `src/shared/ui/chakra/`

#### 🔒 Type-Safe API Layer
```typescript
// All API calls go through validated contracts
const response = await API_CLIENT.get('/endpoint');
return responseContract(MySchema)(response);

// Error handling with Zod validation
const errorInfo = getErrorInfo(error);
```

#### 🧪 Comprehensive Testing
```bash
bun test                    # Run all tests (Vitest + jsdom)
bun test:coverage          # Generate coverage reports  
bun test:ui                # Visual test interface
```

#### 🔍 Code Quality Pipeline
```bash
bun format-and-lint        # Biome format + lint
bun check-types           # TypeScript validation
bun check-circular        # Dependency cycle detection
```

### Option 3: Template Variants

Create multiple template configurations:

- `template-minimal/` - Core architecture only
- `template-full/` - All enterprise features
- `template-chakra-v2/` - Legacy Chakra UI support
- `template-mui/` - Material-UI alternative

## Best Practices

1. **Feature-Slice Design**: Organize code by business logic, not technical layers
2. **Type Safety First**: Use Zod for runtime validation + TypeScript for compile-time safety
3. **Modern Tooling**: Prefer Biome over ESLint/Prettier for unified experience
4. **Barrel Exports**: Use index.ts files for clean imports (`import { TEXT_LIB } from '@/shared/lib/text'`)
5. **Locale-Aware Routing**: Always use `useLocaleNavigate()` instead of raw `navigate()`
6. **API Contract Validation**: All API responses must go through Zod schema validation
7. **Real Timer Testing**: Use real timers for integration tests over mocked timers
8. **Component Library Integration**: Leverage Chakra UI snippets and custom extensions
9. **Internationalization**: Use dynamic i18n loading with camelCase → kebab-case mapping
10. **Enterprise Standards**: Include comprehensive testing, type checking, and circular dependency detection

## Maintenance

1. **Dependency Updates**: Use `bun update` regularly for latest versions
2. **Biome Configuration**: Keep formatting rules consistent across team
3. **Theme Customization**: Update Chakra UI theme tokens as design system evolves
4. **Translation Management**: Monitor i18n files for missing translations
5. **Performance Monitoring**: Use TanStack Query dev tools for cache optimization
6. **Type Generation**: Run `bun chakra:typegen` after theme changes

## Troubleshooting

### Common Issues

1. **Bun vs npm compatibility**: Some packages may require npm, use `.npmrc` for overrides
2. **Biome configuration conflicts**: Ensure `.vscode/settings.json` disables conflicting extensions
3. **Chakra UI v3 breaking changes**: Use migration guide from v2 to v3
4. **TanStack Router cache**: Clear `.tanstack` cache directory for route changes
5. **i18n file loading**: Verify camelCase → kebab-case transformation matches file names
6. **Zod validation errors**: Check API response shapes match schema definitions
7. **Feature-Slice imports**: Use absolute imports with `@/` alias, avoid relative paths across layers

### Testing Your Template

```bash
# Test with Bun (recommended)
bun create ./path/to/template test-project
cd test-project
bun install
bun dev

# Test all development workflows
bun test
bun format-and-lint
bun check-types
bun check-circular
```

## Next Steps

1. Clone this repository as your template base
2. Customize `template.json` with your package details  
3. Update theme tokens in `src/shared/ui/chakra/`
4. Add your business logic features in `src/features/`
5. Configure i18n languages in `src/shared/i18n/`
6. Test locally with various scenarios
7. Publish to npm with `bun publish`
8. Share with the React community!

## Happy templating! 🎉
