export function validateProjectName(name: string): boolean | string {
	if (!name || name.trim().length === 0) {
		return 'Project name is required';
	}

	if (name.length < 1) {
		return 'Project name must be at least 1 character long';
	}

	if (name.length > 214) {
		return 'Project name must be less than 214 characters';
	}

	if (name.toLowerCase() !== name) {
		return 'Project name must be lowercase';
	}

	if (/^[._]/.test(name)) {
		return 'Project name cannot start with a dot or underscore';
	}

	if (!/^[a-z0-9][a-z0-9._-]*$/.test(name)) {
		return 'Project name can only contain lowercase letters, numbers, dots, hyphens, and underscores';
	}

	// Reserved npm package names
	const reservedNames = [
		'node_modules',
		'favicon.ico',
		'package.json',
		'package-lock.json',
		'yarn.lock',
		'pnpm-lock.yaml',
		'bun.lockb',
	];

	if (reservedNames.includes(name)) {
		return `Project name "${name}" is reserved`;
	}

	// Common directory names that might cause conflicts
	const conflictNames = [
		'src',
		'dist',
		'build',
		'public',
		'assets',
		'static',
		'config',
		'scripts',
		'test',
		'tests',
		'__tests__',
		'spec',
		'docs',
		'documentation',
	];

	if (conflictNames.includes(name)) {
		return `Project name "${name}" might conflict with common directory names`;
	}

	return true;
}

export function validatePackageName(name: string): boolean {
	return /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/.test(name);
}
