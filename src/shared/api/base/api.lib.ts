import type { AxiosResponse, CreateAxiosDefaults } from 'axios';
import axios, { AxiosError, isAxiosError } from 'axios';
import qs from 'query-string';
import { ZodError, type ZodType } from 'zod';

import { HTTP_STATUS } from '@/shared/config/api.config';
import { SECOND } from '@/shared/lib/date-time';
import { TIMER_LIB } from '@/shared/lib/timer';

import { APIErrorResSchema } from './api.contract';
import type { APIErrorRes } from './api.type';

interface ICreateInstanceProps extends CreateAxiosDefaults {
	apiKey?: string;
	clientId?: string;
}

export const createInstance = ({
	baseURL,
	apiKey,
	...config
}: ICreateInstanceProps) => {
	const instance = axios.create({
		baseURL,
		timeout: SECOND * 59,
		headers: {
			'Content-Type': 'application/json',
			...(apiKey ? { 'x-inface-api-key': apiKey } : {}),
		},
		paramsSerializer: (params) =>
			qs.stringify(params, {
				skipEmptyString: true,
				skipNull: true,
			}),
		withCredentials: true,
		...config,
	});

	instance.interceptors.response.use(
		async (response) => {
			await TIMER_LIB.sleep(2000);
			return response.data;
		},
		async (error) => {
			await TIMER_LIB.sleep(2000);
			if (!isAxiosError(error)) return Promise.reject(error);

			const validation = APIErrorResSchema.safeParse(error.response?.data);
			if (!validation.success) return Promise.reject(error);

			return Promise.reject(
				new AxiosError<APIErrorRes>(
					error.message,
					error.code,
					error.config,
					error.request,
					error.response,
					// normalizedErrorResponse,
				),
			);
		},
	);

	return instance;
};

export const responseContract =
	<Data>(schema: ZodType<Data>) =>
	(response: AxiosResponse<unknown>): Data => {
		// Use safeParse to validate the response data without throwing on failure
		const validationResult = schema.safeParse(response.data);

		if (!validationResult.success) {
			// If validation fails, reject the promise with the ZodError
			// This allows error handlers (e.g., react-query onError) to access validation details
			console.error(
				'Response contract validation failed:',
				validationResult.error.issues,
			);
			throw new ZodError(validationResult.error.issues); // Throw the ZodError
		}

		// If validation succeeds, return the response with the parsed data
		const data = validationResult.data; // Access the successfully parsed data
		return data;
	};

/**
 * Simple type-safe error checker for API responses
 */
export const isAPIError = (
	error: unknown,
): error is AxiosError<APIErrorRes> => {
	return isAxiosError(error) && error.response?.data?.error;
};

/**
 * Get error info safely from API error
 */
export const getErrorInfo = (error: unknown) => {
	if (isAPIError(error) && error.response) {
		return {
			statusCode: error.response.data.error.statusCode,
			message: error.response.data.error.message,
			errorType: error.response.data.error.errorType,
		};
	}

	return {
		statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
		message: error instanceof Error ? error.message : 'Unknown error',
		errorType: 'UNKNOWN_ERROR',
	};
};
