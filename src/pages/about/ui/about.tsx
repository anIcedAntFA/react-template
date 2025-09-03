import { Box, Heading, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

import { useWindowScroll } from '@/shared/lib/utility-hook/use-window-scroll';
import { Button } from '@/shared/ui/chakra/button';

export const AboutPage = () => {
	const { scrollY } = useWindowScroll();

	const { t } = useTranslation('about');

	console.info('FileSharingPage scrollY:', scrollY);

	return (
		<Box>
			<Heading>About Page</Heading>
			<Text>This is the about page of the application {t('head.title')}.</Text>
			<Text>Here you can find information about the app and its features.</Text>
			<Button variant='subtle'>hello son</Button>
		</Box>
	);
};
