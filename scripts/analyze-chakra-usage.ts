#!/usr/bin/env bun

/**
 * Bundle analyzer script for Chakra UI components
 * Scans your codebase to find which Chakra components are actually used
 */

import { glob } from 'glob';

import fs from 'node:fs';

// All available Chakra UI components
const CHAKRA_COMPONENTS = {
	recipes: [
		'badge',
		'button',
		'code',
		'container',
		'heading',
		'input',
		'inputAddon',
		'kbd',
		'link',
		'mark',
		'separator',
		'skeleton',
		'skipNavLink',
		'spinner',
		'textarea',
		'icon',
		'checkmark',
		'radiomark',
		'colorSwatch',
	],
	slotRecipes: [
		'accordion',
		'actionBar',
		'alert',
		'avatar',
		'blockquote',
		'breadcrumb',
		'card',
		'checkbox',
		'checkboxCard',
		'codeBlock',
		'collapsible',
		'colorPicker',
		'combobox',
		'dataList',
		'dialog',
		'drawer',
		'editable',
		'emptyState',
		'field',
		'fieldset',
		'fileUpload',
		'hoverCard',
		'list',
		'listbox',
		'menu',
		'nativeSelect',
		'numberInput',
		'pinInput',
		'popover',
		'progress',
		'progressCircle',
		'qrCode',
		'radioCard',
		'radioGroup',
		'ratingGroup',
		'scrollArea',
		'segmentGroup',
		'select',
		'slider',
		'stat',
		'status',
		'steps',
		'switch',
		'table',
		'tabs',
		'tag',
		'timeline',
		'toast',
		'tooltip',
		'treeView',
	],
	primitives: [
		'Box',
		'Flex',
		'Grid',
		'Stack',
		'HStack',
		'VStack',
		'Center',
		'Square',
		'Circle',
		'Spacer',
		'Text',
		'Heading',
		'Image',
		'Icon',
		'Show',
		'Portal',
		'ClientOnly',
		'Group',
		'InputElement',
		'Span',
		'IconButton',
		'Skeleton',
	],
};

async function analyzeUsage() {
	console.info('🔍 Analyzing Chakra UI component usage...\n');

	// Find all TypeScript/JavaScript files in src directory
	const files = await glob('src/**/*.{ts,tsx,js,jsx}', {
		ignore: ['**/node_modules/**', '**/dist/**', '**/*.test.*', '**/*.spec.*'],
	});

	const usedComponents = {
		recipes: new Set<string>(),
		slotRecipes: new Set<string>(),
		primitives: new Set<string>(),
	};

	for (const file of files) {
		const content = fs.readFileSync(file, 'utf-8');

		// Check for Chakra UI imports
		const chakraImports = content.match(/from ['"]@chakra-ui\/react['"][^;]*/g);

		if (chakraImports) {
			for (const importLine of chakraImports) {
				// Extract component names from import
				const componentMatches = importLine.match(/\{([^}]+)\}/);
				if (componentMatches) {
					const components = componentMatches[1]
						.split(',')
						.map((comp) => comp.trim())
						.filter((comp) => !comp.startsWith('type '));

					for (const component of components) {
						const cleanComponent = component.replace(/^type\s+/, '');

						// Check which category this component belongs to
						if (
							CHAKRA_COMPONENTS.recipes.includes(cleanComponent.toLowerCase())
						) {
							usedComponents.recipes.add(cleanComponent);
						} else if (
							CHAKRA_COMPONENTS.slotRecipes.includes(
								cleanComponent.toLowerCase(),
							)
						) {
							usedComponents.slotRecipes.add(cleanComponent);
						} else if (CHAKRA_COMPONENTS.primitives.includes(cleanComponent)) {
							usedComponents.primitives.add(cleanComponent);
						}
					}
				}
			}
		}

		// Also check for component usage in JSX
		for (const primitive of CHAKRA_COMPONENTS.primitives) {
			if (content.includes(`<${primitive}`)) {
				usedComponents.primitives.add(primitive);
			}
		}
	}

	// Print results
	console.info('📊 USAGE ANALYSIS RESULTS\n');

	console.info('🎨 RECIPES (Single component styles):');
	if (usedComponents.recipes.size === 0) {
		console.info('  ❌ None found');
	} else {
		Array.from(usedComponents.recipes)
			.sort()
			.forEach((comp) => {
				console.info(`  ✅ ${comp}`);
			});
	}

	console.info('\n🧩 SLOT RECIPES (Multi-part component styles):');
	if (usedComponents.slotRecipes.size === 0) {
		console.info('  ❌ None found');
	} else {
		Array.from(usedComponents.slotRecipes)
			.sort()
			.forEach((comp) => {
				console.info(`  ✅ ${comp}`);
			});
	}

	console.info('\n⚡ PRIMITIVES (Base components):');
	if (usedComponents.primitives.size === 0) {
		console.info('  ❌ None found');
	} else {
		Array.from(usedComponents.primitives)
			.sort()
			.forEach((comp) => {
				console.info(`  ✅ ${comp}`);
			});
	}

	// Generate optimized theme code
	console.info('\n\n🚀 OPTIMIZED THEME CONFIGURATION:\n');
	console.info('```typescript');
	console.info(
		'import { createSystem, defaultBaseConfig } from "@chakra-ui/react";',
	);

	if (usedComponents.recipes.size > 0) {
		console.info('\n// Import only used recipes');
		Array.from(usedComponents.recipes)
			.sort()
			.forEach((comp) => {
				console.info(
					`import { ${comp.toLowerCase()}Recipe } from "@chakra-ui/react/theme";`,
				);
			});
	}

	if (usedComponents.slotRecipes.size > 0) {
		console.info('\n// Import only used slot recipes');
		Array.from(usedComponents.slotRecipes)
			.sort()
			.forEach((comp) => {
				console.info(
					`import { ${comp.toLowerCase()}SlotRecipe } from "@chakra-ui/react/theme";`,
				);
			});
	}

	console.info(
		'\nexport const optimizedSystem = createSystem(defaultBaseConfig, {',
	);
	console.info('  theme: {');

	if (usedComponents.recipes.size > 0) {
		console.info('    recipes: {');
		Array.from(usedComponents.recipes)
			.sort()
			.forEach((comp) => {
				console.info(
					`      ${comp.toLowerCase()}: ${comp.toLowerCase()}Recipe,`,
				);
			});
		console.info('    },');
	}

	if (usedComponents.slotRecipes.size > 0) {
		console.info('    slotRecipes: {');
		Array.from(usedComponents.slotRecipes)
			.sort()
			.forEach((comp) => {
				console.info(
					`      ${comp.toLowerCase()}: ${comp.toLowerCase()}SlotRecipe,`,
				);
			});
		console.info('    },');
	}

	console.info('  },');
	console.info('});');
	console.info('```');

	// Calculate potential savings
	const totalRecipes = CHAKRA_COMPONENTS.recipes.length;
	const totalSlotRecipes = CHAKRA_COMPONENTS.slotRecipes.length;
	const usedRecipes = usedComponents.recipes.size;
	const usedSlotRecipes = usedComponents.slotRecipes.size;

	const recipeSavings = Math.round(
		((totalRecipes - usedRecipes) / totalRecipes) * 100,
	);
	const slotRecipeSavings = Math.round(
		((totalSlotRecipes - usedSlotRecipes) / totalSlotRecipes) * 100,
	);

	console.info('\n📈 POTENTIAL BUNDLE SIZE REDUCTION:');
	console.info(
		`   Recipes: ${recipeSavings}% smaller (${usedRecipes}/${totalRecipes} used)`,
	);
	console.info(
		`   Slot Recipes: ${slotRecipeSavings}% smaller (${usedSlotRecipes}/${totalSlotRecipes} used)`,
	);
	console.info(
		`   Overall Theme: ~${Math.round((recipeSavings + slotRecipeSavings) / 2)}% reduction`,
	);
}

analyzeUsage().catch(console.error);
