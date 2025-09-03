import { createFileRoute } from '@tanstack/react-router';

import { AboutPage } from '@/pages/about/ui/about';

export const Route = createFileRoute('/$locale/about')({
	component: AboutPage,
});
