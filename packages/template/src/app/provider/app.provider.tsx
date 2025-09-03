import { QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { I18nextProvider } from 'react-i18next';

import { QUERY_CLIENT } from '@/shared/api/base';
import { DEFAULT_NS, I18N_CLIENT } from '@/shared/i18n';
import { Provider as ThemeProvider } from '@/shared/ui/chakra/provider';

export const AppProvider = ({ children }: PropsWithChildren) => {
	return (
		<I18nextProvider defaultNS={DEFAULT_NS} i18n={I18N_CLIENT}>
			<QueryClientProvider client={QUERY_CLIENT}>
				<ThemeProvider>{children}</ThemeProvider>
			</QueryClientProvider>
		</I18nextProvider>
	);
};
