import 'i18next';

import type { about } from '@/shared/i18n/locales/en';

declare module 'i18next' {
	interface CustomTypeOptions {
		defaultNS: 'about';
		resources: {
			about: typeof about;
		};
	}
}
