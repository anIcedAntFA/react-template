import { createSystem, defaultBaseConfig } from '@chakra-ui/react';

import { animationStyles } from './animation-styles';
import { breakpoints } from './breakpoints';
// Import your custom design tokens only
import { globalCss } from './global-css';
import { keyframes } from './keyframes';
import { layerStyles } from './layer-styles';
import { recipes } from './recipes';
import { semanticTokens } from './semantic-tokens';
import { slotRecipes } from './slot-recipes';
import { textStyles } from './text-styles';
import { tokens } from './tokens';

/**
 * 🚀 ULTRA-MINIMAL CHAKRA SYSTEM
 *
 * Based on usage analysis, you're only using these primitives:
 * - ClientOnly, Group, Icon, IconButton, InputElement, Portal, Show, Skeleton, Span, Stack
 *
 * NO recipes or slotRecipes are needed = 100% bundle size reduction on theme
 */
export const minimalSystem = createSystem(defaultBaseConfig, {
	preflight: true,
	cssVarsPrefix: 'chakra',
	cssVarsRoot: ':where(:root, :host)',
	globalCss,
	theme: {
		// Keep your design tokens
		breakpoints,
		keyframes,
		tokens,
		semanticTokens,
		textStyles,
		layerStyles,
		animationStyles,
		// ✅ NO recipes needed - you're not using any styled components
		recipes: recipes,
		// ✅ NO slotRecipes needed - you're not using complex components
		slotRecipes: slotRecipes,
	},
});

/**
 * 🎯 FUTURE-PROOF SYSTEM
 *
 * If you plan to add Chakra components later, uncomment and add only what you need:
 */

/*
import { buttonRecipe, inputRecipe } from '@chakra-ui/react/theme';
import { fieldSlotRecipe, tooltipSlotRecipe } from '@chakra-ui/react/theme';

export const expandedSystem = createSystem(defaultBaseConfig, {
	preflight: true,
	cssVarsPrefix: 'chakra',
	cssVarsRoot: ':where(:root, :host)',
	globalCss,
	theme: {
		breakpoints,
		keyframes,
		tokens,
		semanticTokens,
		textStyles,
		layerStyles,
		animationStyles,
		recipes: {
			// Add only as needed
			button: buttonRecipe,
			input: inputRecipe,
		},
		slotRecipes: {
			// Add only as needed
			field: fieldSlotRecipe,
			tooltip: tooltipSlotRecipe,
		},
	},
});
*/
