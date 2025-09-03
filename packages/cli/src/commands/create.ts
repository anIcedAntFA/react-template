import chalk from 'chalk';
import fs from 'fs-extra';
import inquirer from 'inquirer';
import ora from 'ora';

import { execSync } from 'node:child_process';
import path from 'node:path';

import { transformPackageJson } from '../transformers/package-json.js';
import {
	type CLIOptions,
	PackageManager,
	type TemplateConfig,
	TemplateConfigSchema,
	TemplateVariant,
	TemplateVariants,
} from '../types.js';
import { validateProjectName } from '../utils/validation.js';

export async function createProject(
	projectName?: string,
	options: CLIOptions = {},
): Promise<void> {
	const config = await collectConfig(projectName, options);

	// Validate configuration
	const validatedConfig = TemplateConfigSchema.parse(config);

	await scaffoldProject(validatedConfig);
}

async function collectConfig(
	projectName?: string,
	options: CLIOptions = {},
): Promise<TemplateConfig> {
	const questions: any[] = [];

	// Project name
	if (!projectName) {
		questions.push({
			type: 'input',
			name: 'projectName',
			message: 'What is your project name?',
			default: 'my-react-app',
			validate: validateProjectName,
		});
	}

	// Package manager
	if (!options.packageManager) {
		questions.push({
			type: 'list',
			name: 'packageManager',
			message: 'Which package manager would you like to use?',
			choices: [
				{ name: 'pnpm (recommended)', value: PackageManager.PNPM },
				{ name: 'npm', value: PackageManager.NPM },
				{ name: 'yarn', value: PackageManager.YARN },
				{ name: 'bun', value: PackageManager.BUN },
			],
			default: PackageManager.PNPM,
		});
	}

	// Template variant
	if (!options.template) {
		questions.push({
			type: 'list',
			name: 'variant',
			message: 'Which template variant would you like?',
			choices: Object.entries(TemplateVariants).map(([key, meta]) => ({
				name: `${meta.name} - ${meta.description}`,
				value: key as TemplateVariant,
			})),
			default: TemplateVariant.DEFAULT,
		});
	}

	// Feature toggles
	if (options.typescript === undefined) {
		questions.push({
			type: 'confirm',
			name: 'typescript',
			message: 'Include TypeScript?',
			default: true,
		});
	}

	if (options.i18n === undefined) {
		questions.push({
			type: 'confirm',
			name: 'i18n',
			message: 'Include internationalization (i18n)?',
			default: true,
		});
	}

	if (options.testing === undefined) {
		questions.push({
			type: 'confirm',
			name: 'testing',
			message: 'Include testing setup?',
			default: true,
		});
	}

	const answers = await inquirer.prompt(questions as any);

	return {
		projectName: projectName || answers.projectName,
		packageManager: options.packageManager || answers.packageManager,
		variant: options.template || answers.variant,
		gitInit: options.gitInit ?? true,
		skipInstall: options.skipInstall ?? false,
		typescript: options.typescript ?? answers.typescript ?? true,
		i18n: options.i18n ?? answers.i18n ?? true,
		testing: options.testing ?? answers.testing ?? true,
	};
}

async function scaffoldProject(config: TemplateConfig): Promise<void> {
	const targetPath = path.resolve(process.cwd(), config.projectName);

	// Resolve template path - works both in development and when published
	const cliDir = path.dirname(path.dirname(process.argv[1] || __filename));
	const templatePath = path.resolve(cliDir, '..', 'template');

	// Fallback for development - look for template in workspace
	const fallbackTemplatePath = path.resolve(
		process.cwd(),
		'packages',
		'template',
	);
	const finalTemplatePath = (await fs.pathExists(templatePath))
		? templatePath
		: fallbackTemplatePath;

	// Check if template exists
	if (!(await fs.pathExists(finalTemplatePath))) {
		throw new Error(`Template not found at ${finalTemplatePath}`);
	}

	// Check if directory already exists
	if (await fs.pathExists(targetPath)) {
		throw new Error(`Directory ${config.projectName} already exists`);
	}

	const spinner = ora('Creating project structure...').start();

	try {
		// Copy template files
		await fs.copy(finalTemplatePath, targetPath, {
			filter: (src: string) => {
				const relativePath = path.relative(finalTemplatePath, src);
				const variant = TemplateVariants[config.variant];

				// Exclude files based on variant
				if (variant.exclude) {
					for (const excludePattern of variant.exclude) {
						if (relativePath.includes(excludePattern)) {
							return false;
						}
					}
				}

				// Feature-based exclusions
				if (!config.i18n && relativePath.includes('i18n')) {
					return false;
				}

				if (
					!config.testing &&
					(relativePath.includes('test') || relativePath.includes('spec'))
				) {
					return false;
				}

				return true;
			},
		});

		spinner.text = 'Customizing template...';

		// Transform package.json
		const packageJsonPath = path.join(targetPath, 'package.json');
		if (await fs.pathExists(packageJsonPath)) {
			const packageContent = await fs.readFile(packageJsonPath, 'utf-8');
			const transformedContent = transformPackageJson(packageContent, config);
			await fs.writeFile(packageJsonPath, transformedContent);
		}

		// Initialize git repository
		if (config.gitInit) {
			spinner.text = 'Initializing git repository...';
			execSync('git init', { cwd: targetPath, stdio: 'ignore' });
			execSync('git add .', { cwd: targetPath, stdio: 'ignore' });
			execSync('git commit -m "feat: ✨ initial commit"', {
				cwd: targetPath,
				stdio: 'ignore',
			});
		}

		// Install dependencies
		if (!config.skipInstall) {
			spinner.text = 'Installing dependencies...';
			const installCommand = getInstallCommand(config.packageManager);
			execSync(installCommand, { cwd: targetPath, stdio: 'ignore' });
		}

		spinner.succeed('Project created successfully!');

		// Show next steps
		console.log(chalk.blue('\n📋 Next steps:'));
		console.log(chalk.gray(`  cd ${config.projectName}`));

		if (config.skipInstall) {
			console.log(chalk.gray(`  ${config.packageManager} install`));
		}

		console.log(chalk.gray(`  ${config.packageManager} dev`));
		console.log(chalk.gray('\n🎉 Happy coding!'));
	} catch (error) {
		spinner.fail('Failed to create project');
		throw error;
	}
}

function getInstallCommand(packageManager: PackageManager): string {
	switch (packageManager) {
		case PackageManager.NPM:
			return 'npm install';
		case PackageManager.YARN:
			return 'yarn install';
		case PackageManager.PNPM:
			return 'pnpm install';
		case PackageManager.BUN:
			return 'bun install';
		default:
			return 'npm install';
	}
}
