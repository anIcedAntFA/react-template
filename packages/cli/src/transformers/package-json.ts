import type { TemplateConfig } from '../types.js';

export function transformPackageJson(
	content: string,
	config: TemplateConfig,
): string {
	const pkg = JSON.parse(content);

	// Update package metadata
	pkg.name = config.projectName;
	pkg.description =
		config.description || `Modern React application - ${config.projectName}`;
	pkg.version = '0.1.0';
	pkg.author = config.author || '';

	// Remove template-specific fields
	delete pkg.bin;
	delete pkg.files;
	delete pkg.publishConfig;

	// Update dependencies based on variant and features
	if (!config.i18n) {
		delete pkg.dependencies?.['react-i18next'];
		delete pkg.dependencies?.['i18next'];
		delete pkg.devDependencies?.['@types/i18next'];
	}

	if (!config.testing) {
		delete pkg.devDependencies?.['vitest'];
		delete pkg.devDependencies?.['@testing-library/react'];
		delete pkg.devDependencies?.['@testing-library/jest-dom'];
		delete pkg.devDependencies?.['@testing-library/user-event'];
		delete pkg.devDependencies?.['jsdom'];
	}

	if (!config.typescript) {
		delete pkg.devDependencies?.['typescript'];
		delete pkg.devDependencies?.['@types/react'];
		delete pkg.devDependencies?.['@types/react-dom'];
		delete pkg.devDependencies?.['@types/node'];
	}

	// Update scripts based on package manager
	if (config.packageManager === 'pnpm') {
		pkg.scripts = {
			...pkg.scripts,
			'install:clean': 'pnpm store prune && pnpm install',
		};
	}

	// Clean up empty objects
	if (pkg.dependencies && Object.keys(pkg.dependencies).length === 0) {
		delete pkg.dependencies;
	}
	if (pkg.devDependencies && Object.keys(pkg.devDependencies).length === 0) {
		delete pkg.devDependencies;
	}

	return JSON.stringify(pkg, null, 2);
}
