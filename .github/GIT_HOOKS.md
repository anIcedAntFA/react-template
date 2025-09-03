# Git Hooks Configuration

This project uses [Lefthook](https://github.com/evilmartians/lefthook) for managing Git hooks to ensure code quality and consistency.

## 🎯 Hook Overview

### Pre-commit (runs on every commit)
- **Format & Lint**: Automatically formats code with Biome
- **Type Check**: Validates TypeScript types
- **Circular Dependencies**: Detects circular imports
- **Fast Tests**: Runs tests with `--bail=1` for quick feedback
- **Branch Name**: Validates branch naming convention

### Pre-push (runs before pushing to remote)
- **Full Type Check**: Comprehensive TypeScript validation
- **Test Coverage**: Complete test suite with coverage report
- **Build Check**: Ensures production build works
- **Final Circular Check**: Last dependency validation

### Commit Message (validates commit format)
- **Commitlint**: Validates commit messages against gitmoji convention

### Post-checkout/Post-merge (maintenance hooks)
- **Dependency Install**: Auto-installs deps when package files change
- **Cache Cleanup**: Clears build cache when configs change

## 🚀 Usage

### Installation
```bash
# Hooks are automatically installed via 'prepare' script
bun install

# Or manually install hooks
bun lefthook install
```

### Manual Hook Execution
```bash
# Test pre-commit hooks without committing
bun lefthook run pre-commit

# Test pre-push hooks
bun lefthook run pre-push

# Test specific command
bun lefthook run pre-commit format-and-lint
```

### Skipping Hooks (when needed)
```bash
# Skip all pre-commit hooks
git commit -m "fix: urgent hotfix" --no-verify

# Skip specific hook using LEFTHOOK environment variable
LEFTHOOK_EXCLUDE=test-related git commit -m "docs: update readme"

# Skip multiple hooks
LEFTHOOK_EXCLUDE=test-related,type-check git commit -m "wip: work in progress"
```

## 🔧 Configuration

The configuration is in `lefthook.yml`. Key features:

- **Parallel Execution**: Pre-commit hooks run in parallel for speed
- **File Filtering**: Hooks only run on relevant file types
- **Stage Fixed**: Auto-stages formatted files
- **Fail Fast**: Tests bail on first failure for quick feedback

## 🛠️ Customization

### Adding New Hooks
Edit `lefthook.yml` and add commands under the appropriate hook:

```yaml
pre-commit:
  commands:
    my-custom-check:
      glob: "*.{ts,tsx}"
      run: bun my-custom-script
```

### Disabling Hooks Temporarily
```bash
# Disable all hooks for this repo
bun lefthook uninstall

# Re-enable hooks
bun lefthook install
```

## 🎨 Branch Naming Convention

Branches must follow this pattern:
- `main`, `master`, `develop` (main branches)
- `feat/feature-name` (new features)
- `fix/bug-description` (bug fixes)
- `chore/task-description` (maintenance)
- `docs/documentation-update` (documentation)
- `refactor/code-improvement` (refactoring)
- `test/test-improvement` (testing)
- `perf/performance-improvement` (performance)
- `hotfix/urgent-fix` (urgent fixes)

Invalid branch names will be rejected during commit.

## 🧪 Testing Integration

Hooks integrate with your test suite:
- Pre-commit runs fast tests with `--bail=1`
- Pre-push runs full test suite with coverage
- Uses Vitest for consistent testing environment

## 📝 Commit Convention

Commits must follow the gitmoji convention configured in `commitlint.config.mjs`:
- `feat: ✨ new feature`
- `fix: 🐛 bug fix`
- `docs: 📚 documentation`
- `style: 💎 formatting`
- `refactor: ♻️ code refactoring`
- `test: 🧪 adding tests`
- `chore: 🔧 maintenance`

Use `bun commit` for interactive commit creation with proper formatting.
