import { Link } from '@chakra-ui/react/link';
import { createLink, type LinkProps, useParams } from '@tanstack/react-router';
import * as React from 'react';

interface ChakraLinkProps
	extends Omit<React.ComponentPropsWithoutRef<typeof Link>, 'href'> {
	// Add any additional props you want to pass to the link
}

const ChakraLinkComponent = React.forwardRef<
	HTMLAnchorElement,
	ChakraLinkProps
>((props, ref) => {
	return <Link ref={ref} {...props} />;
});

const CreatedLinkComponent = createLink(ChakraLinkComponent);

type CustomLinkProps<T = Record<string, unknown>> = Omit<
	LinkProps<T>,
	'params'
> & {
	params?: Omit<T, 'locale'>;
} & ChakraLinkProps;

export const CustomLink = <
	T extends Record<string, unknown> = Record<string, unknown>,
>(
	props: CustomLinkProps<T>,
) => {
	const { locale } = useParams({ from: '/$locale' });
	const { params, ...restProps } = props;

	return (
		<CreatedLinkComponent
			_focus={{ textDecoration: 'none' }}
			_hover={{ textDecoration: 'none' }}
			preload={'intent'}
			{...restProps}
			params={
				{
					...params,
					locale,
				} as unknown as T
			}
		/>
	);
};
