import type { DefaultError, UseMutationOptions } from '@tanstack/react-query';
import type { z } from 'zod';

import type {
	APIErrorDataDTOSchema,
	APIErrorDataSchema,
	APIErrorResSchema,
	APISuccessResSchema,
} from './api.contract';

export type APIErrorDataDTO = z.infer<typeof APIErrorDataDTOSchema>;
export type APIErrorData = z.infer<typeof APIErrorDataSchema>;

export type MutateOptions<Data = unknown, Params = unknown> = Pick<
	UseMutationOptions<Data, DefaultError, Params, unknown>,
	'mutationKey' | 'onMutate' | 'onSuccess' | 'onError' | 'onSettled'
>;

export interface APISuccessRes extends z.infer<typeof APISuccessResSchema> {}
export interface APIErrorRes extends z.infer<typeof APIErrorResSchema> {}
