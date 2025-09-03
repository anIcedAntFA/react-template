import type { ReactNode } from 'react';
import {
	FormProvider as RHFFormProvider,
	type UseFormReturn,
} from 'react-hook-form';

interface FormProviderProps<
	T extends Record<string, unknown> = Record<string, unknown>,
> {
	children: ReactNode;
	methods: UseFormReturn<T>;
	onSubmit?: (data: T) => void | Promise<void>;
}

export const FormProvider = <
	T extends Record<string, unknown> = Record<string, unknown>,
>({
	children,
	methods,
	onSubmit,
}: FormProviderProps<T>) => {
	return (
		<RHFFormProvider {...methods}>
			<form noValidate onSubmit={onSubmit && methods.handleSubmit(onSubmit)}>
				{children}
			</form>
		</RHFFormProvider>
	);
};
