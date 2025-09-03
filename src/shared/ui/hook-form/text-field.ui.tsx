import { Input, type InputProps } from '@chakra-ui/react/input';
import { Show } from '@chakra-ui/react/show';
import { useController, useFormContext } from 'react-hook-form';

import { CloseButton } from '../chakra/close-button';
import { Field } from '../chakra/field';
import { InputGroup } from '../chakra/input-group';

interface TextFieldProps extends Omit<InputProps, 'name'> {
	name: string;
	label?: string;
	helperText?: string;
	required?: boolean;
	showCharacterCount?: boolean;
	maxLength?: number;
	showClearButton?: boolean;
}

export const TextField = ({
	name,
	label,
	helperText,
	required,
	maxLength,
	showCharacterCount = false,
	showClearButton = false,
	...inputProps
}: TextFieldProps) => {
	const { control, setFocus } = useFormContext();

	const {
		field,
		fieldState: { error },
	} = useController({
		name,
		control,
	});

	const currentLength = field.value?.length || 0;
	const shouldShowClear = showClearButton && currentLength > 0;

	const handleClear = () => {
		field.onChange('');
		setFocus(name);
	};

	// Create enhanced helper text with character count
	const enhancedHelperText = (() => {
		const characterCountText = showCharacterCount
			? `${currentLength}${maxLength ? `/${maxLength}` : ''} characters`
			: '';

		if (helperText && characterCountText) {
			return `${helperText} • ${characterCountText}`;
		}

		return helperText || characterCountText || undefined;
	})();

	return (
		<Field
			errorText={error?.message}
			helperText={enhancedHelperText}
			invalid={!!error}
			label={label}
			required={required}
		>
			<InputGroup
				endElement={
					<Show when={showClearButton && shouldShowClear}>
						<CloseButton
							aria-label='Clear input'
							colorPalette='gray'
							onClick={handleClear}
							size='xs'
						/>
					</Show>
				}
			>
				<Input
					{...field}
					{...inputProps}
					aria-describedby={error ? `${name}-error` : undefined}
					aria-invalid={!!error}
					maxLength={maxLength}
				/>
			</InputGroup>
		</Field>
	);
};
