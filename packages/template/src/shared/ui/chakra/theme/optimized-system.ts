import { createSystem, defaultBaseConfig } from '@chakra-ui/react';
// Import only the recipes you actually use
// Import only the slot recipes you actually use
import {
	buttonRecipe,
	fieldSlotRecipe,
	iconRecipe,
	inputRecipe,
	skeletonRecipe,
	tooltipSlotRecipe,
} from '@chakra-ui/react/theme';

import { animationStyles } from './animation-styles';
import { breakpoints } from './breakpoints';
// Import your custom tokens if you have any
import { globalCss } from './global-css';
import { keyframes } from './keyframes';
import { layerStyles } from './layer-styles';
import { semanticTokens } from './semantic-tokens';
import { textStyles } from './text-styles';
import { tokens } from './tokens';

// ✅ Optimized system - only includes what you actually use
export const optimizedSystem = createSystem(defaultBaseConfig, {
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
			// Only include recipes for components you actually use
			button: buttonRecipe,
			input: inputRecipe,
			skeleton: skeletonRecipe,
			icon: iconRecipe,
		},
		slotRecipes: {
			// Only include slot recipes for components you actually use
			tooltip: tooltipSlotRecipe,
			field: fieldSlotRecipe,
		},
	},
});
