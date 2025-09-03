import { describe, expect, it } from 'vitest';

import { TEXT_LIB } from '../text.lib';

describe('transformCamelCaseToKebabCase', () => {
	it('should transform simple camelCase to kebab-case', () => {
		const input = 'camelCase';
		const expected = 'camel-case';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should transform multiple camelCase words to kebab-case', () => {
		const input = 'thisIsACamelCaseString';
		const expected = 'this-is-acamel-case-string';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle strings with numbers', () => {
		const input = 'camelCase123';
		const expected = 'camel-case123';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle strings with numbers before uppercase letters', () => {
		const input = 'camel123Case';
		const expected = 'camel123-case';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle single word without uppercase letters', () => {
		const input = 'word';
		const expected = 'word';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle already kebab-case strings', () => {
		const input = 'already-kebab-case';
		const expected = 'already-kebab-case';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle empty string', () => {
		const input = '';
		const expected = '';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle string starting with uppercase letter', () => {
		const input = 'PascalCase';
		const expected = 'pascal-case';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle consecutive uppercase letters', () => {
		const input = 'XMLHttpRequest';
		const expected = 'xmlhttp-request';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle common React/JavaScript patterns', () => {
		const testCases = [
			{ input: 'useState', expected: 'use-state' },
			{ input: 'useEffect', expected: 'use-effect' },
			{ input: 'componentDidMount', expected: 'component-did-mount' },
			{ input: 'handleClick', expected: 'handle-click' },
			{ input: 'onSubmit', expected: 'on-submit' },
			{ input: 'isVisible', expected: 'is-visible' },
		];

		testCases.forEach(({ input, expected }) => {
			const result = TEXT_LIB.transformCamelCaseToKebabCase(input);
			expect(result).toBe(expected);
		});
	});

	it('should handle special characters (should preserve them)', () => {
		const input = 'camelCase_with_underscores';
		const expected = 'camel-case_with_underscores';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});

	it('should handle mixed case with numbers', () => {
		const input = 'version2Config';
		const expected = 'version2-config';
		const result = TEXT_LIB.transformCamelCaseToKebabCase(input);

		expect(result).toBe(expected);
	});
});
