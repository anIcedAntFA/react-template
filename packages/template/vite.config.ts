import { devtools } from '@tanstack/devtools-vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import viteReact from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	plugins: [
		devtools(),
		tanstackRouter({
			target: 'react',
			autoCodeSplitting: true,
		}),
		viteReact(),
		tsconfigPaths(),
	],
	resolve: {
		alias: {
			'@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), './src'),
		},
	},
	envDir: './env',
	server: {
		host: true,
		hmr: true,
		port: 3000,
	},
	preview: {
		port: 4000,
	},
	build: {
		outDir: 'dist',
		sourcemap: true,
		target: 'esnext',
		minify: 'esbuild',
		cssMinify: 'esbuild',
		cssCodeSplit: true,
		modulePreload: { polyfill: true },
		assetsInlineLimit: 4096,
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						const packageName = id.split('node_modules/')[1].split('/')[0];
						const knownEmptyPackages = [
							'@babel',
							'@swc',
							'@floating-ui',
							'@internationalized',
							'clsx',
							'goober',
							'html-parse-stringify',
							'perfect-freehand',
							'proxy-compare',
							'solid-js',
							'uqr',
							'void-elements',
						];

						// Avoid creating chunks for known empty packages
						if (knownEmptyPackages.includes(packageName)) {
							return;
						}

						return packageName;
					}
				},
			},
		},
	},
});
