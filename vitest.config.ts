import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default mergeConfig(
	viteConfig,
	defineConfig({
		test: {
			globals: true,
			watch: false,
			environment: 'jsdom',
			include: ['**/*.test.{ts,tsx}'],
			exclude: [
				...configDefaults.exclude,
				'**/coverage/**',
				'**/dist/**',
				'**/e2e/**',
				'**/.{idea,git,cache,output,temp}/**',
			],
			setupFiles: './vitest.setup.ts',
			silent: true,
			reporters: ['junit', 'default'],
			outputFile: './coverage/test-report.xml',
			coverage: {
				enabled: true,
				provider: 'v8',
				reporter: ['json-summary', 'text'],
				exclude: [
					'**.test.**',
					'**/assets/*',
					'**/__test__/**',
					'**/messages.ts',
				],
			},
		},
	}),
);
