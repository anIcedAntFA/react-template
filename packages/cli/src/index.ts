#!/usr/bin/env node

import chalk from 'chalk';
import { program } from 'commander';

import { createProject } from './commands/create.js';
import { PackageManager, TemplateVariant } from './types.js';

program
	.name('create-modern-react-app')
	.description('Create a modern React application from template')
	.version('1.0.0');

program
	.argument('[project-name]', 'Name of the project to create')
	.option(
		'-t, --template <variant>',
		`Template variant (${Object.values(TemplateVariant).join(', ')})`,
		TemplateVariant.DEFAULT,
	)
	.option(
		'-pm, --package-manager <manager>',
		`Package manager (${Object.values(PackageManager).join(', ')})`,
		PackageManager.PNPM,
	)
	.option('--no-git-init', 'Skip git repository initialization')
	.option('--skip-install', 'Skip dependency installation')
	.option('--no-typescript', 'Disable TypeScript')
	.option('--no-i18n', 'Disable internationalization')
	.option('--no-testing', 'Disable testing setup')
	.action(async (projectName, options) => {
		try {
			console.log(chalk.blue('🚀 Create Modern React App'));
			console.log(chalk.gray('Creating your new React application...\n'));

			await createProject(projectName, options);

			console.log(chalk.green('\n✨ Project created successfully!'));
			console.log(chalk.gray('Happy coding! 🎉'));
		} catch (error) {
			console.error(chalk.red('\n❌ Error creating project:'));
			console.error(
				chalk.red(error instanceof Error ? error.message : String(error)),
			);
			process.exit(1);
		}
	});

program.parse();
