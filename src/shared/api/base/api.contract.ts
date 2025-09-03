import { z } from 'zod';

export const APIErrorDataDTOSchema = z.object({
	errors: z.record(z.string(), z.array(z.string())),
});

export const APIErrorDataSchema = z.array(z.string());

const APIBaseResSchema = z.object({
	success: z.boolean(),
	message: z.string(),
});

export const APIErrorResSchema = z.object({
	...APIBaseResSchema.shape,
	error: z.object({
		errorType: z.string(),
		statusCode: z.number(),
		message: z.string(),
	}),
});

export const APISuccessResSchema = z.object({
	...APIBaseResSchema.shape,
	data: z.any(),
});
