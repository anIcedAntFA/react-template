import { z } from 'zod';

export enum PackageManager {
	NPM = 'npm',
	YARN = 'yarn',
	PNPM = 'pnpm',
	BUN = 'bun',
}

export enum TemplateVariant {
	DEFAULT = 'default',
	MINIMAL = 'minimal',
	ENTERPRISE = 'enterprise',
}

export const TemplateConfigSchema = z.object({
	projectName: z.string().min(1),
	packageManager: z.nativeEnum(PackageManager),
	variant: z.nativeEnum(TemplateVariant),
	gitInit: z.boolean(),
	skipInstall: z.boolean(),
	typescript: z.boolean(),
	i18n: z.boolean(),
	testing: z.boolean(),
	description: z.string().optional(),
	author: z.string().optional(),
});

export type TemplateConfig = z.infer<typeof TemplateConfigSchema>;

export interface CLIOptions {
	template?: TemplateVariant;
	packageManager?: PackageManager;
	gitInit?: boolean;
	skipInstall?: boolean;
	typescript?: boolean;
	i18n?: boolean;
	testing?: boolean;
}

export interface TemplateMetadata {
	name: string;
	description: string;
	features: string[];
	exclude?: string[];
	include?: string[];
}

export const TemplateVariants: Record<TemplateVariant, TemplateMetadata> = {
	[TemplateVariant.DEFAULT]: {
		name: 'Default React Template',
		description: 'Full-featured React template with all tools',
		features: ['router', 'i18n', 'chakra', 'testing', 'linting'],
	},
	[TemplateVariant.MINIMAL]: {
		name: 'Minimal React Template',
		description: 'Lightweight template with basic setup',
		features: ['router', 'chakra'],
		exclude: ['src/features/', 'src/shared/i18n/'],
	},
	[TemplateVariant.ENTERPRISE]: {
		name: 'Enterprise React Template',
		description: 'Enterprise-ready with advanced tooling',
		features: [
			'router',
			'i18n',
			'chakra',
			'testing',
			'linting',
			'storybook',
			'docker',
		],
		include: ['docker/', '.dockerignore', 'Dockerfile'],
	},
};
