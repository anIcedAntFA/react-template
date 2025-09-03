'use client';

import { ChakraProvider } from '@chakra-ui/react';

import { ColorModeProvider, type ColorModeProviderProps } from './color-mode';
import { minimalSystem } from './theme/minimal-system';

export function Provider(props: ColorModeProviderProps) {
	return (
		<ChakraProvider value={minimalSystem}>
			<ColorModeProvider {...props} />
		</ChakraProvider>
	);
}
